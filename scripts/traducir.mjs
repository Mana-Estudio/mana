// Builds the English pages (/en/…) from the Spanish ones: node scripts/traducir.mjs
//
// The Spanish pages are the source: a design change goes there and this script carries it over. Every visible text and
// the attributes people read (title, description, aria-label, data-tip, data-cursor, alt, placeholder) are looked up in
// i18n/en.json, links to the site's pages get the /en prefix, and the ES/EN switch flips. Whatever has no translation
// stays in Spanish and is listed at the end (exit code 1), so a new text doesn't slip by. The same text can read
// differently further down a page: "Webs#2" is the second "Webs" of the page ("Webs nuevas. Webs mejores.").
// The legal pages (/legal/) and the blog (/blog/) stay in Spanish only. The services, the monthly plan and the dental page
// are written in both languages by herramientas/sitio/generar.mjs, at their own English addresses (datos.mjs: RUTAS_EN).
// What sits between <!-- marco:x --> marks (hero, plan, menu, footer, services, questions, contact, search data) comes in
// English from herramientas/sitio/marco.mjs and home.mjs, and what sits between <!-- solo-es --> marks is left out.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { nav, instagramCabecera, pieEnlaces, serviciosHome, faqHome, ldHome, instagramHome, contactoHome, compartir, marcar } from '../herramientas/sitio/marco.mjs';
import { alrededorHome } from '../herramientas/sitio/alrededor.mjs';
import { portadaHome, planHome, porRubro } from '../herramientas/sitio/home.mjs';
import { SALUDO, rutaEn } from '../herramientas/sitio/datos.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['index.html', 'rubros/index.html', 'rubros/rubro.html'];

const dict = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/en.json'), 'utf8'));
const keep = new Set(dict._igual || []);
delete dict._igual;
delete dict._nota;

const squash = (t) => t.replace(/\s+/g, ' ').trim();
const hasWords = (t) => /\p{L}{2,}/u.test(t);
// Contact details and addresses read the same in both languages.
const literal = (t) => /^[\w.+-]+@[\w-]+\.[\w.]+$|^\+?[\d\s().-]{6,}$|^(https?:\/\/|www\.)|^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(t);

const missing = new Map();
const has = (k) => Object.prototype.hasOwnProperty.call(dict, k);
let seen = new Map(); // times each text has come up on the current page
function tr(raw, where) {
  const t = squash(raw);
  if (!t || !hasWords(t) || keep.has(t) || literal(t)) return raw;
  const n = (seen.get(t) || 0) + 1;
  seen.set(t, n);
  const key = has(`${t}#${n}`) ? `${t}#${n}` : t;
  if (has(key)) {
    const lead = raw.match(/^\s*/)[0];
    const tail = raw.match(/\s*$/)[0];
    return lead + dict[key] + tail;
  }
  if (!missing.has(t)) missing.set(t, where);
  return raw;
}

// /rubros/x → /en/rubros/x; assets, legal pages, in-page anchors and other sites stay as they are.
const WA_ES = encodeURIComponent(SALUDO.es);
const WA_EN = encodeURIComponent(SALUDO.en);
function link(href) {
  if (href.startsWith('https://wa.me/')) return href.replace(WA_ES, WA_EN);
  if (!href.startsWith('/') || href.startsWith('//') || /^\/(assets|legal|blog|nanarquitectura)\//.test(href) || href.startsWith('/favicon')) return href;
  return rutaEn(href);
}

const ATTRS = ['title', 'aria-label', 'data-tip', 'data-cursor', 'alt', 'placeholder'];
const META = /^(description|og:title|og:description|twitter:title|twitter:description)$/;

function tag(t, file) {
  if (/^<(\/|!)/.test(t)) return t;
  const name = (t.match(/^<([\w-]+)/) || [])[1];
  if (name === 'html') return t.replace(/\blang="es"/, 'lang="en"');
  if (name === 'meta') {
    const key = (t.match(/\b(?:name|property)="([^"]+)"/) || [])[1] || '';
    if (key === 'og:locale') return t.replace(/content="[^"]*"/, 'content="en_US"');
    if (META.test(key)) return t.replace(/content="([^"]*)"/, (m, v) => `content="${tr(v, `${file} <meta ${key}>`)}"`);
    return t;
  }
  let out = t.replace(/\bhref="([^"]*)"/, (m, v) => `href="${link(v)}"`);
  for (const a of ATTRS) {
    out = out.replace(new RegExp(`(\\s${a}=")([^"]*)(")`), (m, pre, v, post) => pre + tr(v, `${file} [${a}]`) + post);
  }
  return out;
}

