// Arma las páginas de proyectos a partir de proyectos/proyectos.json:
//   - /proyectos/            la grilla (proyectos/index.html)
//   - /proyectos/<slug>/     la ficha de cada proyecto visible
//   - la home: los proyectos destacados (entre <!-- proyectos:destacados --> y <!-- /proyectos:destacados -->) y los
//     números con data-proyectos-total
//   - lo mismo en inglés: /en/proyectos/ y los destacados de en/index.html. Los textos salen del bloque "en" de cada proyecto
//     (resumen, cliente, antes, problemas, soluciones, funcionalidades, tipo, rubro, lugar y movil); lo que falte ahí
//     sale en español y se avisa al final.
//
//   node herramientas/proyectos/generar.mjs
//
// No necesita instalar nada. Correrlo cada vez que se toca proyectos.json (la skill /proyectos lo hace sola).
// Las páginas que genera llevan <meta name="generator" content="mana-proyectos">: si un proyecto se borra o se
// oculta, su carpeta se borra también. Las demás carpetas de /proyectos/ no se tocan.

import { readFile, writeFile, mkdir, readdir, rm, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { asset, nav, instagramCabecera, pieEnlaces, compartir, ld, migasLd, organizacion, ORG, FIRMA } from '../sitio/marco.mjs';
import { SITIO, SALUDO, wa } from '../sitio/datos.mjs';
import { leerNotas } from '../sitio/notas.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const DIR = path.join(RAIZ, 'proyectos');
const DIR_EN = path.join(RAIZ, 'en', 'proyectos');
const MARCA = '<meta name="generator" content="mana-proyectos">';

const datos = JSON.parse(await readFile(path.join(DIR, 'proyectos.json'), 'utf8'));
const todos = datos.proyectos.filter((p) => p.visible !== false);
const total = todos.length;
// La nota del blog de cada proyecto (solo en español).
const notaDe = new Map((await leerNotas()).filter((n) => n.proyecto).map((n) => [n.proyecto, n]));

// ---------- Idioma ----------
// Se generan dos veces: en español (EN = false) y en inglés. L('Hola', 'Hi') es el texto del idioma de la pasada.
let EN = false;
const L = (es, en) => (EN ? en : es);
const pre = () => (EN ? '/en' : '');
// Un link a una página del sitio en el idioma de la pasada (los legales y los assets quedan en su lugar).
const sitio = (ruta) => pre() + ruta;
const sinTraducir = new Map();
// Un texto del proyecto: en inglés, el de su bloque "en" si está.
function tx(p, campo) {
  if (!EN) return p[campo];
  const v = p.en && p.en[campo];
  if (v != null && v !== '') return v;
  if (p[campo] != null && p[campo] !== '' && !(Array.isArray(p[campo]) && !p[campo].length)) {
    sinTraducir.set(p.slug, [...(sinTraducir.get(p.slug) || []), campo]);
  }
  return p[campo];
}
// "antes" es un objeto (url, capturas y texto): en el bloque "en" va solo su texto.
function antesTexto(p) {
  const es = p.antes && p.antes.texto;
  if (!EN || !es) return es;
  if (p.en && p.en.antes) return p.en.antes;
  sinTraducir.set(p.slug, [...(sinTraducir.get(p.slug) || []), 'antes']);
  return es;
}

// ---------- Utilidades ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dos = (n) => String(n).padStart(2, '0');
// "Energía solar" → "energia-solar": el valor del filtro y de ?rubro= en la dirección.
const claveRubro = (r) => String(r || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return u || ''; } };
const fechaLarga = (iso) => new Intl.DateTimeFormat(EN ? 'en-US' : 'es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));
const ESTADOS_ES = {
  cliente: { etiqueta: 'Cliente', plural: 'Clientes' },
  propuesta: { etiqueta: 'Propuesta', plural: 'Propuestas' },
  plantilla: { etiqueta: 'Plantilla', plural: 'Plantillas' },
  desarrollo: { etiqueta: 'En desarrollo', plural: 'En desarrollo' },
};
const ESTADOS_EN = {
  cliente: { etiqueta: 'Client', plural: 'Clients' },
  propuesta: { etiqueta: 'Proposal', plural: 'Proposals' },
  plantilla: { etiqueta: 'Template', plural: 'Templates' },
  desarrollo: { etiqueta: 'In progress', plural: 'In progress' },
};
let ESTADOS = ESTADOS_ES;
const estadoDe = (p) => (ESTADOS[p.estado] ? p.estado : 'cliente');
const meta = (p) => [tx(p, 'tipo'), tx(p, 'rubro')].filter(Boolean).join(' · ');
const fichaUrl = (p) => sitio(`/proyectos/${p.slug}/`);
// El título y la descripción de la ficha para los buscadores: hasta 60 y entre 110 y 155 caracteres. El resumen se usa tal
// cual si entra; si es corto se completa, y si es largo se corta en el final de una frase o de una palabra.
function tituloFicha(p) {
  const opciones = [`${p.nombre}: ${meta(p)} | Maná`, `${p.nombre}: ${tx(p, 'tipo')} | Maná`, `${p.nombre} | Maná`];
  return opciones.find((t) => t.length <= 60) || opciones[2];
}
function paraBuscador(p) {
  let t = tx(p, 'resumen') || `${p.nombre}: ${meta(p)}.`;
  if (!/[.!?]$/.test(t)) t += '.';
  if (t.length < 110) {
    const antes = p.antes ? L('Mirá cómo estaba, qué le faltaba y qué resolvimos.', 'See how it was, what it was missing and what we solved.') : L('Mirá la web, las funciones que lleva y cómo la resolvimos.', 'See the website, its features and how we solved it.');
    const quien = `${[p.nombre, tx(p, 'lugar')].filter(Boolean).join(', ')}.`;
    const base = t.includes(p.nombre) ? t : `${quien} ${t}`;
    t = [`${base} ${antes}`, `${t} ${antes}`].find((x) => x.length <= 155) || t;
  }
  if (t.length > 155) {
    const frase = t.slice(0, 155).match(/^[\s\S]{80,}[.!?](?=\s)/);
    t = frase ? frase[0] : `${t.slice(0, 154).replace(/[\s,;:.]+\S*$/, '')}…`;
  }
  return t;
}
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

// ---------- Página: cabecera y pie (los mismos de /rubros/) ----------
// El botón ES/EN: el idioma de la página va marcado y el otro es el link a la misma página.
function selector(ruta) {
  return EN
    ? `<div class="lang-sw mono" data-g="nav" role="group" aria-label="Language"><a href="${esc(ruta)}" hreflang="es" lang="es" data-lang-to="es" aria-label="Español">ES</a><span aria-current="true" lang="en">EN</span></div>`
    : `<div class="lang-sw mono" data-g="nav" role="group" aria-label="Idioma"><span aria-current="true" lang="es">ES</span><a href="/en${esc(ruta)}" hreflang="en" lang="en" data-lang-to="en" aria-label="English">EN</a></div>`;
}

function cabeza({ titulo, descripcion, imagen, ruta, schema = [] }) {
  return `<!DOCTYPE html>
<html lang="${L('es', 'en')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${MARCA}
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="theme-color" content="#FAFBFC">
${compartir({ ruta, titulo, descripcion, en: EN, ingles: true, imagen: imagen || undefined })}
<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/styles.css')}">
<script src="${asset('js/i18n.js')}"></script>
<script src="${asset('js/gsap.min.js')}" defer></script>
<script src="${asset('js/ScrollTrigger.min.js')}" defer></script>
<script src="${asset('js/motion.min.js')}" defer></script>
<script src="${asset('js/main.js')}" defer></script>
<script src="${asset('js/legal.js')}" defer></script>
<script src="${asset('js/medir.js')}" defer></script>
<script src="${asset('js/contacto.js')}" defer></script>
<script src="${asset('js/hablemos.js')}" defer></script>
<script src="${asset('js/micro.js')}" defer></script>
<script src="${asset('js/proyectos.js')}" defer></script>
${schema.length ? `${ld(...schema)}\n` : ''}</head>
<body>
<div id="top" class="mana" data-mana-root="" style="--mana: #56B3F2; position: relative; background: #FAFBFC; color: #0D1117; font-family: 'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; overflow-x: clip">

<header style="position: sticky; top: 0; z-index: 40; background: rgba(250, 251, 252, 0.84); backdrop-filter: saturate(1.6) blur(16px); -webkit-backdrop-filter: saturate(1.6) blur(16px)">
<div class="wrap" style="display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 76px">
<a href="${sitio('/')}" aria-label="${L('Maná, ir al inicio', 'Maná, go to the home page')}" data-g="nav" class="d" style="display: inline-block; font-size: 30px; font-weight: 600; letter-spacing: -0.055em; line-height: 1">man<span class="acc-a">a<span class="acc" data-g="acc" aria-hidden="true"></span></span></a>
${nav({ en: EN, actual: 'proyectos' })}
<div class="hd-end">
${instagramCabecera(EN)}
${selector(ruta)}
<a href="${sitio('/#contacto')}" class="btn" data-g="nav" style="display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 7px 0 20px; border-radius: 999px; background: var(--mana); color: #0D1117; font-size: 15px; font-weight: 500">${L('Hablemos', 'Let’s talk')}<span class="bi" style="width: 32px; height: 32px; border-radius: 50%; background: #0D1117; color: #FFFFFF; display: grid; place-items: center"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a>
</div>
</div>
<div class="progress" data-m="progress" style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--mana)"></div>
</header>

<main>
`;
}

const pie = () => `
</main>

<footer style="padding-top: clamp(40px, 5vw, 80px)">
<div class="wrap">
${pieEnlaces({ en: EN })}
<div data-g="foot" aria-hidden="true" class="d" style="display: flex; justify-content: center; font-size: clamp(120px, 36vw, 560px); font-weight: 600; line-height: 0.78; letter-spacing: -0.05em; color: #0D1117">
<span class="mask"><span data-g="fl" style="display: inline-block">m</span></span>
<span class="mask"><span data-g="fl" style="display: inline-block">a</span></span>
<span class="mask"><span data-g="fl" style="display: inline-block">n</span></span>
<span class="mask"><span data-g="fl" class="acc-a">a<span class="acc" data-g="facc"></span></span></span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; margin-top: clamp(20px, 2.4vw, 36px); padding: 28px 0 24px; border-top: 1px solid #E3E7EC; font-size: 14px; color: #5A6472">
<span>© 2026 ${FIRMA[L('es', 'en')]}</span>
<span>Santiago &amp; Damián</span>
<a href="#top" class="ulink" style="display: inline-flex; align-items: center; gap: 8px; color: #0D1117">${L('Volver arriba', 'Back to top')}<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
</div>
<div class="legal-foot">
<nav class="legal-links" aria-label="${L('Información legal', 'Legal information')}">
<a class="ulink" href="/legal/aviso-legal/">${L('Aviso legal', 'Legal notice')}</a>
<a class="ulink" href="/legal/privacidad/">${L('Privacidad', 'Privacy')}</a>
<a class="ulink" href="/legal/cookies/">Cookies</a>
<button type="button" class="ulink" data-consent-open>${L('Preferencias de cookies', 'Cookie preferences')}</button>
</nav>
<span class="legal-btns">
<a class="legal-pill" href="/legal/arrepentimiento/">${L('Botón de arrepentimiento', 'Withdrawal button')}</a>
<a class="legal-pill" href="/legal/arrepentimiento/?tipo=baja">${L('Botón de baja', 'Cancellation button')}</a>
</span>
</div>
<p class="legal-aaip">LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales. <a href="https://www.argentina.gob.ar/aaip/datospersonales" target="_blank" rel="noopener">argentina.gob.ar/aaip</a></p>
</div>
</footer>

<div class="cursor" data-m="cursor" aria-hidden="true"><div class="blob" data-m="blob"><span class="mono cursor-label" data-m="cursor-label" style="font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #0D1117">${L('Ver', 'View')}</span></div></div>

</div>
</body>
</html>
`;

const palabras = (texto) => texto.split(/\s+/).filter(Boolean)
  .map((w) => `<span class="mask"><span data-g="word" style="display: inline-block">${esc(w)}</span></span>`).join(' ');

const cierre = (titulo, mensaje) => `
<section class="wrap pj-cta" aria-label="${L('Contacto', 'Contact')}">
<div class="pj-cta-box" data-m="reveal">
<p class="d pj-cta-t">${esc(titulo)}</p>
<div class="sv-acts"><a href="${sitio('/#contacto')}" class="btn sv-btn" data-m="magnet" data-hablemos="cero">${L('Pedir cotización', 'Get a quote')}<span class="bi">${FLECHA}</span></a><a href="${esc(wa(mensaje || SALUDO[L('es', 'en')]))}" class="ulink sv-wa" target="_blank" rel="noopener">${L('Escribinos por WhatsApp', 'Message us on WhatsApp')}</a></div>
${EN ? '' : '<p class="pj-cta-n">¿Además necesitás Google, reseñas, redes y alguien que conteste? <a href="/plan-mensual/">Mirá el plan mensual</a>, con la web incluida.</p>\n'}</div>
</section>
`;

// ---------- Tarjeta (grilla de /proyectos/) ----------
async function tarjeta(p, i, ancha) {
  const c = p.capturas || {};
  const est = estadoDe(p);
  const marcas = [];
  if (p === deLaSemana) marcas.push(`<span class="pj-badge pj-badge--new"><i></i>${L('Destacado de la semana', 'Featured this week')}</span>`);
  if (est !== 'cliente') marcas.push(`<span class="pj-badge"><i></i>${ESTADOS[est].etiqueta}</span>`);

  let media;
  const portada = p.portada || {};
  if (portada.mockup) {
    media = `<span class="pj-mock">${await mockup(portada.mockup)}</span>`;
  } else {
    // La primera pantalla entera, en 16:9 (sin marco ni recortes).
    media = c.home ? `<span class="pj-full">${pantalla(c.home, ancha && portada.video, portada.poster)}</span>` : '';
  }

  return `<li class="pj-item${ancha ? ' pj-wide' : ''}" data-estado="${est}" data-rubro="${claveRubro(p.rubro)}">
<a class="card pj-card" href="${fichaUrl(p)}" data-m="card" data-cursor="${L('Ver ficha', 'View project')}" draggable="false" aria-label="${esc(p.nombre)}, ${esc(meta(p))}. ${L('Ver la ficha', 'View the project')}">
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
    const r = rubros.get(k) || { nombre: tx(p, 'rubro'), n: 0 };
    r.n += 1;
    rubros.set(k, r);
  }
  const orden = [...rubros].sort((a, b) => b[1].n - a[1].n || a[1].nombre.localeCompare(b[1].nombre, L('es', 'en')));
  const chips = [`<button type="button" class="chip" data-pj-filtro="" aria-pressed="true">${L('Todos', 'All')}<span>${dos(total)}</span></button>`]
    .concat(orden.map(([k, r]) => `<button type="button" class="chip" data-pj-filtro="${k}" aria-pressed="false">${esc(r.nombre)}<span>${dos(r.n)}</span></button>`));
  const items = [];
  for (const [i, p] of todos.entries()) items.push(await tarjeta(p, i, !!p.destacado));

  const descripcion = L(`${total} webs de arquitectura, construcción, industria, salud y más rubros, cada una con su ficha: cómo estaba, qué le faltaba y qué resolvimos.`, `${total} websites for architecture, construction, manufacturing, healthcare and more, each with its own page: how it was and what we solved.`);
  return `${cabeza({ titulo: L('Proyectos de diseño web, antes y después | Maná', 'Web design projects, before and after | Maná'), descripcion, imagen: '', ruta: '/proyectos/', schema: [
    { '@type': 'CollectionPage', name: L('Proyectos de Maná', 'Maná projects'), url: SITIO + sitio('/proyectos/'), inLanguage: L('es-AR', 'en'), publisher: ORG, mainEntity: { '@type': 'ItemList', numberOfItems: total, itemListElement: todos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nombre, url: SITIO + fichaUrl(p) })) } },
    organizacion({ en: EN }), migasLd([['Maná', sitio('/')], [L('Proyectos', 'Projects'), sitio('/proyectos/')]]),
  ] })}
