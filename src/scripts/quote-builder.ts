interface DayRow {
  date: string;
  route: string;
  details: string;
}

interface QuoteData {
  docType: string;
  ref: string;
  quoteDate: string;
  title: string;
  travelDates: string;
  groupSize: string;
  vehicle: string;
  driver: string;
  currency: string;
  price: string;
  priceNote: string;
  days: DayRow[];
  inclusions: string;
  exclusions: string;
  notes: string;
}

interface SavedQuote extends QuoteData {
  savedAt: string;
}

const STORAGE_KEY = 'saumya_saved_quotes_v1';
const AUTH_KEY = 'saumya_portal_unlocked_v1';

const WAGONR_QUOTE_PRESET: QuoteData = {
  docType: 'Quotation',
  ref: 'SMY-2026-1220',
  quoteDate: '8 Dec 2026',
  title: 'Sri Lanka 8-Day Round Trip — Colombo · Galle · Mirissa · Kataragama · Nuwara Eliya · Kandy · Sigiriya · Colombo',
  travelDates: '20 Dec – 27 Dec 2026 (8 days / 7 nights)',
  groupSize: '2 passengers',
  vehicle: 'Suzuki Wagon R (AC)',
  driver: 'Driver & fuel · 900 km included',
  currency: 'LKR',
  price: '175,000',
  priceNote: 'Suzuki Wagon R (AC), driver, fuel, 900 km, pickup & drop-off included',
  days: [
    { date: '20 Dec', route: 'Pickup → Colombo / Galle', details: 'Pickup and transfer via Colombo to Galle.' },
    { date: '21 Dec', route: 'Galle → Mirissa', details: 'Southern coast transfer to Mirissa.' },
    { date: '22 Dec', route: 'Mirissa → Kataragama', details: 'Transfer from Mirissa to Kataragama.' },
    { date: '23 Dec', route: 'Kataragama → Nuwara Eliya', details: 'Drive up to Nuwara Eliya hill country.' },
    { date: '24 Dec', route: 'Nuwara Eliya → Kandy', details: 'Transfer through tea country to Kandy.' },
    { date: '25 Dec', route: 'Kandy → Sigiriya', details: 'Transfer to Sigiriya / Cultural Triangle.' },
    { date: '26 Dec', route: 'Sigiriya', details: 'Sigiriya & local sightseeing (flexible around your hotel nights).' },
    { date: '27 Dec', route: 'Sigiriya → Colombo Drop-Off', details: 'Return drive and final drop-off in Colombo / airport as arranged.' },
  ],
  inclusions: [
    'Private air-conditioned Suzuki Wagon R for 8 days / 7 nights (20–27 Dec 2026)',
    'Driver and fuel for the planned itinerary',
    'Up to 900 km total distance included',
    'Pickup (20 Dec) and final drop-off (27 Dec) included',
    'Route: Colombo → Galle → Mirissa → Kataragama → Nuwara Eliya → Kandy → Sigiriya → Colombo',
  ].join('\n'),
  exclusions: [
    'Hotel or villa accommodation costs',
    'Meals, drinks, attraction / entrance tickets & personal expenses',
    'Additional distance above the included 900 km (charged separately if exceeded)',
    'Highway tolls & paid parking unless agreed otherwise',
  ].join('\n'),
  notes: '',
};