// The ES/EN switch: on the English page, ES is the link and EN the current one.
function flipSwitch(html) {
  return html.replace(/<div class="lang-sw[^"]*"[^>]*>[\s\S]*?<\/div>/, (box) => {
    const en = (box.match(/href="([^"]+)"/) || [])[1] || '/en/';
    const es = en.replace(/^\/en(?=\/|$)/, '') || '/';
    return `<div class="lang-sw mono" data-g="nav" role="group" aria-label="Language"><a href="${es}" hreflang="es" lang="es" data-lang-to="es" aria-label="Español">ES</a><span aria-current="true" lang="en">EN</span></div>`;
  });
}

function translate(html, file) {
  const parts = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/);
  // Inside scripts and styles nothing is touched (only a script tag's own src would be, and those are assets).
  return parts.map((p, i) => {
    if (!(i % 2)) return tr(p, file);
    return /^<(script|style|!--)/i.test(p) ? p : tag(p, file);
  }).join('');
}

// The home's featured projects (between <!-- proyectos:destacados --> marks) are written in both languages by
// herramientas/proyectos/generar.mjs: here it's kept as it was in the English page, not translated.
const ARCO = /(<!-- proyectos:destacados -->)([\s\S]*?)(<!-- \/proyectos:destacados -->)/;
const ARCO_HOLD = '<!--arco-->';

const NOTE = (src) => `<!-- Generado desde /${src} con scripts/traducir.mjs: no editar a mano. Cambiá la página en español o i18n/en.json y volvé a correrlo. -->`;
// The shared blocks, in English. `actual` marks the page in the menu.
const unesc = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const proyectos = JSON.parse(fs.readFileSync(path.join(ROOT, 'proyectos/proyectos.json'), 'utf8')).proyectos.filter((p) => p.visible !== false);
const MARCO = ['portada', 'plan', 'porrubro', 'nav', 'ig', 'pie', 'servicios', 'alrededor', 'faq', 'ld', 'igposts', 'contacto', 'compartir'];
function shared(html, src) {
  const en = true;
  return marcar(html, {
    nav: nav({ en, actual: src === 'index.html' ? 'home' : 'rubros' }),
    ig: instagramCabecera(en), pie: pieEnlaces({ en }), servicios: serviciosHome({ en }), alrededor: alrededorHome({ en }), faq: faqHome({ en }), ld: ldHome({ en }),
    portada: portadaHome({ en, total: proyectos.length }), plan: planHome({ en }), porrubro: porRubro({ en, proyectos }), igposts: instagramHome({ en }), contacto: contactoHome({ en }),
    compartir: compartir({
      ruta: `/${src.replace(/index\.html$/, '')}`, en, ingles: true,
      titulo: unesc(html.match(/<title>([^<]*)<\/title>/)[1]), descripcion: unesc(html.match(/<meta name="description" content="([^"]*)"/)[1]),
    }),
  });
}

const HOLD = '<!--lang-sw-->'; // where the language switch waits while the rest is translated

for (const src of PAGES) {
  seen = new Map();
  const input = fs.readFileSync(path.join(ROOT, src), 'utf8');
  const crlf = input.includes('\r\n');
  let html = flipSwitch(input.replace(/\r\n/g, '\n').replace(/<!-- solo-es -->[\s\S]*?<!-- \/solo-es -->\n?/g, ''));
  html = marcar(html, Object.fromEntries(MARCO.map((k) => [k, ''])));
  const box = (html.match(/<div class="lang-sw[\s\S]*?<\/div>/) || [''])[0];
  const out = path.join(ROOT, 'en', src);
  const arco = html.match(ARCO);
  if (arco) {
    const before = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').replace(/\r\n/g, '\n').match(ARCO) : null;
    if (!before) console.warn(`  ${src}: los proyectos destacados quedan en español hasta correr node herramientas/proyectos/generar.mjs`);
    arco.keep = before ? before[2] : arco[2];
    html = html.replace(ARCO, `$1${ARCO_HOLD}$3`);
  }
  html = translate(box ? html.replace(box, HOLD) : html, src);
  if (box) html = html.replace(HOLD, box);
  if (arco) html = html.replace(ARCO_HOLD, () => arco.keep);
  html = shared(html, src);
  html = html.replace(/^<!DOCTYPE html>\n/i, (m) => `${m}${NOTE(src)}\n`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, crlf ? html.replace(/\n/g, '\r\n') : html);
  console.log(`en/${src}`);
}

if (missing.size) {
  console.error(`\nSin traducción (quedaron en español), ${missing.size}: agregalos a i18n/en.json`);
  missing.forEach((where, t) => console.error(`  ${JSON.stringify(t)}   ← ${where}`));
  process.exit(1);
}
console.log('Todo traducido.');
