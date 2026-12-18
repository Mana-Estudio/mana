// One rubro (/rubros/<clave>): every active template for it, live, plus a full-screen viewer. This is the link that goes
// to a client: ?para=<name> puts their name in every design, ?pais=ES|MX|US|CA adapts prices and words, ?color=<hex>
// switches the designs to their brand color, and ?ver=<template> opens one straight away.
import { loadCatalog, rubroFromUrl, rubroUrl, plural, pad, escapeHtml, lowerFirst, I18N, L } from './catalogo.js';
import { mockupHtml } from './mockup.js';
import { rowHtml, revealRows, floater, errorHtml } from './rubros.js';
import { personalization, createPreview, createViewer } from './vitrina.js';

const Mana = window.Mana || { reveal: () => {}, refresh: () => {}, reducedMotion: false };
const page = document.querySelector('[data-rubro-page]');
const who = personalization();
const CONTACT = I18N.path('/#contacto');

const ARROW = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

const $ = (sel) => page.querySelector(sel);
const words = (text) => text.split(/\s+/).filter(Boolean)
  .map((w) => `<span class="mask"><span class="w">${escapeHtml(w)}</span></span>`).join(' ');
const line = (text) => `<span class="rh-line">${words(text)}</span>`;

function setMeta(name, content) {
  let m = document.querySelector(`meta[name="${name}"]`);
  if (!m) { m = document.createElement('meta'); m.setAttribute('name', name); document.head.appendChild(m); }
  m.setAttribute('content', content);
}

// One file serves every rubro (vercel.json), so its address for search engines is set here: /rubros/<clave>, without the
// personalization of a client's link, and its twin in the other language.
function setAddress(clave) {
  const base = `${location.origin}`;
  const es = `${base}/rubros/${clave}`;
  const en = `${base}/en/rubros/${clave}`;
  const add = (tag, attrs) => { const n = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); document.head.appendChild(n); };
  add('link', { rel: 'canonical', href: I18N.en ? en : es });
  [['es', es], ['en', en], ['x-default', es]].forEach(([hreflang, href]) => add('link', { rel: 'alternate', hreflang, href }));
  add('meta', { property: 'og:url', content: I18N.en ? en : es });
}

function animateHero() {
  page.classList.remove('is-loading');
  const gsap = window.gsap;
  if (!gsap || Mana.reducedMotion) return;
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(page.querySelectorAll('.rh-title .w'), { yPercent: 120, duration: 1.3, stagger: 0.07 })
    .from(page.querySelectorAll('[data-rh-fade]'), { y: 24, opacity: 0, duration: 1, stagger: 0.08, clearProps: 'transform,opacity' }, 0.3);
}

function renderHero(rubro) {
  const n = rubro.templates.length;
  const nombre = lowerFirst(rubro.nombre);
  $('[data-rh-crumb]').textContent = rubro.categoriaNombre || L('Rubro', 'Industry');
  $('[data-rh-count]').textContent = plural(n, L('diseño', 'design'), L('diseños', 'designs'));
  const title = $('[data-rh-title]');
  const lead = $('[data-rh-lead]');
  if (who.para) {
    const forLine = $('[data-rh-for]');
    forLine.querySelector('span:last-child').textContent = L(`Propuesta para ${who.para}`, `Proposal for ${who.para}`);
    forLine.hidden = false;
    title.innerHTML = I18N.en ? `${line('This could be')} ${line(`${who.para}’s website.`)}` : `${line('Así podría verse')} ${line(`la web de ${who.para}.`)}`;
    title.classList.toggle('is-long', who.para.length > 16);
    lead.textContent = I18N.en
      ? `We took ${n === 1 ? 'a design made' : `${n} designs made`} for ${nombre} and put your name on ${n === 1 ? 'it' : 'them'}. The copy, photos and colors get tailored to your business. Tap any of them and browse it as if it were already your website.`
      : `Tomamos ${n === 1 ? 'un diseño pensado' : `${n} diseños pensados`} para ${nombre} y les pusimos tu nombre. Los textos, las fotos y los colores se ajustan a tu negocio. Tocá cualquiera y recorrelo como si ya fuera tu web.`;
    document.title = L(`Propuesta para ${who.para} — Maná`, `Proposal for ${who.para} — Maná`);
    setMeta('robots', 'noindex, nofollow');
  } else {
    title.innerHTML = `${line(L('Webs para', 'Websites for'))} ${line(`${nombre}.`)}`;
    title.classList.toggle('is-long', nombre.length > 30);
    lead.textContent = I18N.en
      ? `${n === 1 ? 'A design made' : `${n} designs made`} for ${nombre}: what your clients look for before reaching out, one tap away. Tap any of them and browse it as if it were already your website.`
      : `${n === 1 ? 'Un diseño pensado' : `${n} diseños pensados`} para ${nombre}: lo que tus clientes buscan antes de escribirte, a un toque. Tocá cualquiera y recorrelo como si ya fuera tu web.`;
    document.title = L(`Páginas web para ${nombre} | Maná`, `Website design for ${nombre} | Maná`);
    setAddress(rubro.clave);
  }
  setMeta('description', who.para ? lead.textContent : L(`Diseño de páginas web para ${nombre}: ejemplos para recorrer, lo que tus clientes buscan antes de escribirte y el pedido directo a tu WhatsApp.`, `Website design for ${nombre}: examples you can browse, what your clients look for and inquiries straight to your inbox.`));
}