<section class="wrap rh pj-head">
<div class="rh-top mono" data-g="fade">
<p class="crumbs"><a href="${sitio('/')}">Maná</a><span aria-hidden="true">/</span><span>${L('Proyectos', 'Projects')}</span></p>
<span>${L('Actualizado el', 'Updated')} ${fechaLarga(datos.actualizado)}</span>
</div>
<h1 class="d rh-title">
<span class="rh-line">${palabras(L('Lo que', 'What we'))}</span>
<span class="rh-line">${palabras(L('hicimos.', 'built.'))}<sup class="mono" style="font-size: 0.14em; letter-spacing: 0; font-weight: 400; vertical-align: top; margin-left: 0.2em; position: relative; top: 0.5em">${dos(total)}</sup></span>
</h1>
<div class="rh-foot">
<p class="rh-lead" data-g="fade">${L('Webs que hicimos para nuestros clientes. Cada una tiene su ficha: cómo estaba, qué le faltaba y qué resolvimos.', 'Websites we built for our clients. Each one has its own page: how it was, what it was missing and what we solved.')}</p>
${chips.length > 2 ? `<div class="chips" data-pj-filtros data-g="fade" role="group" aria-label="${L('Filtrar proyectos por rubro', 'Filter projects by industry')}" hidden>
${chips.join('\n')}
</div>` : ''}
</div>
</section>

