export const SERVER_INFO = {
  name: 'saumya-tours-quotes-mcp',
  version: '1.0.0',
};

export const PROTOCOL_VERSION = '2025-03-26';

export const BUSINESS_PROFILE = {
  name: 'Saumya Tours',
  website: 'https://saumyatours.com',
  quotePortal: 'https://saumyatours.com/quote-builder',
  email: 'contact@saumyatours.com',
  phone: '+94760940677',
  whatsapp: '94760940677',
  address: '82/4, 3rd Baptist Lane, Beddagane, Pita Kotte, Sri Lanka',
  guideLanguages: ['Sinhala', 'Tamil', 'English', 'Hindi', 'Malayalam', 'Thai'],
  ownFleet: [
    {
      id: 'nissan-caravan',
      name: 'Nissan Caravan E25',
      type: 'Van hire',
      notes: 'Spacious AC passenger van for families, airport transfers & multi-day Sri Lanka trips.',
    },
    {
      id: 'sunlong-30-seat-bus',
      name: 'Sunlong 30-Seater Coach',
      type: '30-seat bus hire',
      notes: '30 fixed seats (zero jumping seats), full AC, on-board cool box. Ideal for groups, office outings & pilgrimages.',
    },
    {
      id: 'mercedes-benz-amg-c-class',
      name: 'Mercedes-Benz AMG C-Class',
      type: 'Premium car hire',
      notes: 'AMG Line sedan with black leather cabin & luggage boot for weddings, VIP transfers & private tours.',
    },
  ],
  partnerVehicles: ['Toyota KDH High Roof (AC)', 'Suzuki Wagon R (AC)'],
  packages: [
    {
      slug: '7-day-wonders-of-sri-lanka-tour',
      title: '7-Day Wonders of Sri Lanka: Sigiriya, Kandy, Ella & Yala Safari',
      durationDays: 7,
      url: 'https://saumyatours.com/tour/7-day-wonders-of-sri-lanka-tour',
    },
    {
      slug: '3-day-yala-leopard-safari-galle',
      title: '3-Day Yala Leopard Safari & Southern Galle Coast Getaway',
      durationDays: 3,
      url: 'https://saumyatours.com/tour/3-day-yala-leopard-safari-galle',
    },
    {
      slug: '12-day-sacred-india-dambadiva-pilgrimage',
      title: '12-Day Sacred India Dambadiva Buddhist Pilgrimage from Sri Lanka',
      durationDays: 12,
      url: 'https://saumyatours.com/tour/12-day-sacred-india-dambadiva-pilgrimage',
    },
  ],
};

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function defaultRef(docType) {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const prefix = docType === 'Booking Confirmation' ? 'SMY-CNF' : 'SMY';
  return `${prefix}-${y}-${m}${d}`;
}

function defaultDate() {
  return new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Colombo',
  });
}

function normalizeQuote(args = {}) {
  const docType = args.docType === 'Booking Confirmation' ? 'Booking Confirmation' : 'Quotation';
  const currency = args.currency || 'LKR';
  const rawPrice = args.price !== undefined && args.price !== null ? String(args.price).trim() : '';
  const price = /^\d+$/.test(rawPrice) ? Number(rawPrice).toLocaleString('en-US') : rawPrice;
  const days = Array.isArray(args.days)
    ? args.days.map((d, i) => ({
        date: String(d?.date || `Day ${i + 1}`),
        route: String(d?.route || ''),
        details: String(d?.details || ''),
      }))
    : [];
  const inclusions = Array.isArray(args.inclusions)
    ? args.inclusions.map((s) => String(s).trim()).filter(Boolean).join('\n')
    : String(args.inclusions || 'Private AC vehicle\nDriver & fuel for the planned route');
  const exclusions = Array.isArray(args.exclusions)
    ? args.exclusions.map((s) => String(s).trim()).filter(Boolean).join('\n')
    : String(args.exclusions || 'Hotels & accommodation\nMeals, drinks & personal expenses');

  return {
    docType,
    ref: String(args.ref || defaultRef(docType)),
    quoteDate: String(args.quoteDate || defaultDate()),
    title: String(args.title || 'Sri Lanka Private Transport'),
    travelDates: String(args.travelDates || ''),
    groupSize: String(args.groupSize || ''),
    vehicle: String(args.vehicle || 'Nissan Caravan E25 (AC)'),
    driver: String(args.driver || 'Driver & fuel'),
    currency,
    price,
    priceNote: String(args.priceNote || 'Vehicle, driver & fuel'),
    days,
    inclusions,
    exclusions,
    notes: String(args.notes || ''),
  };
}

