#!/usr/bin/env node
import http from 'node:http';
import process from 'node:process';
import { BUSINESS_PROFILE, SERVER_INFO, handleMcpMessage } from './core.mjs';

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '0.0.0.0';
const API_KEY = process.env.MCP_API_KEY || '';
const PORTAL_ORIGIN = process.env.SITE_URL || BUSINESS_PROFILE.website;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
};

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' });
  res.end(payload);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS_HEADERS);
    res.end();
    return;
  }

  if (url.pathname === '/health' || (req.method === 'GET' && url.pathname === '/')) {
    sendJson(res, 200, {
      ok: true,
      server: SERVER_INFO,
      mcpEndpoint: '/mcp',
      portal: `${PORTAL_ORIGIN.replace(/\/$/, '')}/quote-builder`,
    });
    return;
  }

  if (url.pathname !== '/mcp') {
    sendJson(res, 404, { error: 'Not found. Use POST /mcp for MCP JSON-RPC requests.' });
    return;
  }

  if (API_KEY) {
    const auth = req.headers.authorization || '';
    if (auth !== `Bearer ${API_KEY}`) {
      sendJson(res, 401, { error: 'Unauthorized. Provide Authorization: Bearer <MCP_API_KEY>.' });
      return;
    }
  }

  if (req.method === 'GET') {
    sendJson(res, 200, {
      status: 'ready',
      protocol: 'MCP Streamable HTTP (JSON-RPC 2.0)',
      server: SERVER_INFO,
      portal: `${PORTAL_ORIGIN.replace(/\/$/, '')}/quote-builder`,
    });
    return;
  }

  if (req.method === 'DELETE') {
    res.writeHead(204, CORS_HEADERS);
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) {
      sendJson(res, 413, { error: 'Payload too large' });
      return;
    }
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    sendJson(res, 400, {
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON' },
    });
    return;
  }

  if (Array.isArray(parsed)) {
    const replies = parsed.map((item) => handleMcpMessage(item, { portalOrigin: PORTAL_ORIGIN })).filter(Boolean);
    if (!replies.length) {
      res.writeHead(202, CORS_HEADERS);
      res.end();
      return;
    }
    sendJson(res, 200, replies);
    return;
  }

  const reply = handleMcpMessage(parsed, { portalOrigin: PORTAL_ORIGIN });
  if (reply === null) {
    res.writeHead(202, CORS_HEADERS);
    res.end();
    return;
  }
  sendJson(res, 200, reply);
});

server.listen(PORT, HOST, () => {
  console.log(`Saumya Tours Open MCP Server listening on http://${HOST}:${PORT}/mcp`);
});