<section class="wrap pj-sec" aria-label="${L('Todos los proyectos', 'All projects')}">
<ul class="pj-grid" data-pj-grid>
${items.join('\n')}
</ul>
<p class="pj-empty" data-pj-vacio hidden>${L('No hay proyectos con ese filtro.', 'No projects match that filter.')}</p>
</section>
${cierre(L('¿Tenés un proyecto en mente? Hablemos.', 'Have a project in mind? Let’s talk.'))}${pie()}`;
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
  const nota = notaDe.get(p.slug);

  const hechos = [
    [L('Rubro', 'Industry'), tx(p, 'rubro')],
    [L('Qué es', 'What it is'), tx(p, 'tipo')],
    [L('Dónde', 'Where'), tx(p, 'lugar')],
    // Si la nota cuenta que es una propuesta, la ficha no dice «Cliente».
    [L('Estado', 'Status'), est === 'cliente' && nota && !nota.contratado ? '' : ESTADOS[est].etiqueta],
    [L('Hecha con', 'Built with'), (p.stack || []).join(', ')],
  ].filter(([, v]) => v).map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${esc(v)}</dd></div>`).join('');

  const botones = [];
  if (p.url) botones.push(`<a href="${esc(p.url)}" target="_blank" rel="noopener" class="btn pf-visit" data-m="magnet">${L('Ver la web', 'Visit the website')}<span class="bi">${FLECHA_DIAG}</span></a>`);
  botones.push(`<a href="${sitio('/#contacto')}" class="ulink pf-want" data-hablemos="${antes ? 'rediseno' : 'cero'}">${L('Quiero una web así', 'I want a website like this')}</a>`);

  // Portada: la home en computadora y en el celular, o el dibujo si todavía no hay web.
  let hero;
  if (portada.mockup && !c.home) {
    hero = `<div class="pf-stage pf-stage--mock">${await mockup(portada.mockup)}</div>`;
  } else {
    const tel = c.movil && c.movil.length ? `<div class="pf-phone">${pantalla(movilSrc(c.movil[0]), portada.videoMovil)}</div>` : '';
    const win = c.home ? `<div class="pf-win pf-win--hero"><div class="pf-bar" aria-hidden="true"><i></i><i></i><i></i>${p.url ? `<span class="mono">${esc(host(p.url))}</span>` : ''}</div>${pantalla(c.home, portada.video, portada.poster)}</div>` : '';
    hero = `<div class="pf-stage" role="img" aria-label="${EN ? `${esc(p.nombre)}’s home page, on desktop and on mobile` : `La página de inicio de ${esc(p.nombre)}, en computadora y en el celular`}">${win}${tel}</div>`;
  }

  const cuerpo = [
    bloque(L('El cliente', 'The client'), parrafos(tx(p, 'cliente'))),
    bloque(L('Cómo estaba', 'How it was'), antes ? `${parrafos(antesTexto(p))}${antes.url ? `<p class="pf-small"><a class="ulink" href="${esc(antes.url)}" target="_blank" rel="noopener">${esc(host(antes.url))}</a>${antes.home && c.home ? L(' · arriba, el antes y el después', ' · the before and after is at the top') : ''}</p>` : ''}` : ''),
    bloque(L('Qué le faltaba', 'What it was missing'), lista(tx(p, 'problemas'), 'pf-list--no')),
    bloque(L('Qué resolvimos', 'What we solved'), lista(tx(p, 'soluciones'), 'pf-list--ok')),
    bloque(L('Qué tiene la web', 'What the website has'), tx(p, 'funcionalidades') && tx(p, 'funcionalidades').length ? `<ul class="rbx-tags mono pf-tags" style="--rb-c: var(--mana)">${tx(p, 'funcionalidades').map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''),
    !EN && nota ? bloque('En el blog', `<p><a class="ulink" href="${nota.ruta}">${esc(nota.h1)} →</a></p>`) : '',
  ].filter(Boolean).join('\n');

  const recorrido = c.completa
    ? `<div class="pf-tour">
<div class="pf-tour-frame" data-pf-frame>
<div class="pf-bar" aria-hidden="true"><i></i><i></i><i></i>${p.url ? `<span class="mono">${esc(host(p.url))}</span>` : ''}</div>
<div class="pf-tour-view" data-pf-view tabindex="0" role="img" aria-label="${EN ? `${esc(p.nombre)}’s full home page` : `La página de inicio completa de ${esc(p.nombre)}`}"><img src="${esc(c.completa)}" alt="" loading="lazy" decoding="async" data-pf-img></div>
</div>
<p class="pf-cap mono"><span>${L('La página entera, de arriba abajo', 'The whole page, top to bottom')}</span><a class="ulink" href="${esc(c.completa)}" target="_blank" rel="noopener">${L('Abrir la captura', 'Open the screenshot')}</a></p>
</div>`
    : '';

  // Antes y después: lo primero de la ficha. Un comparador que se desliza (proyectos.js); sin JS queda partido al medio.
  const comparacion = antes && antes.home && c.home
    ? `<figure class="pf-cmp" data-pf-cmp data-g="fade" style="--pos: 50%">
<div class="pf-cmp-view" data-pf-cmp-view>
<img class="pf-cmp-after" src="${esc(c.home)}" alt="${esc(L(`La web nueva de ${p.nombre}`, `${p.nombre}’s new website`))}" decoding="async" draggable="false">
<div class="pf-cmp-before"><img src="${esc(antes.home)}" alt="${esc(L(`La web anterior de ${p.nombre}`, `${p.nombre}’s previous website`))}" decoding="async" draggable="false"></div>
<span class="pf-cmp-tag pf-cmp-tag--a mono">${L('Antes', 'Before')}</span><span class="pf-cmp-tag pf-cmp-tag--d mono">${L('Después', 'After')}</span>
<span class="pf-cmp-line" aria-hidden="true"><span class="pf-cmp-knob"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7 5l-4 5 4 5M13 5l4 5-4 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>
<input class="pf-cmp-range" type="range" min="0" max="100" value="50" step="1" aria-label="${L('Deslizá para comparar la web anterior con la nueva', 'Slide to compare the previous website with the new one')}" data-pf-cmp-range>
</div>
<figcaption class="pf-cmp-cap mono"><span>${L('Antes', 'Before')}${antes.url ? ` · ${esc(host(antes.url))}` : ''}${antes.completa ? ` · <a class="ulink" href="${esc(antes.completa)}" target="_blank" rel="noopener">${L('página entera', 'whole page')}</a>` : ''}</span><span class="pf-cmp-hint">${L('← Deslizá para comparar →', '← Slide to compare →')}</span><span>${L('Después', 'After')}${p.url ? ` · ${esc(host(p.url))}` : ''}</span></figcaption>
</figure>`
    : '';

  const descripcion = paraBuscador(p);
  return `${cabeza({ titulo: tituloFicha(p), descripcion, imagen: c.home || '', ruta: `/proyectos/${p.slug}/`, schema: [
    { '@type': 'CreativeWork', name: p.nombre, description: descripcion, url: SITIO + fichaUrl(p), inLanguage: L('es-AR', 'en'), creator: ORG, ...(c.home ? { image: SITIO + c.home } : {}), ...(tx(p, 'rubro') ? { about: tx(p, 'rubro') } : {}) },
    organizacion({ en: EN }), migasLd([['Maná', sitio('/')], [L('Proyectos', 'Projects'), sitio('/proyectos/')], [p.nombre, fichaUrl(p)]]),
  ] })}
<article class="pf" style="--pj-c: ${esc(p.color || '#EDF0F4')}">
<header class="wrap pf-head">
<div class="rh-top mono" data-g="fade">
<p class="crumbs"><a href="${sitio('/')}">Maná</a><span aria-hidden="true">/</span><a href="${sitio('/proyectos/')}">${L('Proyectos', 'Projects')}</a><span aria-hidden="true">/</span><span>${esc(p.nombre)}</span></p>
<span>${dos(i + 1)} ${L('de', 'of')} ${dos(total)}</span>
</div>
<h1 class="d pf-title${p.nombre.length > 16 ? ' is-long' : ''}">${palabras(p.nombre)}</h1>
<div class="pf-intro">
<div class="pf-lead-col">
${tx(p, 'resumen') ? `<p class="pf-lead" data-g="fade">${esc(tx(p, 'resumen'))}</p>` : ''}
<div class="pf-ctas" data-g="fade">${botones.join('')}</div>
</div>
<dl class="pf-facts" data-g="fade">${hechos}</dl>
</div>
</header>

${comparacion ? `<div class="wrap pf-cmp-wrap">${comparacion}</div>\n` : ''}<div class="wrap"><figure class="pf-hero" data-g="fade">${hero}</figure></div>

${cuerpo || recorrido ? `<section class="wrap pf-story${recorrido ? '' : ' pf-story--solo'}" data-pf-story aria-label="${L('El proyecto', 'The project')}">
<div class="pf-text">
${cuerpo || bloque(L('El proyecto', 'The project'), parrafos(tx(p, 'resumen')))}
</div>
${recorrido}
</section>` : ''}
<nav class="wrap pf-next" aria-label="${L('Siguiente proyecto', 'Next project')}">
<a class="card pf-next-link" href="${fichaUrl(sig)}" data-m="card" data-cursor="${L('Ver ficha', 'View project')}" style="--pj-c: ${esc(sig.color || '#EDF0F4')}">
<span class="pf-next-l mono">${L('Siguiente proyecto', 'Next project')}</span>
<span class="d pf-next-name" data-m="title">${esc(sig.nombre)}</span>
<span class="pf-next-meta mono">${esc(meta(sig))}</span>
<span class="arrow pf-next-go" data-m="arrow">${FLECHA_DIAG}</span>
</a>
<a class="ulink pf-all" href="${sitio('/proyectos/')}">${L(`Ver los ${total} proyectos`, `See all ${total} projects`)}</a>
</nav>
</article>
${cierre(antes ? L('¿Tu web también necesita un cambio? Hablemos.', 'Does your website need a change too? Let’s talk.') : L('¿Querés una web así para tu negocio? Hablemos.', 'Want a website like this for your business? Let’s talk.'), L(`Hola Maná, vi el proyecto ${p.nombre} y quiero una web así.`, `Hi Maná, I saw the ${p.nombre} project and I’d like a website like that.`))}${pie()}`;
}

// ---------- Home: los proyectos destacados ----------
// Los proyectos con "home": true, en su orden. Cada uno, entero y sin recortes: la primera pantalla en una ventana de
// compu y el celular adelante, cada uno con la proporción de su captura. Al costado, la lista para pasar de uno a otro
// (assets/js/hero.js). Va entre <!-- proyectos:destacados --> y <!-- /proyectos:destacados --> en las dos homes.
async function medidas(src) {
  // Ancho y alto de un WebP, sin abrirlo con nada más.
  try {
    const b = await readFile(path.join(RAIZ, src));
    const t = b.toString('ascii', 12, 16);
    if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  } catch { /* sin medidas: el navegador las saca al cargar */ }
  return null;
}
const conMedidas = (wh) => (wh ? ` width="${wh[0]}" height="${wh[1]}"` : '');
const movilSrcDe = (p) => { const m = (p.capturas.movil || [])[0]; return typeof m === 'string' ? m : m && m.src; };

async function destacados() {
  const elegidos = todos.filter((p) => p.home && p.capturas && p.capturas.home);
  const slides = [];
  const items = [];
  for (const [i, p] of elegidos.entries()) {
    const movil = movilSrcDe(p);
    const rubro = tx(p, 'rubro') || tx(p, 'tipo') || '';
    const resumen = String(tx(p, 'resumen') || '').split(/:\s/)[0].replace(/\.$/, '');
    const on = i === 0;
    const carga = on ? 'eager' : 'lazy';
    slides.push(`<a class="pd-slide${on ? ' is-on' : ''}" href="${fichaUrl(p)}" data-pd-slide data-m="card" data-cursor="${L('Ver ficha', 'View project')}" draggable="false"${on ? '' : ' tabindex="-1" aria-hidden="true"'} aria-label="${esc(p.nombre)}, ${esc(rubro)}. ${L('Ver la ficha del proyecto', 'View the project page')}">`
      + `<span class="pd-win"><span class="pd-bar" aria-hidden="true"><i></i><i></i><i></i>${p.url ? `<span class="mono">${esc(host(p.url))}</span>` : ''}</span>`
      + `<img src="${esc(p.capturas.home)}" alt="${esc(L(`Inicio de la web de ${p.nombre} en la computadora`, `${p.nombre}’s homepage on a computer`))}"${conMedidas(await medidas(p.capturas.home))} loading="${carga}" decoding="async" draggable="false"></span>`
      + (movil ? `<span class="pd-phone"><img src="${esc(movil)}" alt="${esc(L(`La misma web en el celular`, `The same website on a phone`))}"${conMedidas(await medidas(movil))} loading="${carga}" decoding="async" draggable="false"></span>` : '')
      + `</a>`);
    items.push(`<li class="pd-item${on ? ' is-on' : ''}" data-pd-item><button class="pd-tab" type="button" data-pd-tab aria-pressed="${on}"><span class="d pd-name">${esc(p.nombre)}</span><span class="mono pd-rubro">${esc(rubro)}</span></button>`
      + `<div class="pd-more"><div><p>${esc(resumen)}.</p><a class="ulink" href="${fichaUrl(p)}">${L('Ver la ficha', 'View the project')}</a></div></div><span class="pd-prog" aria-hidden="true"><b></b></span></li>`);
  }
  return `<div class="pd-stage">\n${slides.join('\n')}\n</div>\n<ol class="pd-list">\n${items.join('\n')}\n</ol>`;
}

// ---------- Escribir ----------
async function existe(f) { try { await access(f); return true; } catch { return false; } }

const slugs = new Set();
for (const p of todos) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`Slug inválido: "${p.slug}" (minúsculas, números y guiones)`);
  if (slugs.has(p.slug)) throw new Error(`Slug repetido: ${p.slug}`);
  slugs.add(p.slug);
  for (const src of [p.capturas?.home, p.capturas?.completa, ...(p.capturas?.movil || []).map(movilSrc), p.antes?.home, p.antes?.completa]) {
    if (src && src.startsWith('/') && !(await existe(path.join(RAIZ, src)))) console.warn(`Aviso: ${p.slug} usa ${src}, que no existe.`);
  }
}

// Las dos pasadas: español en /proyectos/ y la home, inglés en /en/proyectos/ y en/index.html.
for (const [ingles, dir, homeF] of [[false, DIR, path.join(RAIZ, 'index.html')], [true, DIR_EN, path.join(RAIZ, 'en', 'index.html')]]) {
  EN = ingles;
  ESTADOS = EN ? ESTADOS_EN : ESTADOS_ES;
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), await paginaIndice());
  for (const [i, p] of todos.entries()) {
    await mkdir(path.join(dir, p.slug), { recursive: true });
    await writeFile(path.join(dir, p.slug, 'index.html'), await paginaFicha(p, i));
  }

  // Fichas viejas (de proyectos borrados u ocultos) que generó este script.
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    if (!ent.isDirectory() || slugs.has(ent.name)) continue;
    const f = path.join(dir, ent.name, 'index.html');
    if ((await existe(f)) && (await readFile(f, 'utf8')).includes(MARCA)) {
      await rm(path.join(dir, ent.name), { recursive: true });
      console.log(`Borrada la ficha vieja: ${pre()}/proyectos/${ent.name}/`);
    }
  }

  // Home (la de inglés la arma scripts/traducir.mjs; si todavía no existe, se salta).
  if (!(await existe(homeF))) { console.warn(`Aviso: no está ${path.relative(RAIZ, homeF)}; corré node scripts/traducir.mjs.`); continue; }
  let home = await readFile(homeF, 'utf8');
  const ini = '<!-- proyectos:destacados -->';
  const fin = '<!-- /proyectos:destacados -->';
  if (home.includes(ini) && home.includes(fin)) {
    const eol = home.includes('\r\n') ? '\r\n' : '\n';
    home = home.slice(0, home.indexOf(ini) + ini.length) + eol + (await destacados()).split('\n').join(eol) + eol + home.slice(home.indexOf(fin));
  } else {
    console.warn(`Aviso: no encontré las marcas de los destacados en ${path.relative(RAIZ, homeF)}; esa home no se tocó.`);
  }
  home = home.replace(/(data-proyectos-total[^>]*>)\d+/g, (_, a) => a + total);
  await writeFile(homeF, home);
}

console.log(`Listo: /proyectos/ y /en/proyectos/ con ${total} proyectos${deLaSemana ? ` (destacado de la semana: ${deLaSemana.nombre})` : ''}, ${slugs.size} fichas por idioma y los destacados de las dos homes.`);
if (sinTraducir.size) {
  console.warn(`\nSin inglés (salen en español en /en/proyectos/): sumalo al bloque "en" del proyecto.`);
  sinTraducir.forEach((campos, slug) => console.warn(`  ${slug}: ${[...new Set(campos)].join(', ')}`));
}

// El sitemap, llms.txt y las páginas de servicios también nombran los proyectos: quedan al día con los mismos datos.
await import('../sitio/generar.mjs');
