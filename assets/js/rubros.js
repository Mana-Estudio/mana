// Rubros: the /rubros/ page ([data-rubros="index"]) is built from the catalog Radar publishes, so a rubro shows up there
// as soon as it has an active template. The home section ([data-rubros="home"]) is the list of rubros we work in.
import { loadCatalog, rubroUrl, plural, pad, escapeHtml, L } from './catalogo.js';
import { mockupHtml } from './mockup.js';
import { personalization, createPreview, prefetch } from './vitrina.js';

const Mana = window.Mana || { reveal: () => {}, refresh: () => {}, reducedMotion: false };

const ARROW = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

export function rowHtml(r, i) {
  const t = r.templates;
  const dots = t.slice(0, 5).map((x) => `<i style="background:${x.palette.main}"></i>`).join('');
  return `<li class="rb-item">
    <a class="rb-row" href="${rubroUrl(r.clave)}" data-m="card" data-rubro="${escapeHtml(r.clave)}" style="--rb-c:${t[0].palette.main}">
      <span class="rb-num mono">${pad(i + 1)}</span>
      <span class="rb-main">
        <span class="rb-name d" data-m="title">${escapeHtml(r.nombre)}</span>
        <span class="rb-cat mono">${escapeHtml(r.categoriaNombre)}</span>
      </span>
      <span class="rb-dots" aria-hidden="true">${dots}</span>
      <span class="rb-count mono">${plural(t.length, L('diseño', 'design'), L('diseños', 'designs'))}</span>
      <span class="arrow rb-arrow" data-m="arrow" aria-hidden="true">${ARROW}</span>
      <span class="rb-strip" aria-hidden="true">${t.slice(0, 4).map((x) => mockupHtml(x, 'rb-mini')).join('')}</span>
    </a>
  </li>`;
}

export function revealRows(list) {
  Array.from(list.children).forEach((li, i) => Mana.reveal(li, Math.min(i, 10) * 0.06));
}

export function errorHtml(text) {
  return `<div class="rb-error" role="alert"><p>${escapeHtml(text)}</p><button type="button" class="pill-btn" data-retry>${L('Reintentar', 'Try again')}</button></div>`;
}

// A fan of the rubro's designs, live, that follows the pointer over the list (desktop only). Each card is the real
// site: it shows the drawing until the site has loaded. The front card plays and scrolls down by itself; the side ones
// play their intro and hold still, so only one site animates at a time. Cards stay in the fan (an iframe reloads if
// it's moved), hidden and frozen, so coming back to a rubro is instant; the oldest go first.
const FAN_W = 360;
const FAN_H = 270;
const POOL = 6;

