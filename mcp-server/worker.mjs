import { BUSINESS_PROFILE, SERVER_INFO, handleMcpMessage } from './core.mjs';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanField(value, maxLen = 400) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

async function handleInquiryEmail(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  // Silent honeypot drop for bots
  if (payload?.company_website) {
    return jsonResponse({ ok: true, delivered: false });
  }

  const kind = payload?.kind === 'hire' ? 'Local Vehicle Hire Quote' : 'Trip Inquiry';
  const name = cleanField(payload?.name, 120);
  if (!name) {
    return jsonResponse({ ok: false, error: 'Name is required' }, 400);
  }

  const rows =
    payload?.kind === 'hire'
      ? [
          ['Type', kind],
          ['Name', name],
          ['Vehicle', cleanField(payload?.vehicle, 120)],
          ['Pickup', cleanField(payload?.pickup, 180)],
          ['Destination', cleanField(payload?.dropoff, 180)],
          ['Travel Date', cleanField(payload?.date, 60)],
          ['Journey Type', cleanField(payload?.service, 100)],
          ['Travelers', cleanField(payload?.people, 40)],
          ['Notes', cleanField(payload?.notes || 'None', 1500)],
          ['Page', cleanField(payload?.page || 'https://saumyatours.com', 250)],
        ]
      : [
          ['Type', kind],
          ['Name', name],
          ['Phone / WhatsApp', cleanField(payload?.phone, 60)],
          ['Journey', cleanField(payload?.tour || 'General inquiry', 250)],
          ['Preferred Departure', cleanField(payload?.date || 'Flexible', 60)],
          ['Travelers', cleanField(payload?.travelers, 60)],
          ['Message', cleanField(payload?.message || 'None', 2000)],
          ['Page', cleanField(payload?.page || 'https://saumyatours.com', 250)],
        ];

  const subject =
    payload?.kind === 'hire'
      ? `[Saumya Tours] Hire Quote: ${cleanField(payload?.vehicle, 60)} — ${name}`
      : `[Saumya Tours] Trip Inquiry: ${cleanField(payload?.tour || 'Website', 60)} — ${name}`;

  const text = [
    `New ${kind} from saumyatours.com`,
    '----------------------------------------',
    ...rows.map(([label, val]) => `${label}: ${val || '—'}`),
  ].join('\n');

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e4e7e2;font-weight:600;color:#102a22;width:165px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e4e7e2;color:#1c211e;">${escapeHtml(val || '—')}</td></tr>`,
    )
    .join('');

  const html = `<!doctype html>
<html><body style="font-family:Arial,sans-serif;background:#f4f5f1;padding:24px;margin:0;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dde1d8;border-radius:8px;overflow:hidden;">
    <div style="background:#102a22;color:#ffffff;padding:18px 22px;">
      <div style="font-size:12px;color:#f5c352;font-weight:700;">SAUMYA TOURS · WEBSITE LEAD</div>
      <h2 style="margin:6px 0 0;font-size:20px;font-weight:600;">New ${escapeHtml(kind)}</h2>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
    <div style="padding:14px 22px;font-size:12px;color:#525b56;background:#fafbf9;">
      Sent automatically from <strong>saumyatours.com</strong>
    </div>
  </div>
</body></html>`;

  if (!env?.EMAIL || typeof env.EMAIL.send !== 'function') {
    return jsonResponse(
      { ok: false, error: 'Cloudflare EMAIL binding not configured on this Worker.' },
      503,
    );
  }

  const fromEmail = env?.FROM_EMAIL || 'contact@saumyatours.com';
  const toEmail = env?.INQUIRY_TO || 'kythonlk@gmail.com';

  try {
    const result = await env.EMAIL.send({
      from: { email: fromEmail, name: 'Saumya Tours Website' },
      to: toEmail,
      subject,
      text,
      html,
    });
    return jsonResponse({ ok: true, delivered: true, messageId: result?.messageId || null });
  } catch (err) {
    console.error('EMAIL.send failed', err);
    return jsonResponse({ ok: false, error: 'Failed to deliver inquiry email' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const portalOrigin = env?.SITE_URL || BUSINESS_PROFILE.website;

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === '/health' || (request.method === 'GET' && url.pathname === '/')) {
      return jsonResponse({
        ok: true,
        server: SERVER_INFO,
        endpoints: {
          mcp: '/mcp',
          inquiry: '/api/inquiry',
        },
        portal: `${portalOrigin.replace(/\/$/, '')}/quote-builder`,
      });
    }

    if (url.pathname === '/api/inquiry') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Use POST /api/inquiry' }, 405);
      }
      return handleInquiryEmail(request, env);
    }

    if (url.pathname !== '/mcp') {
      return jsonResponse({ error: 'Not found. Use POST /mcp or POST /api/inquiry.' }, 404);
    }

    if (env?.MCP_API_KEY) {
      const auth = request.headers.get('Authorization') || '';
      if (auth !== `Bearer ${env.MCP_API_KEY}`) {
        return jsonResponse({ error: 'Unauthorized' }, 401);
      }
    }

    if (request.method === 'GET') {
      return jsonResponse({
        status: 'ready',
        protocol: 'MCP Streamable HTTP (JSON-RPC 2.0)',
        server: SERVER_INFO,
        portal: `${portalOrigin.replace(/\/$/, '')}/quote-builder`,
      });
    }

    if (request.method === 'DELETE') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }

    let parsed;
    try {
      parsed = await request.json();
    } catch {
      return jsonResponse(
        { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: invalid JSON' } },
        400,
      );
    }

    if (Array.isArray(parsed)) {
      const replies = parsed.map((item) => handleMcpMessage(item, { portalOrigin })).filter(Boolean);
      if (!replies.length) return new Response(null, { status: 202, headers: CORS_HEADERS });
      return jsonResponse(replies);
    }

    const reply = handleMcpMessage(parsed, { portalOrigin });
    if (reply === null) {
      return new Response(null, { status: 202, headers: CORS_HEADERS });
    }
    return jsonResponse(reply);
  },
};