const SOUTH_COAST_CONFIRM_PRESET: QuoteData = {
  docType: 'Booking Confirmation',
  ref: 'SMY-CNF-2026-1216',
  quoteDate: '8 Dec 2026',
  title: 'South Coast — 7 Days / 6 Nights (Airport Pickup & Drop-Off · Matara · Hiriketiya · Weligama · Galle Fort)',
  travelDates: '16 Dec – 22 Dec 2026 (7 days / 6 nights)',
  groupSize: 'To be confirmed',
  vehicle: 'Toyota KDH High Roof (AC)',
  driver: '700 km included (extra LKR 110 / km)',
  currency: 'LKR',
  price: '180,000',
  priceNote: 'LKR 175,000 transport (700 km) + LKR 5,000 water, parking & highway tickets',
  days: [
    { date: '16 Dec', route: 'Airport → Matara', details: 'Airport pickup and transfer to Matara. Night 1: Matara.' },
    { date: '17 Dec', route: 'Matara', details: 'Stay in Matara. Night 2: Matara.' },
    { date: '18 Dec', route: 'Matara → Hiriketiya', details: 'Transfer to Hiriketiya. Night 3: Hiriketiya.' },
    { date: '19 Dec', route: 'Hiriketiya', details: 'Stay in Hiriketiya. Night 4: Hiriketiya.' },
    { date: '20 Dec', route: 'Hiriketiya → Weligama', details: 'Transfer to Weligama. Night 5: Weligama.' },
    { date: '21 Dec', route: 'Weligama / Galle Fort', details: 'Galle Fort city tour; return to Weligama. Night 6: Weligama.' },
    { date: '22 Dec', route: 'Weligama → Airport', details: 'Return airport transfer from Weligama to Bandaranaike International Airport (departure timing to be confirmed).' },
  ],
  inclusions: [
    'Toyota KDH High Roof (AC) transport package for 7 days / 6 nights (LKR 175,000)',
    'Included distance: up to 700 km total (additional distance charged at LKR 110 / km)',
    'Water, parking & highway / expressway tickets allowance (+ LKR 5,000)',
    'Airport pickup (16 Dec), return airport drop-off (22 Dec) & Galle Fort city tour (provisionally on Day 6; timing agreed with guest)',
    'Stay itinerary covered by route: Matara (2 nights), Hiriketiya (2 nights), Weligama (2 nights)',
  ].join('\n'),
  exclusions: [
    'Hotel or villa accommodation costs (the 6 nights describe the transport stay plan only)',
    'Additional distance above the included 700 km (billed at LKR 110 / km)',
    'Guest meals, activity / attraction tickets & personal expenses',
  ].join('\n'),
  notes: '',
};

const QUOTE_PRESET: QuoteData = {
  docType: 'Quotation',
  ref: 'SMY-2026-1129',
  quoteDate: '25 Nov 2026',
  title: 'Sri Lanka 8-Day Group Trip — Colombo & South Coast',
  travelDates: 'Sun 29 Nov – Sun 6 Dec 2026 (8 days)',
  groupSize: '5 passengers with luggage',
  vehicle: 'Nissan Caravan E25 (AC)',
  driver: 'Driver',
  currency: 'LKR',
  price: '125,000',
  priceNote: 'Van, driver, fuel, parking tickets & toll fees',
  days: [
    { date: 'Sun 29 Nov', route: 'CMB Airport to Colombo', details: '08:10 AM pickup to Cinnamon Life; evening casino / Colombo drops.' },
    { date: 'Mon 30 Nov', route: 'Colombo to Ahangama', details: 'Late-morning transfer to Ahangama villa; local lunch, sunset & Weligama dinner drops.' },
    { date: 'Tue 1 Dec', route: 'Mirissa, Dalawella & Unawatuna', details: '~5:15 AM Mirissa Harbour drop & return, afternoon Dalawella, night Unawatuna (Lazies) drop & pickup.' },
    { date: 'Wed 2 Dec', route: 'Ahangama Local & Nightlife', details: 'Kai Beach Club, The Cliff, Doctor’s House / Shima Guni night drop & return.' },
    { date: 'Thu 3 Dec', route: 'Ahangama & Mirissa', details: 'Morning Ember & Ice (or backup Mirissa boat), 2–7 PM Mirissa Harbour yacht transfers, night Ahangama drops.' },
    { date: 'Fri 4 Dec', route: 'Hiriketiya Day Trip', details: 'Morning local spa drop, ~2:00 PM drive to Hiriketiya (La Playa, Smoke & Bitters, Secret Jungle Party) & return to Ahangama.' },
    { date: 'Sat 5 Dec', route: 'Ahangama / Weligama or Hiriketiya', details: 'Brunch & afternoon spa or Dalawella drops; night drop & return (Secret Pearl Bar or Dots Bay House).' },
    { date: 'Sun 6 Dec', route: 'Ahangama to CMB Airport', details: '~10:00 AM departure from Ahangama to reach airport around 2:00 PM for 17:15 flight.' },
  ],
  inclusions: [
    'Private AC Nissan Caravan E25 for 8 days (29 Nov – 6 Dec 2026)',
    'Driver',
    'Fuel for the planned itinerary above (airport transfers, Colombo to Ahangama, south-coast local runs & airport drop)',
    'Parking tickets & expressway toll fees',
  ].join('\n'),
  exclusions: ['Hotels, villas & early check-in charges', 'Meals, drinks, personal expenses & visa/ETA'].join('\n'),
  notes:
    'Please share flight details, villa pin, and late-night return times ahead with the driver so rest times are managed safely. Subject to availability until confirmed.',
};