function cardHtml(rubro, t, i) {
  const ideal = t.enfoques.map((e) => e.nombre).join(' · ');
  const swatches = (who.color ? [who.color] : t.palette.swatches).map((c) => `<i style="background:${c}"></i>`).join('');
  return `<article class="pl${i % 3 === 0 ? ' pl-wide' : ''}">
    <a class="pl-card" href="${rubroUrl(rubro.clave, { ver: t.id })}" data-m="card" data-cursor="${L('Recorrer', 'Explore')}" data-index="${i}" aria-label="${L('Recorrer el diseño', 'Explore the design')} ${escapeHtml(t.title)}">
      <div class="pl-shot" style="--mk-c:${t.palette.main}">
        <div class="pl-media" data-m="media">${mockupHtml(t, 'pl-skel')}</div>
      </div>
      <div class="pl-info">
        <div class="pl-text">
          <span class="pl-num mono">${pad(i + 1)} / ${pad(rubro.templates.length)}<span class="pl-badge"><i aria-hidden="true"></i>${L('Vista en vivo', 'Live preview')}</span></span>
          <h2 class="pl-title d" data-m="title">${escapeHtml(t.title)}</h2>
          ${t.detail ? `<p class="pl-detail">${escapeHtml(t.detail)}</p>` : ''}
          ${ideal ? `<p class="pl-for mono">${L('Ideal para', 'Ideal for')} ${escapeHtml(ideal)}</p>` : ''}
          ${t.idioma === 'en' && !I18N.en ? '<p class="pl-for mono">En inglés</p>' : ''}
          ${I18N.en && t.idioma !== 'en' ? '<p class="pl-for mono">Sample in Spanish · we build it in English</p>' : ''}
        </div>
        <div class="pl-side">
          <span class="pl-sw" aria-hidden="true">${swatches}</span>
          <span class="arrow" data-m="arrow" aria-hidden="true">${ARROW}</span>
        </div>
      </div>
    </a>
  </article>`;
}

function verUrl(id) {
  const u = new URL(location.href);
  if (id) u.searchParams.set('ver', id); else u.searchParams.delete('ver');
  return `${u.pathname}${u.search}${u.hash}`;
}