export function formatWhatsApp(quote, clientPhone = '') {
  const schedule = quote.days.map((d) => `- ${d.date} (${d.route}): ${d.details}`).join('\n');
  const inc = quote.inclusions
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `- ${l}`)
    .join('\n');
  const exc = quote.exclusions
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `- ${l}`)
    .join('\n');

  const lines = [
    `Saumya Tours — ${quote.docType} (${quote.ref})`,
    '',
    quote.title,
    ...(quote.travelDates ? [`Dates: ${quote.travelDates}`] : []),
    ...(quote.groupSize ? [`Passengers: ${quote.groupSize}`] : []),
    `Vehicle: ${quote.vehicle}`,
    `Distance / Driver: ${quote.driver}`,
    `Total Charge: ${quote.currency} ${quote.price}${quote.priceNote ? ` (${quote.priceNote})` : ''}`,
    ...(schedule ? ['', 'Schedule:', schedule] : []),
    ...(inc ? ['', 'Included:', inc] : []),
    ...(exc ? ['', 'Not included:', exc] : []),
    ...(quote.notes ? ['', quote.notes] : []),
    '',
    `Saumya Tours | ${BUSINESS_PROFILE.phone} | saumyatours.com`,
  ];

  const text = lines.join('\n');
  const digits = String(clientPhone || '').replace(/\D/g, '');
  const whatsappUrl = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
  return { text, whatsappUrl };
}

export const TOOLS = [
  {
    name: 'create_quote',
    description:
      'Create a Saumya Tours Quotation or Booking Confirmation and return a pre-filled mobile Quote Portal URL (https://saumyatours.com/quote-builder#q=...) for 1-tap PDF printing plus ready-to-send WhatsApp message text.',
    inputSchema: {
      type: 'object',
      properties: {
        docType: { type: 'string', enum: ['Quotation', 'Booking Confirmation'], default: 'Quotation' },
        ref: { type: 'string', description: 'Optional quote reference number, e.g. SMY-2026-1220' },
        quoteDate: { type: 'string', description: 'Quote issue date, e.g. 11 Dec 2026' },
        title: { type: 'string', description: 'Trip title or route summary' },
        travelDates: { type: 'string', description: 'Travel date range & duration, e.g. 20 Dec – 27 Dec 2026 (8 days)' },
        groupSize: { type: 'string', description: 'Passenger count, e.g. 5 passengers with luggage' },
        vehicle: { type: 'string', description: 'Vehicle name, e.g. Nissan Caravan E25 (AC), Sunlong 30-Seater Coach, Mercedes-Benz AMG C-Class, Toyota KDH High Roof (AC), Suzuki Wagon R (AC)' },
        driver: { type: 'string', description: 'Driver / guide / mileage summary, e.g. Driver & fuel · 900 km included' },
        currency: { type: 'string', enum: ['LKR', 'USD', 'INR'], default: 'LKR' },
        price: { type: 'string', description: 'Total price amount (digits or formatted), e.g. 175,000' },
        priceNote: { type: 'string', description: 'Short price breakdown line' },
        days: {
          type: 'array',
          description: 'Day-by-day transport schedule',
          items: {
            type: 'object',
            properties: {
              date: { type: 'string' },
              route: { type: 'string' },
              details: { type: 'string' },
            },
            required: ['date', 'route', 'details'],
          },
        },
        inclusions: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of included items',
        },
        exclusions: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of excluded items',
        },
        notes: { type: 'string', description: 'Optional footer note (omit or leave empty to hide)' },
        clientPhone: { type: 'string', description: 'Optional client WhatsApp number with country code' },
      },
      required: ['title', 'vehicle', 'price'],
    },
  },
  {
    name: 'list_fleet',
    description: 'List Saumya Tours vehicles (own fleet + partner options) and supported multilingual driver/guide languages.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'list_tour_packages',
    description: 'List Saumya Tours published Sri Lanka and Dambadiva tour packages.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'format_whatsapp_quote',
    description: 'Format a quote payload into a clean WhatsApp message and wa.me link without needing a portal URL.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        vehicle: { type: 'string' },
        price: { type: 'string' },
        currency: { type: 'string', default: 'LKR' },
        travelDates: { type: 'string' },
        groupSize: { type: 'string' },
        driver: { type: 'string' },
        priceNote: { type: 'string' },
        days: {
          type: 'array',
          items: {
            type: 'object',
            properties: { date: { type: 'string' }, route: { type: 'string' }, details: { type: 'string' } },
          },
        },
        inclusions: { type: 'array', items: { type: 'string' } },
        exclusions: { type: 'array', items: { type: 'string' } },
        notes: { type: 'string' },
        clientPhone: { type: 'string' },
      },
      required: ['title', 'vehicle', 'price'],
    },
  },
];

