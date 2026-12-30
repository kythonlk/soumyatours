const menuButton = document.querySelector<HTMLButtonElement>('#menu-toggle');
const menu = document.querySelector<HTMLElement>('#mobile-menu');

function closeMenu() {
  if (menu) menu.hidden = true;
  menuButton?.setAttribute('aria-expanded', 'false');
}

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  if (menu) menu.hidden = expanded;
});

menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
matchMedia('(min-width: 1024px)').addEventListener('change', closeMenu);

const dialog = document.querySelector<HTMLDialogElement>('#booking-modal');
let previousFocus: HTMLElement | null = null;

document.addEventListener('click', (event) => {
  const target = event.target as Element;
  const trigger = target.closest<HTMLElement>('[data-inquire]');
  if (trigger && dialog) {
    event.preventDefault();
    closeMenu();
    previousFocus = trigger;
    const input = dialog.querySelector<HTMLInputElement>('[name="tour"]');
    if (input) input.value = trigger.dataset.inquire || 'Help me choose a journey';
    const status = dialog.querySelector<HTMLElement>('[role="status"]');
    if (status) status.textContent = '';
    dialog.showModal();
    document.body.classList.add('modal-open');
  }
  if (target.closest('[data-close-dialog]')) {
    dialog?.close();
  }
});

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) {
      dialog.close();
    }
  }
});

dialog?.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  previousFocus?.focus();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

function setMinDate(form: HTMLFormElement) {
  const date = form.querySelector<HTMLInputElement>('[type="date"]');
  if (!date) return;
  const now = new Date();
  date.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function showWhatsAppHandoff(form: HTMLFormElement, url: string, prefix: string) {
  const status = form.querySelector<HTMLElement>('[role="status"]');
  if (status) {
    status.replaceChildren(`${prefix} `);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open WhatsApp to review and send';
    status.append(link);
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}

function sendEmailCopy(payload: Record<string, string>) {
  const endpoint = document.body.dataset.inquiryEndpoint;
  if (!endpoint) return;
  fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, page: location.href }),
    keepalive: true,
  }).catch(() => {
    // WhatsApp handoff stays active even if the background email endpoint is unreachable.
  });
}

document.querySelectorAll<HTMLFormElement>('[data-inquiry-form]').forEach((form) => {
  setMinDate(form);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = {
      kind: 'inquiry',
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      tour: String(data.get('tour') || 'Help me choose'),
      date: String(data.get('date') || 'Flexible'),
      travelers: String(data.get('travelers') || ''),
      message: String(data.get('message') || '').trim() || 'None yet',
      company_website: String(data.get('company_website') || ''),
    };
    sendEmailCopy(fields);
    const message = [
      "Hello Saumya Tours, I'd like to plan a journey.",
      '',
      `Name: ${fields.name}`,
      `Phone: ${fields.phone}`,
      `Journey: ${fields.tour}`,
      `Departure: ${fields.date}`,
      `Group: ${fields.travelers}`,
      `Requests: ${fields.message}`,
    ].join('\n');
    const url = `https://wa.me/${document.body.dataset.whatsapp}?text=${encodeURIComponent(message)}`;
    showWhatsAppHandoff(form, url, 'Your inquiry is ready.');
  });
});

