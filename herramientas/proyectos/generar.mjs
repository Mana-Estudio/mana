// Arma las páginas de proyectos a partir de proyectos/proyectos.json:
//   - /proyectos/            la grilla (proyectos/index.html)
//   - /proyectos/<slug>/     la ficha de cada proyecto visible
//   - la home: las tarjetas del carrusel en arco (entre <!-- proyectos:arco --> y <!-- /proyectos:arco -->) y los
//     números con data-proyectos-total
//
//   node herramientas/proyectos/generar.mjs
//
// No necesita instalar nada. Correrlo cada vez que se toca proyectos.json (la skill /proyectos lo hace sola).
// Las páginas que genera llevan <meta name="generator" content="mana-proyectos">: si un proyecto se borra o se
// oculta, su carpeta se borra también. Las demás carpetas de /proyectos/ no se tocan.

import { readFile, writeFile, mkdir, readdir, rm, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const DIR = path.join(RAIZ, 'proyectos');
const MARCA = '<meta name="generator" content="mana-proyectos">';

const datos = JSON.parse(await readFile(path.join(DIR, 'proyectos.json'), 'utf8'));
const SITIO = (datos.sitio || '').replace(/\/+$/, '');
const todos = datos.proyectos.filter((p) => p.visible !== false);
const total = todos.length;

// ---------- Utilidades ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dos = (n) => String(n).padStart(2, '0');
// "Energía solar" → "energia-solar": el valor del filtro y de ?rubro= en la dirección.
const claveRubro = (r) => String(r || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return u || ''; } };
const fechaLarga = (iso) => new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));
const absoluta = (src) => (src && src.startsWith('/') && SITIO ? SITIO + src : src);
const ESTADOS = {
  cliente: { etiqueta: 'Cliente', plural: 'Clientes' },
  propuesta: { etiqueta: 'Propuesta', plural: 'Propuestas' },
  plantilla: { etiqueta: 'Plantilla', plural: 'Plantillas' },
  desarrollo: { etiqueta: 'En desarrollo', plural: 'En desarrollo' },
};
const estadoDe = (p) => (ESTADOS[p.estado] ? p.estado : 'cliente');
const meta = (p) => [p.tipo, p.rubro].filter(Boolean).join(' · ');
const fichaUrl = (p) => `/proyectos/${p.slug}/`;
const movilSrc = (m) => (typeof m === 'string' ? m : m && m.src);
// Una pantalla (de computadora o de celular): la captura, o el video de la web si hay (proyectos.js lo carga al verse).
const pantalla = (img, video, poster) => (video
  ? `<video class="pj-vid" aria-hidden="true" muted loop playsinline preload="none" poster="${esc(poster || img)}" data-src="${esc(video)}"></video>`
  : `<img src="${esc(img)}" alt="" loading="lazy" decoding="async" draggable="false">`);

// La semana del destacado: el más nuevo con "destacado", si se sumó en los últimos 7 días de "actualizado".
const ref = new Date(`${datos.actualizado}T12:00:00Z`).getTime();
const deLaSemana = todos.filter((p) => p.destacado && p.fecha && ref - new Date(`${p.fecha}T12:00:00Z`).getTime() <= 7 * 86400000)
  .sort((a, b) => b.fecha.localeCompare(a.fecha))[0];

const mockups = new Map();
async function mockup(nombre) {
  if (!mockups.has(nombre)) mockups.set(nombre, (await readFile(path.join(AQUI, 'mockups', `${nombre}.html`), 'utf8')).trim());
  return mockups.get(nombre);
}

const FLECHA_DIAG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
const FLECHA = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

