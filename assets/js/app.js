/* Flor de Luna de la Rosa — interacción. Sin dependencias; nunca usa innerHTML con datos. */
(() => {
  'use strict';
  const { BUSINESS, HOURS, IMAGES, CATEGORIES, PRODUCTS, CONFIGURATOR } = window.SITE;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const IMG_DIR = 'assets/images/web/';
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

  // Crea elementos de forma segura (textContent / setAttribute).
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) if (c !== null && c !== undefined) el.append(c);
    return el;
  }
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

  /* ---------- Imágenes ---------- */
  function applyImage(el, key, sizes) {
    const im = IMAGES[key];
    if (!im) return;
    el.src = IMG_DIR + im.file + '-800.jpg';
    el.srcset = `${IMG_DIR}${im.file}-800.jpg 800w, ${IMG_DIR}${im.file}-1600.jpg 1600w`;
    el.sizes = sizes;
    el.alt = im.alt;
    el.width = im.w; el.height = im.h;
    el.style.objectPosition = im.position;
  }
  const SIZES = {
    hero: '(min-width: 1024px) 430px, 60vw',
    '800': '(min-width: 1024px) 260px, 38vw',
    '1600': '(min-width: 1024px) 560px, 92vw'
  };
  $$('img[data-img]').forEach((el) => applyImage(el, el.dataset.img, SIZES[el.dataset.size] || '50vw'));

  /* ---------- WhatsApp y mapas ---------- */
  const waUrl = (text) => {
    const base = BUSINESS.whatsappNumber ? `https://wa.me/${BUSINESS.whatsappNumber}` : 'https://wa.me/';
    return `${base}?text=${encodeURIComponent(text)}`;
  };
  $$('[data-wa]').forEach((a) => { a.href = waUrl(a.dataset.wa); });
  $$('[data-maps]').forEach((a) => { a.href = BUSINESS.mapsUrl; });
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Abierto ahora (hora de Madrid; no conoce los festivos) ---------- */
  const toMin = (t) => { const [hh, mm] = t.split(':').map(Number); return hh * 60 + mm; };
  function madridNow() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday), min: Number(parts.hour) * 60 + Number(parts.minute) };
  }
  function openStatus() {
    const { day, min } = madridNow();
    const today = HOURS[day] || [];
    const current = today.find(([a, b]) => min >= toMin(a) && min < toMin(b));
    if (current) return { day, open: true, text: `Abierto ahora · hasta las ${current[1]}` };
    const later = today.find(([a]) => min < toMin(a));
    if (later) return { day, open: false, text: `Ahora cerrado · abrimos a las ${later[0]}` };
    return { day, open: false, text: `Ahora cerrado · mañana abrimos a las ${HOURS[(day + 1) % 7][0][0]}` };
  }
  function paintStatus() {
    const st = openStatus();
    $$('[data-open-status]').forEach((el) => {
      el.textContent = st.text;
      const chip = el.closest('.status-chip'); if (chip) chip.classList.toggle('is-open', st.open);
    });
    $$('[data-day]').forEach((li) => li.classList.toggle('is-today', li.dataset.day.split(',').includes(String(st.day))));
  }
  paintStatus();
  setInterval(paintStatus, 60000);

  /* ---------- Cabecera y menú móvil ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const menuBtn = $('#menu-toggle');
  const menu = $('#mobile-menu');
  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    $('.sr-only', menuBtn).textContent = open ? 'Cerrar menú' : 'Abrir menú';
    $('use', menuBtn).setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Catálogo ---------- */
  const state = { cat: 'todo', q: '' };
  const range = BUSINESS.bouquetRange;
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || '';
  const priceText = (p) => {
    if (p.price !== 'ramo') return 'Presupuesto a medida';
    return range ? `${range.min}–${range.max} € orientativo` : 'Precio a consultar';
  };
  const searchIndex = new Map(PRODUCTS.map((p) => [p.id, norm([p.name, catLabel(p.category), p.short, p.description, p.keywords].join(' '))]));

  const grid = $('#grid');
  const empty = $('#empty');
  const status = $('#result-status');
  const qInput = $('#q');
  const qClear = $('#q-clear');

  const filtersEl = $('#filters');
  const filterBtns = CATEGORIES.map((c) => h('button', {
    type: 'button', class: 'pill', 'aria-pressed': String(c.id === state.cat), 'data-cat': c.id,
    onclick: () => { state.cat = c.id; render(); }
  }, c.label));
  filtersEl.append(...filterBtns);

  // Accesos rápidos del hero con miniatura de categoría.
  const heroSwatch = { amor: 'rojas', celebrar: 'gerberas', condolencias: 'condolencias', plantas: 'orquidea', eventos: 'novia' };
  $('#hero-cats').append(...CATEGORIES.filter((c) => c.id !== 'todo').map((c) => {
    const im = IMAGES[heroSwatch[c.id]];
    return h('a', {
      class: 'pill', href: '#catalogo',
      onclick: () => { state.cat = c.id; state.q = ''; qInput.value = ''; render(); }
    }, h('span', { class: 'swatch' + (im ? '' : ' swatch-plain'), 'aria-hidden': 'true' },
      im ? h('img', { src: `${IMG_DIR}${im.file}-800.jpg`, alt: '', width: 18, height: 18, loading: 'lazy', decoding: 'async' }) : null), c.label);
  }));

  // Sin foto: tarjeta tipográfica que invita a pedir fotos reales de la tienda.
  const noPhoto = (p) => h('span', { class: 'no-photo' },
    h('span', { class: 'np-word' }, p.short),
    h('span', { class: 'np-note' }, 'Te enviamos fotos por WhatsApp'));

  function productCard(p) {
    let media;
    if (p.image) {
      media = h('img', { loading: 'lazy', decoding: 'async' });
      applyImage(media, p.image, '(min-width: 1100px) 280px, (min-width: 768px) 31vw, 46vw');
      media.alt = ''; // El nombre del botón ya describe el producto; evita lectura duplicada.
    } else media = noPhoto(p);
    return h('button', {
      type: 'button', class: 'product-card', 'aria-haspopup': 'dialog',
      'aria-label': `${p.name}. ${priceText(p)}. Ver detalles`,
      onclick: (e) => openQuick(p, e.currentTarget)
    },
    h('span', { class: 'media' }, media),
    h('span', { class: 'name' }, p.name),
    h('span', { class: 'meta' }, priceText(p)));
  }
  function customTile() {
    return h('a', { class: 'tile-custom', href: '#disena' },
      h('p', { class: 'h-sub' }, '¿Quieres decir algo concreto? Diseñamos tu ramo a medida.'),
      h('span', { class: 'go small' }, 'Diseñar mi ramo'));
  }

  function render() {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    const list = PRODUCTS.filter((p) => (state.cat === 'todo' || p.category === state.cat)
      && words.every((w) => searchIndex.get(p.id).includes(w)));

    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
    qClear.hidden = !state.q;
    const cards = list.map(productCard);
    if (cards.length) cards.splice(Math.min(5, cards.length), 0, customTile());
    grid.replaceChildren(...cards);
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    $('#empty-q').textContent = state.q || catLabel(state.cat);
    const n = list.length;
    status.textContent = n ? `${n} ${n === 1 ? 'resultado' : 'resultados'}${state.cat !== 'todo' ? ' en ' + catLabel(state.cat) : ''}` : 'Sin resultados';
  }

  qInput.addEventListener('input', () => { state.q = qInput.value; render(); });
  qClear.addEventListener('click', () => { state.q = ''; qInput.value = ''; render(); qInput.focus(); });
  $('#empty-reset').addEventListener('click', () => { state.q = ''; state.cat = 'todo'; qInput.value = ''; render(); qInput.focus(); });
  render();

  /* ---------- Modales ---------- */
  let lastTrigger = null;
  function openDialog(dlg, trigger) {
    lastTrigger = trigger || document.activeElement;
    dlg.showModal();
    const close = $('[data-close]', dlg); if (close) close.focus();
  }
  $$('dialog').forEach((dlg) => {
    $$('[data-close]', dlg).forEach((b) => b.addEventListener('click', () => dlg.close()));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // clic en el fondo
    dlg.addEventListener('close', () => { if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus(); });
  });

  const quick = $('#quick');
  let quickProduct = null;
  function openQuick(p, trigger) {
    quickProduct = p;
    const im = IMAGES[p.image];
    const qImg = $('#quick-img');
    qImg.hidden = !im;
    $('#quick-nophoto').hidden = !!im;
    if (im) applyImage(qImg, p.image, '(min-width: 768px) 460px, 92vw');
    else $('#quick-nophoto').replaceChildren(noPhoto(p));
    $('#quick-cat').textContent = catLabel(p.category);
    $('#quick-title').textContent = p.name;
    $('#quick-desc').textContent = p.description;
    $('#quick-price').textContent = priceText(p);
    $('#quick-wa').href = waUrl(`Hola, Flor de Luna de la Rosa. Me interesa «${p.name}». ¿Me contáis disponibilidad y precio?`);
    $('#quick-credit').textContent = im ? `Foto ilustrativa: ${im.author}, ${im.license}, vía Wikimedia Commons.` : '';
    $('#quick-custom').hidden = !['amor', 'celebrar', 'condolencias'].includes(p.category);
    openDialog(quick, trigger);
  }
  $('#quick-custom').addEventListener('click', () => {
    const p = quickProduct;
    if (p.flower) cfg.flowers = [p.flower];
    if (p.category === 'condolencias') { cfg.occasion = 'Condolencias'; cfg.tone = 'Blancos'; cfg.wrap = p.id === 'corona' ? 'Corona' : 'Centro'; }
    syncForm(); updateSummary();
    lastTrigger = null;
    quick.close();
    const title = $('#cfg-title');
    title.setAttribute('tabindex', '-1');
    title.scrollIntoView({ behavior: smooth() });
    title.focus({ preventScroll: true });
  });

  // Créditos generados desde los datos de imágenes.
  $('#credits-list').append(...Object.values(IMAGES).map((im) => h('li', {},
    h('img', { src: `${IMG_DIR}${im.file}-800.jpg`, alt: '', width: 56, height: 56, loading: 'lazy' }),
    h('div', {},
      h('p', { class: 'm-0' }, h('strong', { class: 'font-medium' }, im.author), ' · ',
        im.licenseUrl ? h('a', { href: im.licenseUrl, target: '_blank', rel: 'noopener noreferrer license', class: 'underline' }, im.license) : im.license),
      h('p', { class: 'm-0 muted' },
        h('a', { href: im.commonsUrl, target: '_blank', rel: 'noopener noreferrer', class: 'underline break-all' }, im.commons.replace(/^File:/, '')),
        `. ${im.modified}`)))));
  $('#open-credits').addEventListener('click', (e) => openDialog($('#credits'), e.currentTarget));

  /* ---------- Configurador ---------- */
  const DEFAULTS = { occasion: 'Te quiero', size: 'mediano', flowers: ['sorpresa'], tone: 'Variados y alegres', wrap: 'Ramo', delivery: 'recoger', date: '', time: '', message: '' };
  const cfg = structuredClone(DEFAULTS);
  const OPTIONS = {
    occasion: CONFIGURATOR.occasions.map((o) => ({ value: o, label: o })),
    size: CONFIGURATOR.sizes.map((s) => ({ value: s.id, label: s.label, hint: s.hint })),
    flowers: CONFIGURATOR.flowers.map((f) => ({ value: f.id, label: f.label })),
    tone: CONFIGURATOR.tones.map((t) => ({ value: t, label: t })),
    wrap: CONFIGURATOR.wraps.map((w) => ({ value: w, label: w })),
    delivery: CONFIGURATOR.delivery.map((d) => ({ value: d.id, label: d.label }))
  };
  const labelOf = (name, value) => (OPTIONS[name].find((o) => o.value === value) || {}).label || value;
  const form = $('#cfg');

  $$('[data-choices]', form).forEach((box) => {
    const name = box.dataset.choices;
    const type = box.dataset.type;
    box.append(...OPTIONS[name].map((o) => h('label', { class: 'choice' },
      h('input', { type, name, value: o.value }),
      h('span', {}, o.label, o.hint ? h('small', {}, o.hint) : null))));
  });

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dateInput = $('#cfg-date');
  dateInput.min = iso(new Date());
  const timeInput = $('#cfg-time');
  const msgInput = $('#cfg-msg');

  function syncForm() {
    $$('input[type=radio]', form).forEach((i) => { i.checked = cfg[i.name] === i.value; });
    $$('input[type=checkbox]', form).forEach((i) => { i.checked = cfg.flowers.includes(i.value); });
    dateInput.value = cfg.date; timeInput.value = cfg.time; msgInput.value = cfg.message;
    $('#cfg-msg-count').textContent = cfg.message.length;
  }

  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.type === 'radio') cfg[t.name] = t.value;
    if (t.type === 'checkbox') {
      if (t.value === 'sorpresa' && t.checked) cfg.flowers = ['sorpresa'];
      else {
        cfg.flowers = $$('input[name=flowers]:checked', form).map((i) => i.value).filter((v) => v !== 'sorpresa');
        if (!cfg.flowers.length) cfg.flowers = ['sorpresa'];
      }
      syncForm();
    }
    if (t === dateInput) { cfg.date = dateInput.value && dateInput.value >= dateInput.min ? dateInput.value : ''; dateInput.value = cfg.date; }
    if (t === timeInput) cfg.time = timeInput.value;
    updateSummary();
  });
  msgInput.addEventListener('input', () => { cfg.message = msgInput.value; $('#cfg-msg-count').textContent = cfg.message.length; updateSummary(); });

  const fmtDate = (v) => { if (!v) return ''; const [y, m, d] = v.split('-'); return `${d}/${m}/${y}`; };

  function estimate() {
    const notes = [];
    let price;
    if (cfg.occasion === 'Condolencias' || cfg.wrap === 'Corona') {
      price = 'A presupuestar';
      notes.push('Coronas y centros de condolencias se presupuestan según tamaño y tipo. Si es urgente, llámanos.');
    } else if (range) {
      price = { pequeno: `Desde ${range.min} €`, mediano: `${range.min}–${range.max} €`, grande: `Desde ${range.max} €` }[cfg.size];
      notes.push('Es una referencia: te confirmamos el precio final antes de prepararlo.');
    } else {
      price = 'Te lo confirmamos';
      notes.push('Te decimos el precio exacto por WhatsApp antes de preparar nada.');
    }
    if (cfg.delivery === 'valladolid') notes.push('El envío se suma según la dirección.');
    if (cfg.delivery === 'provincia') notes.push('Llegamos a Simancas, Santovenia de Pisuerga, Dueñas y alrededores, y también hacia Palencia: te confirmamos coste y hora.');
    if (cfg.flowers.includes('peonias')) notes.push('Las peonías dependen de la temporada.');
    if (cfg.date && cfg.date === iso(new Date())) notes.push('Para hoy: sujeto a disponibilidad y confirmación.');
    return { price, note: notes.join(' ') };
  }

  function summaryRows() {
    const rows = [
      ['Quiero decir', cfg.occasion],
      ['Tamaño', labelOf('size', cfg.size)],
      ['Flores', cfg.flowers.map((f) => labelOf('flowers', f)).join(', ')],
      ['Colores', cfg.tone],
      ['Formato', cfg.wrap],
      ['Entrega', labelOf('delivery', cfg.delivery)],
      ['Fecha', cfg.date ? fmtDate(cfg.date) : 'Sin fecha'],
      ['Hora', cfg.time || 'Sin hora']
    ];
    if (cfg.message.trim()) rows.push(['Tarjeta', `«${cfg.message.trim()}»`]);
    return rows;
  }

  function updateSummary() {
    const rows = summaryRows();
    $('#sum-list').replaceChildren(...rows.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v))));
    const { price, note } = estimate();
    $('#sum-price').textContent = price;
    $('#sum-note').textContent = note;
    const text = ['Hola, Flor de Luna de la Rosa. Quiero hacer este encargo:',
      ...rows.map(([k, v]) => `- ${k}: ${v}`),
      ...(range ? [`Precio orientativo: ${price}.`] : []),
      '¿Me confirmáis disponibilidad y precio?'].join('\n');
    $('#cfg-send').href = waUrl(text);
  }
  $('#cfg-reset').addEventListener('click', () => { Object.assign(cfg, structuredClone(DEFAULTS)); syncForm(); updateSummary(); });
  syncForm(); updateSummary();

  /* ---------- Barra móvil: se oculta junto al envío del configurador y en el pie ---------- */
  const cta = $('#mobile-cta');
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      cta.classList.toggle('is-hidden', visible.size > 0);
    });
    [$('#cfg-send'), $('.site-footer')].forEach((el) => io.observe(el));
  }
})();