export function floater(byKey) {
  const gsap = window.gsap;
  const fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (Mana.reducedMotion || !fine || !gsap) return { attach() {} };
  const who = personalization();
  const host = document.querySelector('[data-mana-root]') || document.body;
  const el = document.createElement('div');
  el.className = 'rb-float';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="rb-fan"></div>';
  host.appendChild(el);
  const fan = el.firstChild;
  gsap.set(el, { autoAlpha: 0, scale: 0.85 });
  const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
  const shells = new Map();
  let current = null;
  let dwell = 0;

  const place = (e, instant) => {
    const right = e.clientX + 70 + FAN_W + 110 < window.innerWidth;
    const x = right ? e.clientX + 70 + 110 : e.clientX - 70 - FAN_W - 110;
    const y = Math.min(Math.max(e.clientY - FAN_H / 2, 24), window.innerHeight - FAN_H - 40);
    if (instant) gsap.set(el, { x, y });
    else { xTo(x); yTo(y); }
  };

  const shellFor = (t, rubro) => {
    const key = `${rubro.clave}:${t.id}`;
    let s = shells.get(key);
    if (!s) {
      const card = document.createElement('div');
      card.className = 'rb-card';
      card.innerHTML = mockupHtml(t, 'rb-mk');
      fan.appendChild(card);
      gsap.set(card, { autoAlpha: 0 });
      s = { key, card, shown: false, used: 0, preview: createPreview({ template: t, rubro, who, host: card, size: () => 1200 }) };
      shells.set(key, s);
    }
    s.used = performance.now();
    return s;
  };
  const evict = () => {
    const spare = Array.from(shells.values()).filter((s) => !s.shown).sort((a, b) => a.used - b.used);
    spare.slice(0, Math.max(0, shells.size - POOL)).forEach((s) => {
      s.preview.destroy();
      s.card.remove();
      shells.delete(s.key);
    });
  };
  const hideShell = (s) => {
    s.shown = false;
    s.preview.deactivate(0, true);
    gsap.to(s.card, { autoAlpha: 0, y: 40, rotation: 0, scale: 0.9, duration: 0.3, ease: 'power2.out', overwrite: true });
  };

  const show = (rubro, e) => {
    if (!rubro || current === rubro.clave) return;
    const first = current === null;
    current = rubro.clave;
    const list = rubro.templates.slice(0, 3).map((t) => shellFor(t, rubro));
    shells.forEach((s) => { if (s.shown && !list.includes(s)) hideShell(s); });
    const mid = (list.length - 1) / 2;
    const front = list[Math.floor(mid)];
    list.forEach((s, i) => {
      const off = i - mid;
      s.card.style.zIndex = String(10 - Math.abs(off) * 2);
      if (!s.shown) gsap.set(s.card, { x: 0, y: 46, rotation: 0, scale: 0.9 });
      s.shown = true;
      gsap.to(s.card, { x: off * 92, y: Math.abs(off) * 16, rotation: off * 8, autoAlpha: 1, scale: 1, duration: 0.8, ease: 'expo.out', delay: i * 0.05, overwrite: true });
      if (s === front) s.preview.activate(); else s.preview.peek();
    });
    // The sites load once the pointer settles on a rubro, not while it sweeps across the list. Front card first.
    clearTimeout(dwell);
    dwell = setTimeout(() => {
      if (current !== rubro.clave) return;
      [front, ...list.filter((s) => s !== front)].forEach((s) => s.preview.load(true));
      evict();
    }, 140);
    if (first) {
      place(e, true);
      gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'expo.out' });
    }
  };
  const hide = () => {
    if (current === null) return;
    current = null;
    clearTimeout(dwell);
    shells.forEach((s) => { if (s.shown) hideShell(s); });
    gsap.to(el, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: 'power2.out' });
  };
  window.addEventListener('scroll', hide, { passive: true });
  return {
    attach(scope) {
      let fetched = false;
      scope.addEventListener('mouseenter', () => {
        if (fetched) return;
        fetched = true;
        const rows = Array.from(scope.querySelectorAll('.rb-row'));
        prefetch(rows.flatMap((r) => (byKey(r.dataset.rubro)?.templates || []).slice(0, 3)));
      });
      scope.addEventListener('mousemove', (e) => {
        const row = e.target.closest('.rb-row');
        if (!row || !row.dataset.rubro) return hide();
        show(byKey(row.dataset.rubro), e);
        place(e);
      });
      scope.addEventListener('mouseleave', hide);
    },
  };
}

function countUp(el, n) {
  if (!el) return;
  const M = window.Motion;
  el.textContent = pad(n);
  if (Mana.reducedMotion || !M || !M.animate || !M.inView) return;
  el.textContent = '00';
  M.inView(el, () => {
    M.animate(0, n, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { el.textContent = pad(Math.round(v)); } });
  });
}

// Home: the rubros we work in are written in the page (they come from the brain, with their references). Radar only
// adds, to each one that has templates, a link to its designs. If Radar doesn't answer, the list stays as it is.
async function initHome(section) {
  countUp(section.querySelector('[data-rubros-count]'), section.querySelectorAll('.rbx-item').length);
  let catalog;
  try {
    catalog = await loadCatalog();
  } catch (e) {
    return;
  }
  section.querySelectorAll('[data-rubro-keys]').forEach((item) => {
    const link = item.querySelector('[data-rubro-designs]');
    if (!link) return;
    const rubro = item.dataset.rubroKeys.split(/\s+/).map((k) => catalog.rubro(k)).find(Boolean);
    if (!rubro || !rubro.templates.length) return;
    link.href = rubroUrl(rubro.clave);
    link.textContent = L(`Ver ${plural(rubro.templates.length, 'diseño', 'diseños')} del rubro →`, `See ${plural(rubro.templates.length, 'design', 'designs')} for this industry →`);
    link.hidden = false;
  });
  Mana.refresh();
}