export const RESOURCES = [
  {
    uri: 'saumya://business-profile',
    name: 'Saumya Tours Business Profile',
    description: 'Official contact info, website, fleet, and languages for Saumya Tours.',
    mimeType: 'application/json',
  },
  {
    uri: 'saumya://quote-template',
    name: 'Saumya Tours Quote JSON Template',
    description: 'Example payload accepted by create_quote and the /quote-builder portal.',
    mimeType: 'application/json',
  },
];

function executeTool(name, args, portalOrigin = BUSINESS_PROFILE.website) {
  if (name === 'list_fleet') {
    const payload = {
      ownFleet: BUSINESS_PROFILE.ownFleet,
      partnerVehicles: BUSINESS_PROFILE.partnerVehicles,
      guideLanguages: BUSINESS_PROFILE.guideLanguages,
    };
    return {
      content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
    };
  }

  if (name === 'list_tour_packages') {
    const payload = { packages: BUSINESS_PROFILE.packages };
    return {
      content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
    };
  }

  if (name === 'format_whatsapp_quote') {
    const quote = normalizeQuote(args);
    const wa = formatWhatsApp(quote, args?.clientPhone);
    return {
      content: [{ type: 'text', text: `${wa.text}\n\nWhatsApp Link: ${wa.whatsappUrl}` }],
      structuredContent: { quote, whatsappText: wa.text, whatsappUrl: wa.whatsappUrl },
    };
  }

  if (name === 'create_quote') {
    const quote = normalizeQuote(args);
    const encoded = toBase64Url(JSON.stringify(quote));
    const portalUrl = `${portalOrigin.replace(/\/$/, '')}/quote-builder#q=${encoded}`;
    const wa = formatWhatsApp(quote, args?.clientPhone);
    const summary = [
      `Created ${quote.docType} (${quote.ref}) — ${quote.currency} ${quote.price}`,
      '',
      `Open & Print PDF in Saumya Quote Portal:`,
      portalUrl,
      '',
      `Direct WhatsApp Link:`,
      wa.whatsappUrl,
      '',
      `Copy-Ready WhatsApp Message:`,
      wa.text,
    ].join('\n');

    return {
      content: [{ type: 'text', text: summary }],
      structuredContent: {
        quote,
        portalUrl,
        whatsappUrl: wa.whatsappUrl,
        whatsappText: wa.text,
      },
    };
  }

  return {
    isError: true,
    content: [{ type: 'text', text: `Unknown tool: ${name}` }],
  };
}

export function handleMcpMessage(msg, { portalOrigin = BUSINESS_PROFILE.website } = {}) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    return {
      jsonrpc: '2.0',
      id: msg?.id ?? null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' },
    };
  }

  const { id, method, params } = msg;

  // Notifications carry no id and expect no JSON-RPC response body.
  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return null;
  }

  if (method === 'initialize') {
    const clientVersion = typeof params?.protocolVersion === 'string' ? params.protocolVersion : PROTOCOL_VERSION;
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: clientVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          'Use create_quote to generate a Saumya Tours quotation or booking confirmation with a 1-tap mobile PDF portal link (https://saumyatours.com/quote-builder#q=...) and WhatsApp text. Always confirm price with the user rather than guessing prices.',
      },
    };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
  }

  if (method === 'tools/call') {
    const result = executeTool(params?.name, params?.arguments || {}, portalOrigin);
    return { jsonrpc: '2.0', id, result };
  }

  if (method === 'resources/list') {
    return { jsonrpc: '2.0', id, result: { resources: RESOURCES } };
  }

  if (method === 'resources/read') {
    const uri = params?.uri;
    if (uri === 'saumya://business-profile') {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(BUSINESS_PROFILE, null, 2) }],
        },
      };
    }
    if (uri === 'saumya://quote-template') {
      const sample = normalizeQuote({
        title: 'Sri Lanka 5-Day Private Tour',
        travelDates: '10 Jan – 14 Jan 2027 (5 days / 4 nights)',
        groupSize: '4 passengers',
        vehicle: 'Nissan Caravan E25 (AC)',
        driver: 'Driver & fuel · 600 km included',
        price: '120,000',
        days: [{ date: '10 Jan', route: 'Airport → Sigiriya', details: 'Airport pickup and transfer.' }],
      });
      return {
        jsonrpc: '2.0',
        id,
        result: {
          contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(sample, null, 2) }],
        },
      };
    }
    return { jsonrpc: '2.0', id, error: { code: -32002, message: `Resource not found: ${uri}` } };
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}
