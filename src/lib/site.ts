export const site = {
  name: 'Saumya Tours',
  url: import.meta.env.SITE_URL || 'https://saumyatours.com',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || 'contact@saumyatours.com',
  phone: import.meta.env.PUBLIC_CONTACT_PHONE || '+94760940677',
  whatsapp: (import.meta.env.PUBLIC_WHATSAPP_NUMBER || '94760940677').replace(/\D/g, ''),
  address: import.meta.env.PUBLIC_OFFICE_ADDRESS || '82/4, 3rd Baptist Lane, Beddagane, Pita Kotte, Sri Lanka',
  portalPassword: import.meta.env.PUBLIC_PORTAL_PASSWORD || 'saumya2026',
  inquiryEndpoint:
    import.meta.env.PUBLIC_INQUIRY_ENDPOINT ?? 'https://saumya-quotes-mcp.kythonlk.workers.dev/api/inquiry',
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