// The webs we built, by rubro: read from proyectos/proyectos.json (the same file the /proyectos/ pages are built from),
// so a new project shows up here as soon as it's published. Each rubro links to /proyectos/ filtered by it.
const claveRubro = (r) => String(r || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function loadProjects() {
  const r = await fetch('/proyectos/proyectos.json', { headers: { accept: 'application/json' } });
  if (!r.ok) throw new Error(`proyectos.json: ${r.status}`);
  const data = await r.json();
  const en = window.ManaI18n && window.ManaI18n.en;
  const map = new Map();
  (data.proyectos || []).filter((p) => p.visible !== false && p.rubro).forEach((p) => {
    const k = claveRubro(p.rubro);
    const g = map.get(k) || { clave: k, nombre: (en && p.en && p.en.rubro) || p.rubro, proyectos: [] };
    g.proyectos.push(p);
    map.set(k, g);
  });
  return [...map.values()].sort((a, b) => b.proyectos.length - a.proyectos.length || a.nombre.localeCompare(b.nombre));
}

function projectRowHtml(g, i) {
  const href = `${L('', '/en')}/proyectos/?rubro=${encodeURIComponent(g.clave)}`;
  const shots = g.proyectos.filter((p) => p.capturas && p.capturas.home);
  const rest = g.proyectos.length - 4;
  const names = g.proyectos.slice(0, 4).map((p) => p.nombre).join(' · ') + (rest > 0 ? L(` y ${rest} más`, ` and ${rest} more`) : '');
  const thumbs = shots.slice(0, 3).map((p) => `<img src="${escapeHtml(p.capturas.home)}" alt="" loading="lazy" decoding="async">`).join('');
  return `<li class="rb-item">
    <a class="rb-row rb-row--pj" href="${href}" data-m="card" data-cursor="${L('Ver webs', 'View')}">
      <span class="rb-num mono">${pad(i + 1)}</span>
      <span class="rb-main">
        <span class="rb-name d" data-m="title">${escapeHtml(g.nombre)}</span>
        <span class="rb-who mono">${escapeHtml(names)}</span>
      </span>
      <span class="rb-shots" aria-hidden="true">${thumbs}</span>
      <span class="rb-count mono">${plural(g.proyectos.length, L('web', 'website'), L('webs', 'websites'))}</span>
      <span class="arrow rb-arrow" data-m="arrow" aria-hidden="true">${ARROW}</span>
    </a>
  </li>`;
}

async function initIndex(section) {
  const groups = section.querySelector('[data-rubros-groups]');
  const [pj, cat] = await Promise.allSettled([loadProjects(), loadCatalog()]);
  const projects = pj.status === 'fulfilled' ? pj.value : [];
  const catalog = cat.status === 'fulfilled' ? cat.value : null;
  if (!projects.length && !catalog) {
    groups.innerHTML = errorHtml(L('No pudimos cargar los rubros. Revisá la conexión y probá de nuevo.', 'We couldn’t load the industries. Check your connection and try again.'));
    groups.querySelector('[data-retry]').addEventListener('click', () => initIndex(section));
    return;
  }
  const webs = projects.reduce((n, g) => n + g.proyectos.length, 0);
  const keys = new Set(projects.map((g) => g.nombre.toLowerCase()));
  if (catalog) catalog.rubros.forEach((r) => keys.add(r.nombre.toLowerCase()));
  countUp(section.querySelector('[data-rubros-count]'), keys.size);
  const total = section.querySelector('[data-rubros-total]');
  if (total) {
    total.textContent = [
      plural(keys.size, L('rubro', 'industry'), L('rubros', 'industries')),
      webs ? plural(webs, L('web hecha', 'website built'), L('webs hechas', 'websites built')) : '',
      catalog ? plural(catalog.total, L('diseño', 'design'), L('diseños', 'designs')) : '',
    ].filter(Boolean).join(' · ');
  }
  let html = '';
  if (projects.length) {
    html += `<div class="rb-group rb-group--pj">
      <div class="rb-group-head mono"><span>${L('Webs que hicimos, por rubro', 'Websites we built, by industry')}</span><span>${plural(projects.length, L('rubro', 'industry'), L('rubros', 'industries'))}</span></div>
      <ol class="rb-list">${projects.map(projectRowHtml).join('')}</ol>
    </div>`;
  }
  if (catalog) {
    let i = 0;
    html += catalog.categorias.map((c) => {
      const rubros = catalog.rubros.filter((r) => r.categoria === c.clave);
      const rows = rubros.map((r) => rowHtml(r, i++)).join('');
      return `<div class="rb-group">
      <div class="rb-group-head mono"><span>${L('Diseños', 'Designs')} · ${escapeHtml(c.nombre)}</span><span>${plural(rubros.length, L('rubro', 'industry'), L('rubros', 'industries'))}</span></div>
      <ol class="rb-list">${rows}</ol>
    </div>`;
    }).join('');
  }
  groups.innerHTML = html || `<p class="rb-empty">${L('Todavía no hay diseños publicados.', 'No designs published yet.')}</p>`;
  groups.querySelectorAll('.rb-list').forEach(revealRows);
  if (catalog) floater((k) => catalog.rubro(k)).attach(groups);
  Mana.refresh();
}

const home = document.querySelector('[data-rubros="home"]');
if (home) initHome(home);
const index = document.querySelector('[data-rubros="index"]');
if (index) initIndex(index);