const hireForm = document.querySelector<HTMLFormElement>('[data-hire-form]');
if (hireForm) {
  setMinDate(hireForm);
  const requested = new URLSearchParams(location.search).get('vehicle');
  hireForm.querySelectorAll<HTMLInputElement>('[name="vehicle"]').forEach((radio) => {
    if (radio.dataset.vehicleId === requested) radio.checked = true;
  });
  hireForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!hireForm.reportValidity()) return;
    const d = new FormData(hireForm);
    const fields = {
      kind: 'hire',
      name: String(d.get('name') || '').trim(),
      vehicle: String(d.get('vehicle') || ''),
      pickup: String(d.get('pickup') || '').trim(),
      dropoff: String(d.get('dropoff') || '').trim(),
      date: String(d.get('date') || ''),
      service: String(d.get('service') || ''),
      people: String(d.get('people') || ''),
      notes: String(d.get('notes') || '').trim() || 'None yet',
      company_website: String(d.get('company_website') || ''),
    };
    sendEmailCopy(fields);
    const text = [
      'Hello Saumya Tours, I would like a local hire quote.',
      '',
      `Name: ${fields.name}`,
      `Vehicle: ${fields.vehicle}`,
      `Pickup: ${fields.pickup}`,
      `Destination: ${fields.dropoff}`,
      `Date: ${fields.date}`,
      `Journey: ${fields.service}`,
      `Travelers: ${fields.people}`,
      `Notes: ${fields.notes}`,
      '',
      'Please confirm availability, suitability, and the total quote.',
    ].join('\n');
    const url = `https://wa.me/${document.body.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
    showWhatsAppHandoff(hireForm, url, 'Your quote request is ready.');
  });
}

const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
function filterTours(category: string, updateURL = false) {
  const allowed = ['all', 'sri-lanka-tours', 'dambadiva-pilgrimages', 'day-excursions'];
  if (!allowed.includes(category)) category = 'all';
  let count = 0;
  document.querySelectorAll<HTMLElement>('[data-tour-category]').forEach((item) => {
    item.hidden = category !== 'all' && item.dataset.tourCategory !== category;
    if (!item.hidden) count++;
  });
  filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  const empty = document.querySelector<HTMLElement>('#empty-tours');
  if (empty) empty.hidden = count > 0;
  const status = document.querySelector('#tour-count');
  if (status) status.textContent = `${count} ${count === 1 ? 'journey' : 'journeys'} to explore`;
  if (updateURL) {
    const url = new URL(location.href);
    if (category === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', category);
    }
    history.pushState({}, '', url);
  }
}

if (filters.length) {
  filterTours(new URLSearchParams(location.search).get('category') || 'all');
  filters.forEach((button) => button.addEventListener('click', () => filterTours(button.dataset.filter!, true)));
  window.addEventListener('popstate', () => filterTours(new URLSearchParams(location.search).get('category') || 'all'));
}

// Single safe image fallback handler for missing remote or local imagery.
document.addEventListener(
  'error',
  (event) => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.closest('main') && !img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = 'true';
      img.removeAttribute('srcset');
      img.src = '/images/travel/sigiriya-gardens-and-rock-1600.webp';
      img.alt = "Sri Lanka's Sigiriya rock fortress";
    }
  },
  true,
);

const guideSearch = document.querySelector<HTMLInputElement>('#guide-search');
const guideCategory = document.querySelector<HTMLSelectElement>('#guide-category');

function filterGuides() {
  const query = guideSearch?.value.trim().toLowerCase() || '';
  const category = guideCategory?.value || 'all';
  let visible = 0;
  document.querySelectorAll<HTMLElement>('[data-guide-card]').forEach((card) => {
    const match =
      (card.dataset.guideSearch?.includes(query) ?? false) &&
      (category === 'all' || card.dataset.guideCategory === category);
    card.hidden = !match;
    if (match) visible++;
  });
  const count = document.querySelector('#guide-count');
  if (count) count.textContent = `${visible} ${visible === 1 ? 'guide' : 'guides'} to explore`;
  const empty = document.querySelector<HTMLElement>('#guide-empty');
  if (empty) empty.hidden = visible > 0;
}

guideSearch?.addEventListener('input', filterGuides);
guideCategory?.addEventListener('change', filterGuides);
document.querySelector('#guide-reset')?.addEventListener('click', () => {
  if (guideSearch) guideSearch.value = '';
  if (guideCategory) guideCategory.value = 'all';
  filterGuides();
  guideSearch?.focus();
});

document.querySelectorAll<HTMLElement>('[data-fleet-card]').forEach((card) => {
  const mainImg = card.querySelector<HTMLImageElement>('[data-fleet-main]');
  const thumbs = card.querySelectorAll<HTMLButtonElement>('[data-fleet-thumb]');
  if (!mainImg || !thumbs.length) return;
  thumbs.forEach((button) => {
    button.addEventListener('click', () => {
      const nextSrc = button.dataset.fleetThumb;
      if (!nextSrc) return;
      mainImg.src = nextSrc;
      if (button.dataset.fleetAlt) mainImg.alt = button.dataset.fleetAlt;
      thumbs.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    });
  });
});