function renderGallery(rubro) {
  const grid = $('[data-rubro-grid]');
  const templates = rubro.templates;
  grid.innerHTML = templates.map((t, i) => cardHtml(rubro, t, i)).join('');
  const cards = Array.from(grid.querySelectorAll('.pl-card'));
  // A landscape card shows the desktop site; a portrait one (phones) shows the mobile site.
  const size = (w, h) => (h > w ? 390 : w < 760 ? 1280 : 1440);
  const thumbs = cards.map((card, i) => {
    const p = createPreview({ template: templates[i], rubro, who, host: card.querySelector('.pl-media'), size });
    p.loadWhenNear(card);
    return p;
  });
  cards.forEach((card, i) => {
    Mana.reveal(card.parentElement, i % 3 === 0 ? 0 : (i % 3 - 1) * 0.12);
    card.addEventListener('mouseenter', () => thumbs[i].activate());
    card.addEventListener('mouseleave', () => thumbs[i].deactivate());
  });

  // Opening adds a history entry, so the phone's back button closes the viewer. Closing it from the page just rewrites
  // the address: history.back() can't be trusted (Chrome skips entries it considers unprompted, even out of the site).
  const viewer = createViewer({
    rubro, who, templates, contactHref: CONTACT,
    onChange: (t) => history.replaceState({ ver: t.id }, '', verUrl(t.id)),
    onClose: () => history.replaceState(null, '', verUrl('')),
  });
  const openAt = (i, from) => {
    viewer.open(i, from);
    history.pushState({ ver: templates[i].id }, '', verUrl(templates[i].id));
  };
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.pl-card');
    if (!card || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    openAt(Number(card.dataset.index), card);
  });
  window.addEventListener('popstate', () => {
    const ver = new URLSearchParams(location.search).get('ver');
    const i = templates.findIndex((t) => t.id === ver);
    if (i >= 0) { if (!viewer.isOpen) viewer.open(i, cards[i]); else viewer.go(i); }
    else if (viewer.isOpen) viewer.close();
  });
  const first = templates.findIndex((t) => t.id === new URLSearchParams(location.search).get('ver'));
  if (first >= 0) viewer.open(first, null);
}

function renderOthers(catalog, rubro) {
  const section = $('[data-rubro-others]');
  const list = section.querySelector('[data-rubros-list]');
  const others = catalog.rubros.filter((r) => !rubro || r.clave !== rubro.clave);
  if (!others.length) { section.hidden = true; return; }
  if (!rubro) section.querySelector('[data-others-title]').textContent = L('Rubros con diseños', 'Industries with designs');
  list.innerHTML = others.slice(0, 8).map(rowHtml).join('');
  revealRows(list);
  floater((k) => catalog.rubro(k)).attach(list);
}

function renderMissing(catalog) {
  page.classList.add('is-missing');
  $('[data-rh-crumb]').textContent = L('Rubro', 'Industry');
  $('[data-rh-count]').textContent = '';
  $('[data-rh-title]').innerHTML = I18N.en ? `${line('That industry')} ${line('isn’t here yet.')}` : `${line('Ese rubro')} ${line('todavía no está.')}`;
  $('[data-rh-lead]').textContent = L('Mirá los rubros que ya tienen diseños, o contanos de tu negocio: también hacemos webs desde cero.', 'Browse the industries that already have designs, or tell us about your business: we also build websites from scratch.');
  $('[data-rh-cta]').textContent = L('Contanos de tu negocio', 'Tell us about your business');
  $('[data-rh-ver]').hidden = true;
  $('[data-share]').hidden = true;
  $('[data-rubro-gallery]').hidden = true;
  document.title = L('Rubro sin diseños todavía — Maná', 'No designs for this industry yet — Maná');
  setMeta('robots', 'noindex');
  renderOthers(catalog, null);
  animateHero();
}

function setupShare() {
  const btn = $('[data-share]');
  if (!btn) return;
  const label = btn.querySelector('[data-share-label]');
  btn.addEventListener('click', async () => {
    const url = `${location.origin}${verUrl('')}`;
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url);
      label.textContent = L('Link copiado', 'Link copied');
    } catch (e) {
      label.textContent = L('Copiá el link de arriba', 'Copy the link above');
    }
    setTimeout(() => { label.textContent = L('Compartir', 'Share'); }, 2400);
  });
}

async function init() {
  const clave = rubroFromUrl();
  let catalog;
  try {
    catalog = await loadCatalog();
  } catch (e) {
    page.classList.remove('is-loading');
    $('[data-rh-title]').innerHTML = line(L('No pudimos cargar los diseños.', 'We couldn’t load the designs.'));
    const grid = $('[data-rubro-grid]');
    grid.innerHTML = errorHtml(L('Revisá la conexión y probá de nuevo.', 'Check your connection and try again.'));
    grid.querySelector('[data-retry]').addEventListener('click', () => location.reload());
    return;
  }
  const rubro = catalog.rubro(clave);
  if (!rubro) { renderMissing(catalog); return; }
  renderHero(rubro);
  renderGallery(rubro);
  renderOthers(catalog, rubro);
  setupShare();
  animateHero();
  Mana.refresh();
}

if (page) init();