// CSS y JS con ?v=<huella del archivo>: el dominio guarda los assets 4 horas en el navegador, y sin esto una página
// nueva puede correr con el script viejo (el filtro quedaba vacío). Cambia el archivo, cambia la dirección.
const VERSIONES = new Map();
for (const a of ['css/styles.css', 'js/gsap.min.js', 'js/ScrollTrigger.min.js', 'js/motion.min.js', 'js/main.js', 'js/legal.js', 'js/hablemos.js', 'js/micro.js', 'js/proyectos.js']) {
  VERSIONES.set(a, createHash('sha1').update(await readFile(path.join(RAIZ, 'assets', a))).digest('hex').slice(0, 10));
}
const asset = (a) => `/assets/${a}?v=${VERSIONES.get(a)}`;

// ---------- Página: cabecera y pie (los mismos de /rubros/) ----------
function cabeza({ titulo, descripcion, imagen, ruta }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${MARCA}
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="theme-color" content="#FAFBFC">
${SITIO ? `<link rel="canonical" href="${esc(SITIO + ruta)}">\n` : ''}<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_AR">
${imagen ? `<meta property="og:image" content="${esc(absoluta(imagen))}">\n` : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/styles.css')}">
<script src="${asset('js/gsap.min.js')}" defer></script>
<script src="${asset('js/ScrollTrigger.min.js')}" defer></script>
<script src="${asset('js/motion.min.js')}" defer></script>
<script src="${asset('js/main.js')}" defer></script>
<script src="${asset('js/legal.js')}" defer></script>
<script src="${asset('js/hablemos.js')}" defer></script>
<script src="${asset('js/micro.js')}" defer></script>
<script src="${asset('js/proyectos.js')}" defer></script>
</head>
<body>
<div id="top" class="mana" data-mana-root="" style="--mana: #56B3F2; position: relative; background: #FAFBFC; color: #0D1117; font-family: 'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; overflow-x: clip">

<header style="position: sticky; top: 0; z-index: 40; background: rgba(250, 251, 252, 0.84); backdrop-filter: saturate(1.6) blur(16px); -webkit-backdrop-filter: saturate(1.6) blur(16px)">
<div class="wrap" style="display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 76px">
<a href="/" aria-label="Maná, ir al inicio" data-g="nav" class="d" style="display: inline-block; font-size: 30px; font-weight: 600; letter-spacing: -0.055em; line-height: 1">man<span class="acc-a">a<span class="acc" data-g="acc" aria-hidden="true"></span></span></a>
<nav aria-label="Principal" class="nav-links" data-g="nav" style="font-size: 15px; font-weight: 500">
<a class="ulink" href="/proyectos/" aria-current="page">Proyectos</a>
<a class="ulink" href="/rubros/">Rubros</a>
<a class="ulink" href="/#servicios">Servicios</a>
<a class="ulink" href="/#estudio">Estudio</a>
</nav>
<a href="/#contacto" class="btn" data-g="nav" style="display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 7px 0 20px; border-radius: 999px; background: var(--mana); color: #0D1117; font-size: 15px; font-weight: 500">Hablemos<span class="bi" style="width: 32px; height: 32px; border-radius: 50%; background: #0D1117; color: #FFFFFF; display: grid; place-items: center"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
</div>
<div class="progress" data-m="progress" style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--mana)"></div>
</header>

<main>
`;
}

const PIE = `
</main>

<footer style="padding-top: clamp(40px, 5vw, 80px)">
<div class="wrap">
<div data-g="foot" aria-hidden="true" class="d" style="display: flex; justify-content: center; font-size: clamp(120px, 36vw, 560px); font-weight: 600; line-height: 0.78; letter-spacing: -0.05em; color: #0D1117">
<span class="mask"><span data-g="fl" style="display: inline-block">m</span></span>
<span class="mask"><span data-g="fl" style="display: inline-block">a</span></span>
<span class="mask"><span data-g="fl" style="display: inline-block">n</span></span>
<span class="mask"><span data-g="fl" class="acc-a">a<span class="acc" data-g="facc"></span></span></span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; margin-top: clamp(20px, 2.4vw, 36px); padding: 28px 0 24px; border-top: 1px solid #E3E7EC; font-size: 14px; color: #5A6472">
<span>© 2026 Maná — Estudio de desarrollo web</span>
<span>Santiago &amp; Damián</span>
<a href="#top" class="ulink" style="display: inline-flex; align-items: center; gap: 8px; color: #0D1117">Volver arriba<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
</div>
<div class="legal-foot">
<nav class="legal-links" aria-label="Información legal">
<a class="ulink" href="/legal/aviso-legal/">Aviso legal</a>
<a class="ulink" href="/legal/privacidad/">Privacidad</a>
<a class="ulink" href="/legal/cookies/">Cookies</a>
<button type="button" class="ulink" data-consent-open>Preferencias de cookies</button>
</nav>
<span class="legal-btns">
<a class="legal-pill" href="/legal/arrepentimiento/">Botón de arrepentimiento</a>
<a class="legal-pill" href="/legal/arrepentimiento/?tipo=baja">Botón de baja</a>
</span>
</div>
<p class="legal-aaip">LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales. <a href="https://www.argentina.gob.ar/aaip/datospersonales" target="_blank" rel="noopener">argentina.gob.ar/aaip</a></p>
</div>
</footer>

<div class="cursor" data-m="cursor" aria-hidden="true"><div class="blob" data-m="blob"><span class="mono cursor-label" data-m="cursor-label" style="font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #0D1117">Ver</span></div></div>

</div>
</body>
</html>
`;

const palabras = (texto) => texto.split(/\s+/).filter(Boolean)
  .map((w) => `<span class="mask"><span data-g="word" style="display: inline-block">${esc(w)}</span></span>`).join(' ');

const cierre = (titulo) => `
<section class="wrap pj-cta" aria-label="Contacto">
<div class="pj-cta-box" data-m="reveal">
<p class="d pj-cta-t">${esc(titulo)}</p>
<a href="/#contacto" class="btn" data-m="magnet" data-hablemos="cero" style="display: inline-flex; align-items: center; gap: 14px; height: 58px; padding: 0 8px 0 28px; border-radius: 999px; background: #0D1117; color: #FFFFFF; font-size: 16px; font-weight: 500">Contanos tu proyecto<span class="bi" style="width: 42px; height: 42px; border-radius: 50%; background: var(--mana); color: #0D1117; display: grid; place-items: center">${FLECHA}</span></a>
</div>
</section>
`;

// ---------- Tarjeta (grilla de /proyectos/) ----------
async function tarjeta(p, i, ancha) {
  const c = p.capturas || {};
  const est = estadoDe(p);
  const marcas = [];
  if (p === deLaSemana) marcas.push('<span class="pj-badge pj-badge--new"><i></i>Destacado de la semana</span>');
  if (est !== 'cliente') marcas.push(`<span class="pj-badge"><i></i>${ESTADOS[est].etiqueta}</span>`);

  let media;
  const portada = p.portada || {};
  if (portada.mockup) {
    media = `<span class="pj-mock">${await mockup(portada.mockup)}</span>`;
  } else {
    const ventana = c.home
      ? `<span class="pj-win"><span class="pj-bar" aria-hidden="true"><i></i><i></i><i></i></span>${pantalla(c.home, ancha && portada.video, portada.poster)}</span>`
      : '';
    const telefono = ancha && c.movil && c.movil.length
      ? `<span class="pj-phone">${pantalla(movilSrc(c.movil[0]), portada.videoMovil)}</span>`
      : '';
    media = `${ventana}${telefono}`;
  }

  return `<li class="pj-item${ancha ? ' pj-wide' : ''}" data-estado="${est}" data-rubro="${claveRubro(p.rubro)}">
<a class="card pj-card" href="${fichaUrl(p)}" data-m="card" data-cursor="Ver ficha" draggable="false" aria-label="${esc(p.nombre)}, ${esc(meta(p))}. Ver la ficha">
<span class="pj-shot" style="--pj-c: ${esc(p.color || '#EDF0F4')}"><span class="pj-media" data-m="media">${media}</span>${marcas.length ? `<span class="pj-badges">${marcas.join('')}</span>` : ''}</span>
<span class="pj-info"><span class="pj-t"><span class="pj-num mono">${dos(i + 1)}</span><span class="d pj-name" data-m="title">${esc(p.nombre)}</span><span class="pj-meta mono">${esc(meta(p))}</span></span><span class="arrow pj-go" data-m="arrow">${FLECHA_DIAG}</span></span>
</a>
</li>`;
}

async function paginaIndice() {
  // Filtro por rubro: primero los rubros con más webs. Sale solo si hay más de un rubro.
  const rubros = new Map();
  for (const p of todos) {
    if (!p.rubro) continue;
    const k = claveRubro(p.rubro);
    const r = rubros.get(k) || { nombre: p.rubro, n: 0 };
    r.n += 1;
    rubros.set(k, r);
  }
  const orden = [...rubros].sort((a, b) => b[1].n - a[1].n || a[1].nombre.localeCompare(b[1].nombre, 'es'));
  const chips = [`<button type="button" class="chip" data-pj-filtro="" aria-pressed="true">Todos<span>${dos(total)}</span></button>`]
    .concat(orden.map(([k, r]) => `<button type="button" class="chip" data-pj-filtro="${k}" aria-pressed="false">${esc(r.nombre)}<span>${dos(r.n)}</span></button>`));
  const items = [];
  for (const [i, p] of todos.entries()) items.push(await tarjeta(p, i, !!p.destacado));

  const descripcion = 'Las webs que hicimos en Maná, cada una con su ficha: cómo estaba, qué le faltaba y qué resolvimos.';
  return `${cabeza({ titulo: 'Proyectos — Maná', descripcion, imagen: (todos[0] && todos[0].capturas && todos[0].capturas.home) || '', ruta: '/proyectos/' })}
<section class="wrap rh pj-head">
<div class="rh-top mono" data-g="fade">
<p class="crumbs"><a href="/">Maná</a><span aria-hidden="true">/</span><span>Proyectos</span></p>
<span>Actualizado el ${fechaLarga(datos.actualizado)}</span>
</div>
<h1 class="d rh-title">
<span class="rh-line">${palabras('Lo que')}</span>
<span class="rh-line">${palabras('hicimos.')}<sup class="mono" style="font-size: 0.14em; letter-spacing: 0; font-weight: 400; vertical-align: top; margin-left: 0.2em; position: relative; top: 0.5em">${dos(total)}</sup></span>
</h1>
<div class="rh-foot">
<p class="rh-lead" data-g="fade">Webs que hicimos para nuestros clientes. Cada una tiene su ficha: cómo estaba, qué le faltaba y qué resolvimos.</p>
${chips.length > 2 ? `<div class="chips" data-pj-filtros data-g="fade" role="group" aria-label="Filtrar proyectos por rubro" hidden>
${chips.join('\n')}
</div>` : ''}
</div>
</section>

<section class="wrap pj-sec" aria-label="Todos los proyectos">
<ul class="pj-grid" data-pj-grid>
${items.join('\n')}
</ul>
<p class="pj-empty" data-pj-vacio hidden>No hay proyectos con ese filtro.</p>
</section>
${cierre('¿Tenés un proyecto en mente? Hablemos.')}${PIE}`;
}

// ---------- Ficha ----------
function bloque(titulo, cuerpo) {
  return cuerpo ? `<section class="pf-block" data-m="reveal"><h2 class="d pf-h">${esc(titulo)}</h2>${cuerpo}</section>` : '';
}
const lista = (items, clase) => (items && items.length ? `<ul class="pf-list ${clase}">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '');
const parrafos = (t) => (t ? [].concat(t).map((x) => `<p>${esc(x)}</p>`).join('') : '');