const BLANK_PRESET: QuoteData = {
  docType: 'Quotation',
  ref: `SMY-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}`,
  quoteDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
  title: 'Sri Lanka Private Transport',
  travelDates: '',
  groupSize: '',
  vehicle: 'Nissan Caravan E25 (AC)',
  driver: 'Driver & fuel',
  currency: 'LKR',
  price: '',
  priceNote: 'Vehicle, driver & fuel',
  days: [
    { date: 'Day 1', route: '', details: '' },
    { date: 'Day 2', route: '', details: '' },
  ],
  inclusions: ['Private AC vehicle for the full schedule', 'Driver & fuel for the planned route'].join('\n'),
  exclusions: ['Hotels, meals & personal expenses', 'Entrance tickets & personal activities'].join('\n'),
  notes: '',
};

function encodeQuoteHash(data: QuoteData): string {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeQuoteHash(hash: string): QuoteData | null {
  const match = hash.match(/(?:^#|&)q=([A-Za-z0-9_-]+)/);
  if (!match) return null;
  try {
    const padded = match[1].replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const bin = atob(padded + '='.repeat(padLen));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (parsed && typeof parsed === 'object') {
      return {
        ...BLANK_PRESET,
        ...parsed,
        days: Array.isArray(parsed.days) ? parsed.days : BLANK_PRESET.days,
        inclusions: Array.isArray(parsed.inclusions) ? parsed.inclusions.join('\n') : String(parsed.inclusions ?? ''),
        exclusions: Array.isArray(parsed.exclusions) ? parsed.exclusions.join('\n') : String(parsed.exclusions ?? ''),
      };
    }
  } catch {
    return null;
  }
  return null;
}

const gate = document.querySelector<HTMLElement>('#portal-gate');
const app = document.querySelector<HTMLElement>('#portal-app');
const form = document.querySelector<HTMLFormElement>('#qb-form');

if (gate && app && form) {
  const expectedPass = gate.dataset.pass || 'saumya2026';
  const unlockForm = document.querySelector<HTMLFormElement>('#qb-unlock-form');
  const passInput = document.querySelector<HTMLInputElement>('#qb-passcode');
  const unlockError = document.querySelector<HTMLElement>('#qb-unlock-error');
  const lockHint = document.querySelector<HTMLElement>('#qb-lock-hint');

  const incomingFromHash = decodeQuoteHash(location.hash);
  if (incomingFromHash && lockHint) {
    lockHint.textContent = `Incoming quote ready (${incomingFromHash.ref || incomingFromHash.title}) — enter the portal passcode to open it.`;
  }

  function unlock() {
    gate!.hidden = true;
    app!.hidden = false;
    try {
      sessionStorage.setItem(AUTH_KEY, '1');
    } catch {}
  }

  function lock() {
    app!.hidden = true;
    gate!.hidden = false;
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch {}
    if (passInput) {
      passInput.value = '';
      passInput.focus();
    }
  }

  if (sessionStorage.getItem(AUTH_KEY) === '1') {
    unlock();
  }

  unlockForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if ((passInput?.value || '').trim() === expectedPass) {
      if (unlockError) unlockError.textContent = '';
      unlock();
    } else {
      if (unlockError) unlockError.textContent = 'Incorrect passcode. Please try again.';
      passInput?.select();
    }
  });

  document.querySelector('#qb-lock-btn')?.addEventListener('click', lock);

  const daysContainer = document.querySelector<HTMLElement>('#qb-days-list')!;
  const daysBody = document.querySelector<HTMLElement>('#qs-days-body')!;
  const incList = document.querySelector<HTMLElement>('#qs-inclusions-list')!;
  const excList = document.querySelector<HTMLElement>('#qs-exclusions-list')!;
  const notesWrap = document.querySelector<HTMLElement>('#qs-notes-wrap')!;
  const statusEl = document.querySelector<HTMLElement>('#qb-status')!;
  const savedListEl = document.querySelector<HTMLElement>('#qb-saved-list')!;
  const savedEmptyEl = document.querySelector<HTMLElement>('#qb-saved-empty')!;
  const savedCountEl = document.querySelector<HTMLElement>('#qb-saved-count')!;
  const tabButtons = document.querySelectorAll<HTMLButtonElement>('[data-qb-tab]');

  let days: DayRow[] = [];

  function setTab(tabName: 'edit' | 'preview' | 'saved') {
    app!.dataset.activeTab = tabName;
    tabButtons.forEach((btn) => btn.setAttribute('aria-selected', String(btn.dataset.qbTab === tabName)));
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTab(btn.dataset.qbTab as 'edit' | 'preview' | 'saved');
    });
  });

  setTab(incomingFromHash ? 'preview' : 'edit');

  function setOut(name: string, value: string) {
    document.querySelectorAll<HTMLElement>(`[data-out="${name}"]`).forEach((el) => {
      el.textContent = value;
    });
  }

  function getValue(name: string): string {
    const field = form!.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
    return field ? field.value.trim() : '';
  }

  function setValue(name: string, value: string) {
    const field = form!.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
    if (field) field.value = value;
  }

  function readCurrentQuote(): QuoteData {
    return {
      docType: getValue('docType') || 'Quotation',
      ref: getValue('ref'),
      quoteDate: getValue('quoteDate'),
      title: getValue('title'),
      travelDates: getValue('travelDates'),
      groupSize: getValue('groupSize'),
      vehicle: getValue('vehicle'),
      driver: getValue('driver'),
      currency: getValue('currency') || 'LKR',
      price: getValue('price'),
      priceNote: getValue('priceNote'),
      days: days.map((d) => ({ ...d })),
      inclusions: getValue('inclusions'),
      exclusions: getValue('exclusions'),
      notes: getValue('notes'),
    };
  }

  function renderDaysEditor() {
    daysContainer.replaceChildren();
    days.forEach((row, index) => {
      const wrap = document.createElement('div');
      wrap.className = 'qb-day-row';

      const top = document.createElement('div');
      top.className = 'qb-day-top';

      const dateInput = document.createElement('input');
      dateInput.type = 'text';
      dateInput.value = row.date;
      dateInput.placeholder = 'Date';
      dateInput.setAttribute('aria-label', `Day ${index + 1} date`);
      dateInput.addEventListener('input', () => {
        days[index].date = dateInput.value;
        syncPreview();
      });

      const routeInput = document.createElement('input');
      routeInput.type = 'text';
      routeInput.value = row.route;
      routeInput.placeholder = 'Route';
      routeInput.setAttribute('aria-label', `Day ${index + 1} route`);
      routeInput.addEventListener('input', () => {
        days[index].route = routeInput.value;
        syncPreview();
      });

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'qb-remove-day';
      removeBtn.textContent = '×';
      removeBtn.setAttribute('aria-label', `Remove day ${index + 1}`);
      removeBtn.addEventListener('click', () => {
        days.splice(index, 1);
        renderDaysEditor();
        syncPreview();
      });

      top.append(dateInput, routeInput, removeBtn);

      const detailsInput = document.createElement('input');
      detailsInput.type = 'text';
      detailsInput.value = row.details;
      detailsInput.placeholder = 'Transport details';
      detailsInput.setAttribute('aria-label', `Day ${index + 1} details`);
      detailsInput.addEventListener('input', () => {
        days[index].details = detailsInput.value;
        syncPreview();
      });

      wrap.append(top, detailsInput);
      daysContainer.append(wrap);
    });
  }

  function renderBullets(container: HTMLElement, raw: string) {
    container.replaceChildren();
    raw
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        container.append(li);
      });
  }

  function syncPreview() {
    const currency = getValue('currency') || 'LKR';
    const price = getValue('price');
    setOut('docType', getValue('docType') || 'Quotation');
    setOut('ref', getValue('ref'));
    setOut('quoteDate', getValue('quoteDate'));
    setOut('title', getValue('title'));
    setOut('travelDates', getValue('travelDates'));
    setOut('groupSize', getValue('groupSize'));
    setOut('vehicle', getValue('vehicle'));
    setOut('driver', getValue('driver'));
    setOut('priceDisplay', price ? `${currency} ${price}` : `${currency} —`);
    setOut('priceNote', getValue('priceNote'));

    const notes = getValue('notes');
    setOut('notes', notes);
    notesWrap.hidden = !notes;

    daysBody.replaceChildren();
    days.forEach((row) => {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      td1.className = 'qd-col-day';
      td1.textContent = row.date;

      const td2 = document.createElement('td');
      td2.className = 'qd-col-route';
      td2.textContent = row.route;

      const td3 = document.createElement('td');
      td3.textContent = row.details;

      tr.append(td1, td2, td3);
      daysBody.append(tr);
    });

    renderBullets(incList, getValue('inclusions'));
    renderBullets(excList, getValue('exclusions'));
  }

  function loadQuote(data: QuoteData) {
    setValue('docType', data.docType || 'Quotation');
    setValue('ref', data.ref || '');
    setValue('quoteDate', data.quoteDate || '');
    setValue('title', data.title || '');
    setValue('travelDates', data.travelDates || '');
    setValue('groupSize', data.groupSize || '');
    setValue('vehicle', data.vehicle || '');
    setValue('driver', data.driver || '');
    setValue('currency', data.currency || 'LKR');
    setValue('price', data.price || '');
    setValue('priceNote', data.priceNote || '');
    setValue('inclusions', data.inclusions || '');
    setValue('exclusions', data.exclusions || '');
    setValue('notes', data.notes || '');

    days = (data.days || []).map((d) => ({ ...d }));
    renderDaysEditor();
    syncPreview();
  }

  function readSavedQuotes(): SavedQuote[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeSavedQuotes(list: SavedQuote[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {}
    renderSavedList();
  }

  function renderSavedList() {
    const list = readSavedQuotes();
    savedCountEl.textContent = String(list.length);
    savedEmptyEl.hidden = list.length > 0;
    savedListEl.replaceChildren();

    list.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'qb-saved-card';

      const info = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${item.ref || 'Draft'} — ${item.title || 'Untitled'}`;
      const meta = document.createElement('span');
      meta.textContent = `${item.docType} · ${item.vehicle} · ${item.currency} ${item.price || '—'}`;
      info.append(strong, meta);

      const actions = document.createElement('div');
      actions.className = 'qb-saved-actions';

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'qb-chip';
      openBtn.textContent = 'Open';
      openBtn.addEventListener('click', () => {
        loadQuote(item);
        setTab('edit');
        statusEl.textContent = `Loaded ${item.ref || item.title}.`;
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'qb-chip';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        const next = readSavedQuotes();
        next.splice(idx, 1);
        writeSavedQuotes(next);
        statusEl.textContent = 'Removed saved quote.';
      });

      actions.append(openBtn, delBtn);
      card.append(info, actions);
      savedListEl.append(card);
    });
  }

  function saveCurrentQuote() {
    const current = readCurrentQuote();
    const list = readSavedQuotes();
    const entry: SavedQuote = { ...current, savedAt: new Date().toISOString() };
    const existingIdx = list.findIndex((q) => q.ref && q.ref === current.ref);
    if (existingIdx >= 0) {
      list[existingIdx] = entry;
    } else {
      list.unshift(entry);
    }
    writeSavedQuotes(list.slice(0, 30));
    statusEl.textContent = `Saved "${current.ref || current.title}" on this device.`;
  }

  function buildWhatsAppText(): string {
    const q = readCurrentQuote();
    const priceDisplay = `${q.currency} ${q.price}`;
    const schedule = q.days.map((d) => `- ${d.date} (${d.route}): ${d.details}`).join('\n');
    const inc = q.inclusions
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `- ${l}`)
      .join('\n');
    const exc = q.exclusions
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `- ${l}`)
      .join('\n');

    return [
      `Saumya Tours — ${q.docType} (${q.ref})`,
      '',
      `${q.title}`,
      `Dates: ${q.travelDates}`,
      `Passengers: ${q.groupSize}`,
      `Vehicle: ${q.vehicle}`,
      `Distance / Driver: ${q.driver}`,
      `Total Charge: ${priceDisplay} (${q.priceNote})`,
      '',
      'Schedule:',
      schedule,
      '',
      'Included:',
      inc,
      '',
      'Not included:',
      exc,
      ...(q.notes ? ['', q.notes] : []),
      '',
      `Saumya Tours | ${form!.dataset.phone} | saumyatours.com`,
    ].join('\n');
  }

  async function copyWhatsApp() {
    try {
      await navigator.clipboard.writeText(buildWhatsAppText());
      statusEl.textContent = 'WhatsApp text copied.';
    } catch {
      statusEl.textContent = 'Copy blocked — tap Open WhatsApp instead.';
    }
  }

  async function copyShareLink() {
    const base = `${location.origin}${location.pathname}`;
    const shareUrl = `${base}#q=${encodeQuoteHash(readCurrentQuote())}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      statusEl.textContent = 'Shareable quote link copied.';
    } catch {
      history.replaceState(null, '', `#q=${encodeQuoteHash(readCurrentQuote())}`);
      statusEl.textContent = 'Updated address bar with shareable quote link.';
    }
  }

  function openWhatsApp() {
    const text = buildWhatsAppText();
    const digits = getValue('clientPhone').replace(/\D/g, '');
    const url = digits
      ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    statusEl.textContent = 'Opened WhatsApp with your quote.';
  }

  form.addEventListener('input', syncPreview);
  form.addEventListener('change', syncPreview);

  document.querySelector('#qb-add-day')?.addEventListener('click', () => {
    days.push({ date: `Day ${days.length + 1}`, route: '', details: '' });
    renderDaysEditor();
    syncPreview();
  });

  document.querySelector('#qb-load-wagonr')?.addEventListener('click', () => {
    loadQuote(WAGONR_QUOTE_PRESET);
    statusEl.textContent = 'Loaded Suzuki Wagon R quote (LKR 175,000).';
  });

  document.querySelector('#qb-load-confirm')?.addEventListener('click', () => {
    loadQuote(SOUTH_COAST_CONFIRM_PRESET);
    statusEl.textContent = 'Loaded South Coast Booking Confirmation (LKR 180,000).';
  });

  document.querySelector('#qb-load-preset')?.addEventListener('click', () => {
    loadQuote(QUOTE_PRESET);
    statusEl.textContent = 'Loaded Nissan Caravan E25 quote (LKR 125,000).';
  });

  document.querySelector('#qb-reset-blank')?.addEventListener('click', () => {
    loadQuote(BLANK_PRESET);
    setTab('edit');
    statusEl.textContent = 'Started a new blank quote.';
  });

  const triggerPrint = () => window.print();
  document.querySelector('#qb-print')?.addEventListener('click', triggerPrint);
  document.querySelector('#qb-print-top')?.addEventListener('click', triggerPrint);
  document.querySelector('#qb-mobile-pdf')?.addEventListener('click', triggerPrint);

  document.querySelector('#qb-save-top')?.addEventListener('click', saveCurrentQuote);
  document.querySelector('#qb-mobile-save')?.addEventListener('click', saveCurrentQuote);

  document.querySelector('#qb-copy-wa')?.addEventListener('click', copyWhatsApp);
  document.querySelector('#qb-copy-wa-top')?.addEventListener('click', copyWhatsApp);
  document.querySelector('#qb-copy-link')?.addEventListener('click', copyShareLink);

  document.querySelector('#qb-open-wa')?.addEventListener('click', openWhatsApp);
  document.querySelector('#qb-mobile-wa')?.addEventListener('click', openWhatsApp);

  renderSavedList();
  loadQuote(incomingFromHash || WAGONR_QUOTE_PRESET);
  if (incomingFromHash) {
    statusEl.textContent = `Loaded incoming quote (${incomingFromHash.ref || incomingFromHash.title}).`;
  }
}