function ventana(src, url, alt, clase = '') {
  return `<div class="pf-win ${clase}"><div class="pf-bar" aria-hidden="true"><i></i><i></i><i></i>${url ? `<span class="mono">${esc(host(url))}</span>` : ''}</div><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
}

async function paginaFicha(p, i) {
  const c = p.capturas || {};
  const est = estadoDe(p);
  const sig = todos[(i + 1) % total];
  const antes = p.antes || null;
  const portada = p.portada || {};

  const hechos = [
    ['Rubro', p.rubro],
    ['Qué es', p.tipo],
    ['Dónde', p.lugar],
    ['Estado', ESTADOS[est].etiqueta],
    ['Hecha con', (p.stack || []).join(', ')],
  ].filter(([, v]) => v).map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${esc(v)}</dd></div>`).join('');

  const botones = [];
  if (p.url) botones.push(`<a href="${esc(p.url)}" target="_blank" rel="noopener" class="btn pf-visit" data-m="magnet">Ver la web<span class="bi">${FLECHA_DIAG}</span></a>`);
  botones.push(`<a href="/#contacto" class="ulink pf-want" data-hablemos="${antes ? 'rediseno' : 'cero'}">Quiero una web así</a>`);

  // Portada: la home en computadora y en el celular, o el dibujo si todavía no hay web.
  let hero;
  if (portada.mockup && !c.home) {
    hero = `<div class="pf-stage pf-stage--mock">${await mockup(portada.mockup)}</div>`;
  } else {
    const tel = c.movil && c.movil.length ? `<div class="pf-phone">${pantalla(movilSrc(c.movil[0]), portada.videoMovil)}</div>` : '';
    const win = c.home ? `<div class="pf-win pf-win--hero"><div class="pf-bar" aria-hidden="true"><i></i><i></i><i></i>${p.url ? `<span class="mono">${esc(host(p.url))}</span>` : ''}</div>${pantalla(c.home, portada.video, portada.poster)}</div>` : '';
    hero = `<div class="pf-stage" role="img" aria-label="La página de inicio de ${esc(p.nombre)}, en computadora y en el celular">${win}${tel}</div>`;
  }

  const cuerpo = [
    bloque('El cliente', parrafos(p.cliente)),
    bloque('Cómo estaba', antes ? `${parrafos(antes.texto)}${antes.url ? `<p class="pf-small"><a class="ulink" href="${esc(antes.url)}" target="_blank" rel="noopener">${esc(host(antes.url))}</a>${antes.home ? ' · abajo, la comparación' : ''}</p>` : ''}` : ''),
    bloque('Qué le faltaba', lista(p.problemas, 'pf-list--no')),
    bloque('Qué resolvimos', lista(p.soluciones, 'pf-list--ok')),
    bloque('Qué tiene la web', p.funcionalidades && p.funcionalidades.length ? `<ul class="rbx-tags mono pf-tags" style="--rb-c: var(--mana)">${p.funcionalidades.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''),
  ].filter(Boolean).join('\n');

  const recorrido = c.completa
    ? `<div class="pf-tour">
<div class="pf-tour-frame" data-pf-frame>
<div class="pf-bar" aria-hidden="true"><i></i><i></i><i></i>${p.url ? `<span class="mono">${esc(host(p.url))}</span>` : ''}</div>
<div class="pf-tour-view" data-pf-view tabindex="0" role="img" aria-label="La página de inicio completa de ${esc(p.nombre)}"><img src="${esc(c.completa)}" alt="" loading="lazy" decoding="async" data-pf-img></div>
</div>
<p class="pf-cap mono"><span>La página entera, de arriba abajo</span><a class="ulink" href="${esc(c.completa)}" target="_blank" rel="noopener">Abrir la captura</a></p>
</div>`
    : '';

  const comparacion = antes && antes.home && c.home
    ? `<section class="wrap pf-ba" aria-labelledby="pf-ba-t">
<div class="pf-ba-head" data-m="reveal"><h2 class="d pf-h" id="pf-ba-t">Antes y después</h2><p>La misma página de inicio, en la web que tenía y en la nuestra.</p></div>
<div class="pf-ba-grid" data-m="stagger">
<figure>${ventana(antes.home, antes.url, `La web anterior de ${p.nombre}`)}<figcaption class="mono"><span>Antes</span>${antes.completa ? `<a class="ulink" href="${esc(antes.completa)}" target="_blank" rel="noopener">Página entera</a>` : ''}</figcaption></figure>
<figure>${ventana(c.home, p.url, `La web nueva de ${p.nombre}`)}<figcaption class="mono"><span>Después</span>${c.completa ? `<a class="ulink" href="${esc(c.completa)}" target="_blank" rel="noopener">Página entera</a>` : ''}</figcaption></figure>
</div>
</section>`
    : '';

  const descripcion = p.resumen || `${p.nombre}: ${meta(p)}. Un proyecto de Maná.`;
  return `${cabeza({ titulo: `${p.nombre} — Proyectos de Maná`, descripcion, imagen: c.home || '', ruta: fichaUrl(p) })}
<article class="pf" style="--pj-c: ${esc(p.color || '#EDF0F4')}">
<header class="wrap pf-head">
<div class="rh-top mono" data-g="fade">
<p class="crumbs"><a href="/">Maná</a><span aria-hidden="true">/</span><a href="/proyectos/">Proyectos</a><span aria-hidden="true">/</span><span>${esc(p.nombre)}</span></p>
<span>${dos(i + 1)} de ${dos(total)}</span>
</div>
<h1 class="d pf-title${p.nombre.length > 16 ? ' is-long' : ''}">${palabras(p.nombre)}</h1>
<div class="pf-intro">
<div class="pf-lead-col">
${p.resumen ? `<p class="pf-lead" data-g="fade">${esc(p.resumen)}</p>` : ''}
<div class="pf-ctas" data-g="fade">${botones.join('')}</div>
</div>
<dl class="pf-facts" data-g="fade">${hechos}</dl>
</div>
</header>

<div class="wrap"><figure class="pf-hero" data-g="fade">${hero}</figure></div>

${cuerpo || recorrido ? `<section class="wrap pf-story${recorrido ? '' : ' pf-story--solo'}" data-pf-story aria-label="El proyecto">
<div class="pf-text">
${cuerpo || bloque('El proyecto', parrafos(p.resumen))}
</div>
${recorrido}
</section>` : ''}
${comparacion}
<nav class="wrap pf-next" aria-label="Siguiente proyecto">
<a class="card pf-next-link" href="${fichaUrl(sig)}" data-m="card" data-cursor="Ver ficha" style="--pj-c: ${esc(sig.color || '#EDF0F4')}">
<span class="pf-next-l mono">Siguiente proyecto</span>
<span class="d pf-next-name" data-m="title">${esc(sig.nombre)}</span>
<span class="pf-next-meta mono">${esc(meta(sig))}</span>
<span class="arrow pf-next-go" data-m="arrow">${FLECHA_DIAG}</span>
</a>
<a class="ulink pf-all" href="/proyectos/">Ver los ${total} proyectos</a>
</nav>
</article>
${cierre(antes ? '¿Tu web también necesita un cambio? Hablemos.' : '¿Querés una web así para tu negocio? Hablemos.')}${PIE}`;
}

// ---------- Home: el carrusel en arco ----------
// Toma los proyectos con "home": true, en su orden, y va sumando sus capturas de celular por rondas
// (la primera de cada uno, después la segunda...) hasta tener al menos 7 tarjetas, para que el giro no se note.
async function arco() {
  const elegidos = todos.filter((p) => p.home);
  const tarjetas = [];
  const fuentes = elegidos.map((p) => {
    const c = p.capturas || {};
    if (p.portada && p.portada.mockupMovil) return [{ mockup: p.portada.mockupMovil }];
    return (c.movil || []).map((m) => (typeof m === 'string' ? { src: m } : m));
  });
  const max = Math.max(0, ...fuentes.map((f) => f.length));
  for (let ronda = 0; ronda < max && tarjetas.length < 7; ronda += 1) {
    elegidos.forEach((p, k) => { if (fuentes[k][ronda]) tarjetas.push([p, fuentes[k][ronda]]); });
  }
  for (let k = 0; tarjetas.length && tarjetas.length < 7; k += 1) tarjetas.push(tarjetas[k]);

  const out = [];
  for (const [p, f] of tarjetas) {
    const texto = f.texto || p.rubro || p.tipo || '';
    const media = f.mockup ? await mockup(f.mockup) : `<img src="${esc(f.src)}" alt="" width="468" height="1013" loading="lazy" decoding="async" draggable="false">`;
    out.push(`<a class="arc-card card" href="${fichaUrl(p)}" data-m="card" data-cursor="Ver ficha" draggable="false" aria-label="${esc(p.nombre)}, ${esc(texto)}. Ver la ficha del proyecto"><span class="arc-media" data-m="media">${media}</span><span class="arc-cap"><span class="d arc-name">${esc(p.nombre)}</span><span class="mono arc-meta">${esc(texto)}</span></span></a>`);
  }
  return out.join('\n');
}

// ---------- Escribir ----------
async function existe(f) { try { await access(f); return true; } catch { return false; } }

await writeFile(path.join(DIR, 'index.html'), await paginaIndice());
const slugs = new Set();
for (const [i, p] of todos.entries()) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`Slug inválido: "${p.slug}" (minúsculas, números y guiones)`);
  if (slugs.has(p.slug)) throw new Error(`Slug repetido: ${p.slug}`);
  slugs.add(p.slug);
  for (const src of [p.capturas?.home, p.capturas?.completa, ...(p.capturas?.movil || []).map(movilSrc), p.antes?.home, p.antes?.completa]) {
    if (src && src.startsWith('/') && !(await existe(path.join(RAIZ, src)))) console.warn(`Aviso: ${p.slug} usa ${src}, que no existe.`);
  }
  await mkdir(path.join(DIR, p.slug), { recursive: true });
  await writeFile(path.join(DIR, p.slug, 'index.html'), await paginaFicha(p, i));
}

// Fichas viejas (de proyectos borrados u ocultos) que generó este script.
for (const ent of await readdir(DIR, { withFileTypes: true })) {
  if (!ent.isDirectory() || slugs.has(ent.name)) continue;
  const f = path.join(DIR, ent.name, 'index.html');
  if ((await existe(f)) && (await readFile(f, 'utf8')).includes(MARCA)) {
    await rm(path.join(DIR, ent.name), { recursive: true });
    console.log(`Borrada la ficha vieja: /proyectos/${ent.name}/`);
  }
}

// Home
const homeF = path.join(RAIZ, 'index.html');
let home = await readFile(homeF, 'utf8');
const ini = '<!-- proyectos:arco -->';
const fin = '<!-- /proyectos:arco -->';
if (home.includes(ini) && home.includes(fin)) {
  const eol = home.includes('\r\n') ? '\r\n' : '\n';
  home = home.slice(0, home.indexOf(ini) + ini.length) + eol + (await arco()).split('\n').join(eol) + eol + home.slice(home.indexOf(fin));
} else {
  console.warn('Aviso: no encontré las marcas del arco en index.html; la home no se tocó.');
}
home = home.replace(/(data-proyectos-total[^>]*>)\d+/g, (_, a) => a + total);
await writeFile(homeF, home);

console.log(`Listo: /proyectos/ con ${total} proyectos${deLaSemana ? ` (destacado de la semana: ${deLaSemana.nombre})` : ''}, ${slugs.size} fichas y el arco de la home.`);
