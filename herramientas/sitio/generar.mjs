// Arma las páginas para posicionar y lo que leen los buscadores y las IAs:
//   - /servicios/ y /servicios/<slug>/   desde datos.mjs y servicios.mjs (la web y lo que la rodea: alrededor.mjs)
//   - /blog/ y /blog/<slug>/             desde blog/<slug>.html (los datos van en el comentario de arriba, en JSON)
//   - /404.html, /sitemap.xml, /robots.txt, /llms.txt y /blog/feed.xml
// y pone al día el menú, el pie, los datos estructurados y la versión de los assets en las páginas hechas a mano
// (index.html, rubros/ y legal/), entre las marcas <!-- marco:x -->.
//
//   node herramientas/sitio/generar.mjs        (o todo junto: node herramientas/generar.mjs)
//
// No necesita instalar nada.

import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { SITIO, CONTACTO, SERVICIOS, ETAPAS, FAQ, wa } from './datos.mjs';
import { leerNotas, revisarNotas, sinHtml } from './notas.mjs';
import { PAGINAS } from './servicios.mjs';
import { escenario, recorrido, tarjeta as tarjetaServicio, alrededorHome, ALREDEDOR, CON_TARJETA } from './alrededor.mjs';
import {
  RAIZ, ORG, FLECHA, FLECHA_DIAG, esc, asset, versionar, nav, instagramCabecera, pieEnlaces, serviciosHome, faqHome, preguntas,
  organizacion, faqLd, migasLd, ld, ldHome, compartir, marcar, instagramHome, contactoHome,
} from './marco.mjs';

const MARCA = '<meta name="generator" content="mana-sitio">';
const datos = JSON.parse(await readFile(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
const proyectos = datos.proyectos.filter((p) => p.visible !== false);
const proyecto = new Map(proyectos.map((p) => [p.slug, p]));
const dos = (n) => String(n).padStart(2, '0');
const fechaLarga = (iso) => new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));
const sinEsc = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// Las notas se leen y se revisan antes de escribir nada: si una de caso o de servicio no pasa, el sitio queda como estaba.
const entradas = await leerNotas();
const problemas = revisarNotas(entradas, { proyecto, servicios: SERVICIOS.map((s) => `/servicios/${s.slug}/`), paginas: PAGINAS });
if (problemas.length) {
  console.error(`No se generó nada. Para corregir en las notas (herramientas/sitio/blog/):\n${problemas.map((x) => `  - ${x}`).join('\n')}`);
  process.exit(1);
}
// Las notas de servicio de cada página de /servicios/, de la más nueva a la más vieja (leerNotas ya las ordena).
const notasDe = (slug) => entradas.filter((e) => e.servicio === slug);
for (const e of entradas.filter((x) => x.servicio)) {
  e.serv = SERVICIOS.find((s) => s.slug === e.servicio);
  e.hablemos = e.hablemos || e.serv.hablemos;
}

async function escribir(rel, html) {
  const f = path.join(RAIZ, rel);
  await mkdir(path.dirname(f), { recursive: true });
  await writeFile(f, html);
}

// ---------- Marco de las páginas nuevas ----------
const palabras = (t) => t.split(/\s+/).map((w) => `<span class="mask"><span data-g="word" style="display: inline-block">${esc(w)}</span></span>`).join(' ');
const CABEZA_STYLE = 'position: sticky; top: 0; z-index: 40; background: rgba(250, 251, 252, 0.84); backdrop-filter: saturate(1.6) blur(16px); -webkit-backdrop-filter: saturate(1.6) blur(16px)';

function pagina({ titulo, descripcion, ruta, actual, cuerpo, schema, waTexto, proyecto, tipo, imagen, noindex, extraHead = '' }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${MARCA}
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="theme-color" content="#FAFBFC">
${noindex ? '<meta name="robots" content="noindex">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">' : compartir({ ruta, titulo, descripcion, tipo, imagen })}
${extraHead}<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/styles.css')}">
<script src="${asset('js/i18n.js')}"></script>
${['gsap.min.js', 'ScrollTrigger.min.js', 'motion.min.js', 'main.js', 'legal.js', 'medir.js', 'contacto.js', 'hablemos.js', 'micro.js'].map((j) => `<script src="${asset(`js/${j}`)}" defer></script>`).join('\n')}
${schema ? ld(...schema) : ''}
</head>
<body${waTexto ? ` data-wa="${esc(waTexto)}"` : ''}${proyecto ? ` data-tipo="${proyecto}"` : ''}>
<div id="top" class="mana" data-mana-root="" style="--mana: #56B3F2; position: relative; background: #FAFBFC; color: #0D1117; font-family: 'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; overflow-x: clip">

<header style="${CABEZA_STYLE}">
<div class="wrap" style="display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 76px">
<a href="/" aria-label="Maná, ir al inicio" data-g="nav" class="d" style="display: inline-block; font-size: 30px; font-weight: 600; letter-spacing: -0.055em; line-height: 1">man<span class="acc-a">a<span class="acc" data-g="acc" aria-hidden="true"></span></span></a>
${nav({ actual })}
<div class="hd-end">
${instagramCabecera(false)}
<div class="lang-sw mono" data-g="nav" role="group" aria-label="Idioma"><span aria-current="true" lang="es">ES</span><a href="/en/" hreflang="en" lang="en" data-lang-to="en" data-lang-fija aria-label="English">EN</a></div>
<a href="/#contacto" class="btn" data-g="nav" style="display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 7px 0 20px; border-radius: 999px; background: var(--mana); color: #0D1117; font-size: 15px; font-weight: 500">Hablemos<span class="bi" style="width: 32px; height: 32px; border-radius: 50%; background: #0D1117; color: #FFFFFF; display: grid; place-items: center">${FLECHA.replace('width="16" height="16"', 'width="14" height="14"')}</span></a>
</div>
</div>
<div class="progress" data-m="progress" style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--mana)"></div>
</header>

<main>
${cuerpo}
</main>

<footer style="padding-top: clamp(40px, 5vw, 80px)">
<div class="wrap">
${pieEnlaces()}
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
}

const botonForm = (preset, texto, claro) => `<a href="/#contacto" class="btn sv-btn${claro ? ' sv-btn--mana' : ''}" data-m="magnet" data-hablemos="${preset}">${esc(texto)}<span class="bi">${FLECHA}</span></a>`;
const botonWa = (texto, mensaje) => `<a href="${esc(wa(mensaje))}" class="ulink sv-wa" target="_blank" rel="noopener">${esc(texto)}</a>`;
const cierre = (titulo, preset, mensaje) => `
<section class="wrap pj-cta" aria-label="Contacto">
<div class="pj-cta-box" data-m="reveal">
<p class="d pj-cta-t">${esc(titulo)}</p>
<div class="sv-acts">${botonForm(preset, 'Pedir cotización')}${botonWa('Escribinos por WhatsApp', mensaje)}</div>
</div>
</section>`;
const migas = (items) => `<p class="crumbs">${items.map(([t, h]) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join('<span aria-hidden="true">/</span>')}</p>`;

// Una tarjeta de proyecto, como las de /proyectos/.
async function tarjeta(slug) {
  const p = proyecto.get(slug);
  if (!p) throw new Error(`servicios.mjs usa el proyecto "${slug}", que no está en proyectos.json.`);
  const home = p.capturas && p.capturas.home;
  const media = home
    ? `<span class="pj-full"><img src="${esc(home)}" alt="Página de inicio de ${esc(p.nombre)}" loading="lazy" decoding="async"></span>`
    : `<span class="pj-mock">${(await readFile(path.join(RAIZ, 'herramientas', 'proyectos', 'mockups', `${p.portada.mockup}.html`), 'utf8')).trim()}</span>`;
  return `<li class="pj-item"><a class="card pj-card" href="/proyectos/${p.slug}/" data-m="card" data-cursor="Ver ficha" aria-label="${esc(p.nombre)}, ${esc([p.tipo, p.rubro].filter(Boolean).join(' · '))}. Ver la ficha"><span class="pj-shot" style="--pj-c: ${esc(p.color || '#EDF0F4')}"><span class="pj-media" data-m="media">${media}</span></span><span class="pj-info"><span class="pj-t"><span class="d pj-name" data-m="title">${esc(p.nombre)}</span><span class="pj-meta mono">${esc([p.tipo, p.rubro].filter(Boolean).join(' · '))}</span></span><span class="arrow pj-go" data-m="arrow">${FLECHA_DIAG}</span></span></a></li>`;
}

// ---------- Servicios ----------
function bloque(b, actual) {
  const p = (b.p || []).map((x) => `<p>${x}</p>`).join('\n');
  const checks = b.checks ? `<ul class="sv-checks">${b.checks.map((t) => `<li>${t}</li>`).join('')}</ul>` : '';
  const lista = b.lista ? `<ul class="sv-list">${b.lista.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${d}</span></li>`).join('')}</ul>` : '';
  const pasos = b.pasos ? `<ol class="sv-steps">${b.pasos.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${d}</span></li>`).join('')}</ol>` : '';
  const tabla = b.tabla ? `<div class="lg-table sv-table" tabindex="0" role="region" aria-label="${esc(b.h)}"><table><thead><tr>${b.tabla.cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.tabla.filas.map((f) => `<tr>${f.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const franja = b.recorrido ? `\n<div class="sv-jr">${recorrido({ actual })}</div>` : '';
  return `<section class="sv-block" data-m="reveal"><h2 class="d">${esc(b.h)}</h2><div class="sv-body lg-body">${p}${checks}${lista}${pasos}${tabla}</div></section>${franja}`;
}

for (const [i, s] of SERVICIOS.entries()) {
  const g = PAGINAS[s.slug];
  if (!g) throw new Error(`Falta la página de "${s.slug}" en servicios.mjs.`);
  const ruta = `/servicios/${s.slug}/`;
  // Otros servicios: los relacionados y la web, o (en las de la web) los demás de la web.
  const otros = g.relacionados
    ? [...g.relacionados, 'diseno-web'].map((slug) => SERVICIOS.find((o) => o.slug === slug)).filter(Boolean)
    : SERVICIOS.filter((o) => o !== s && !o.grupo);
  const grupo = SERVICIOS.filter((o) => (o.grupo || '') === (s.grupo || ''));
  const etapa = s.etapa && ETAPAS.find((e) => e.clave === s.etapa);
  const ilus = s.mockup ? `\n<figure class="sv-ilus" data-g="fade">${escenario(s)}</figure>` : '';
  const datosPie = g.datos || ['Respuesta en menos de 24 h hábiles', 'Propuesta por escrito', 'La ves antes de publicarla', 'Dominio a tu nombre'];
  const cuerpo = `
<article>
<header class="wrap rh sv-head${ilus ? ' sv-head--ilus' : ''}">
<div class="rh-top mono" data-g="fade">
${migas([['Maná', '/'], ['Servicios', '/servicios/'], [s.es.menu]])}
<span>${s.grupo && etapa ? esc(etapa.nombre) : `${dos(grupo.indexOf(s) + 1)} de ${dos(grupo.length)}`}</span>
</div>
<h1 class="d sv-title">${palabras(g.h1)}</h1>
<div class="rh-foot">
<p class="rh-lead" data-g="fade">${esc(g.bajada)}</p>
<div class="sv-acts" data-g="fade">${botonForm(s.hablemos, s.grupo ? 'Quiero este servicio' : 'Pedir cotización', true)}${botonWa('Escribinos por WhatsApp', g.wa)}</div>
</div>${ilus}
<ul class="sv-facts mono" data-g="fade">${datosPie.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
</header>
<div class="wrap sv-blocks">
${g.bloques.map((b) => bloque(b, s.slug)).join('\n')}
</div>
${g.proyectos ? `<section class="wrap sv-pj" aria-labelledby="sv-pj-t">
<div class="sv-h2"><h2 class="d" id="sv-pj-t">${esc(g.proyectosT)}</h2><a class="ulink" href="/proyectos/">Ver los ${proyectos.length} proyectos →</a></div>
<ul class="sv-grid">
${(await Promise.all(g.proyectos.map(tarjeta))).join('\n')}
</ul>
</section>` : ''}
<section class="wrap sv-faq" aria-labelledby="sv-faq-t">
<h2 class="d" id="sv-faq-t">Preguntas frecuentes</h2>
${preguntas(g.faq)}
</section>
${notasDe(s.slug).length ? `<nav class="wrap sv-otros" aria-label="Notas del blog: ${esc(s.es.nombre)}">
<p class="mono lbl">Del blog</p>
<ul>${notasDe(s.slug).slice(0, 3).map((e) => `<li><a href="${e.ruta}"><b class="d">${esc(e.h1)}</b><span>${esc(e.bajada)}</span></a></li>`).join('')}</ul>
</nav>
` : ''}<nav class="wrap sv-otros" aria-label="Otros servicios">
<p class="mono lbl">${g.relacionados ? 'Suele ir con' : 'Otros servicios'}</p>
<ul>${otros.map((o) => `<li><a href="/servicios/${o.slug}/"><b class="d">${esc(o.es.nombre)}</b><span>${esc(o.es.resumen)}</span></a></li>`).join('')}</ul>
</nav>
</article>
${cierre(g.cierre || 'Contanos qué necesitás y te mandamos la propuesta.', s.hablemos, g.wa)}`;
  const url = SITIO + ruta;
  await escribir(`servicios/${s.slug}/index.html`, pagina({
    titulo: g.titulo, descripcion: g.descripcion, ruta, actual: 'servicios', proyecto: s.hablemos, waTexto: g.wa.startsWith('Hola') && !g.wa.endsWith(': ') ? g.wa : 'Hola Maná, quiero mejorar mi web.', cuerpo,
    schema: [
      { '@type': 'Service', '@id': `${url}#servicio`, name: s.es.nombre, serviceType: s.es.nombre, description: g.descripcion, url, provider: ORG, areaServed: ['Argentina', 'España'].map((name) => ({ '@type': 'Country', name })) },
      organizacion(), faqLd(g.faq), migasLd([['Maná', '/'], ['Servicios', '/servicios/'], [s.es.nombre, ruta]]),
    ],
  }));
}

await escribir('servicios/index.html', pagina({
  titulo: 'Servicios de diseño web, redes, videos y WhatsApp para empresas | Maná', ruta: '/servicios/', actual: 'servicios',
  descripcion: 'Qué hacemos en Maná: diseño web, rediseño, landing pages, tiendas online y plataformas a medida. Y alrededor de tu web: redes, contenido, videos, bots de WhatsApp y perfil de Google.',
  cuerpo: `
<section class="wrap rh sv-head">
<div class="rh-top mono" data-g="fade">${migas([['Maná', '/'], ['Servicios']])}<span>La web y ${ALREDEDOR.length} servicios más</span></div>
<h1 class="d sv-title">${palabras('Servicios de diseño y desarrollo web')}</h1>
<div class="rh-foot">
<p class="rh-lead" data-g="fade">Hacemos webs para empresas y profesionales de Argentina y otros países: es nuestro servicio principal. Alrededor, un equipo especializado para cada cosa que la rodea, coordinado por nosotros. Elegí lo que necesitás para ver qué incluye y cómo se hace.</p>
<div class="sv-acts" data-g="fade">${botonForm('nose', 'Pedir cotización', true)}${botonWa('Escribinos por WhatsApp', 'Hola Maná, quiero cotizar una web.')}</div>
</div>
</section>
<section class="wrap sv-index" aria-label="Servicios">
<ol>${SERVICIOS.filter((s) => !s.grupo).map((s, i) => `<li data-m="reveal"><a href="/servicios/${s.slug}/"><span class="mono">${dos(i + 1)}</span><span class="sv-index-t"><b class="d">${esc(s.es.nombre)}</b><span>${esc(s.es.resumen)}</span></span><span class="arrow">${FLECHA_DIAG}</span></a></li>`).join('')}</ol>
</section>
<section class="wrap svx" aria-labelledby="svx-t">
<div class="sv-h2"><h2 class="d" id="svx-t">Y todo lo que rodea a tu web</h2></div>
<p class="svx-lead" data-m="reveal">La web es donde te eligen. Antes, alguien tiene que encontrarte y conocerte; después, alguien tiene que responderte y cobrarte. Para cada paso tenemos un equipo especializado.</p>
${recorrido()}
<ul class="sx-grid">
${CON_TARJETA().map((s) => tarjetaServicio(s)).join('\n')}
</ul>
</section>
<section class="wrap sv-faq" aria-labelledby="sv-faq-t"><h2 class="d" id="sv-faq-t">Preguntas frecuentes</h2>
${faqHome()}
</section>
${cierre('¿No sabés por dónde empezar? Lo vemos juntos.', 'nose', 'Hola Maná, quiero hacerles una consulta y no sé por dónde empezar.')}`,
  schema: [organizacion(), migasLd([['Maná', '/'], ['Servicios', '/servicios/']])],
}));

// ---------- Blog ----------
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return u || ''; } };
const movilDe = (p) => { const m = p.capturas && p.capturas.movil && p.capturas.movil[0]; return typeof m === 'string' ? m : m && m.src; };

// Las capturas de una nota de caso, una por línea: {{home|epígrafe}}, {{celular|epígrafe}} y {{antes-despues|epígrafe}}.
function captura(p, tipo, texto) {
  const home = p.capturas && p.capturas.home;
  const antes = p.antes && p.antes.home;
  const img = (src, alt, w, h) => `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
  const pie = texto ? `<figcaption>${esc(texto)}</figcaption>` : '';
  const zona = [p.rubro, p.lugar].filter(Boolean).join(', ');
  const falta = (que) => { throw new Error(`La nota de ${p.nombre} usa {{${tipo}}} y el proyecto no tiene ${que}.`); };
  if (tipo === 'home') return home ? `<figure class="bl-fig">${img(home, `Página de inicio de la web de ${p.nombre} (${zona})`, 1440, 900)}${pie}</figure>` : falta('captura de la home');
  if (tipo === 'celular') return movilDe(p) ? `<figure class="bl-fig bl-fig--cel">${img(movilDe(p), `La web de ${p.nombre} en el celular`, 468, 1013)}${pie}</figure>` : falta('captura del celular');
  if (tipo === 'antes-despues') return home && antes ? `<figure class="bl-fig bl-fig--dos"><div><span class="mono">Antes</span>${img(antes, `La web anterior de ${p.nombre}`, 1440, 900)}</div><div><span class="mono">Después</span>${img(home, `La web nueva de ${p.nombre} (${zona})`, 1440, 900)}</div>${pie}</figure>` : falta('captura del antes');
  throw new Error(`La nota de ${p.nombre} usa {{${tipo}}}, que no existe (home, celular o antes-despues).`);
}
// Arriba de cada nota de caso: de quién es la web, a dónde ir a verla y, si es una propuesta, que no es el sitio oficial.
const cajaCaso = (e, p) => `<aside class="bl-caso" aria-label="El proyecto">
<dl><div><dt class="mono">Empresa</dt><dd>${esc(p.nombre)}</dd></div>${p.rubro ? `<div><dt class="mono">Rubro</dt><dd>${esc(p.rubro)}</dd></div>` : ''}${p.lugar ? `<div><dt class="mono">Dónde</dt><dd>${esc(p.lugar)}</dd></div>` : ''}</dl>
<p class="bl-caso-l">${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">Recorrer la web</a>` : ''}<a href="/proyectos/${p.slug}/">Ver la ficha del proyecto</a></p>
${e.contratado ? '' : `<p class="bl-caso-n">Es una propuesta de rediseño hecha por Maná. No es el sitio oficial de la empresa${p.antes && p.antes.url ? `, que está en ${esc(host(p.antes.url))}` : ''}.</p>`}
</aside>`;

for (const e of entradas) {
  const p = e.proyecto && proyecto.get(e.proyecto);
  if (p) {
    e.caso = p;
    e.imagen = e.imagen || (p.capturas && p.capturas.home);
    e.html = `${cajaCaso(e, p)}\n${e.html.replace(/^\{\{([\w-]+)(?:\|([^}]*))?\}\}$/gm, (m, tipo, texto) => captura(p, tipo, (texto || '').trim()))}`;
  }
  e.palabras = sinHtml(e.html).split(' ').length;
  e.minutos = Math.max(1, Math.round(e.palabras / 220));
  e.indice = [...e.html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((x) => [x[1], sinHtml(x[2])]);
}
const guias = entradas.filter((e) => !e.caso && !e.serv);
const deServicio = entradas.filter((e) => e.serv);
const casos = entradas.filter((e) => e.caso);

for (const e of entradas) {
  // Una guía y los casos del mismo rubro primero; después, los más nuevos. En una de servicio: las del mismo servicio,
  // una guía y las de los otros servicios.
  const mismoRubro = (o) => (e.caso && o.caso && o.caso.rubro === e.caso.rubro ? 0 : 1);
  const otras = (e.serv
    ? [...deServicio.filter((o) => o !== e && o.servicio === e.servicio), ...guias.slice(0, 1), ...deServicio.filter((o) => o.servicio !== e.servicio), ...casos]
    : [...guias.filter((o) => o !== e).slice(0, 1), ...casos.filter((o) => o !== e).sort((a, b) => mismoRubro(a) - mismoRubro(b)), ...guias.filter((o) => o !== e).slice(1), ...deServicio]).slice(0, 3);
  const waNota = e.serv ? `Hola Maná, leí “${e.h1}” y ${PAGINAS[e.servicio].wa.replace(/^Hola Maná, /, '')}` : `Hola Maná, leí “${e.h1}” y quiero cotizar una web.`;
  const partes = e.indice.concat(e.faq ? [['preguntas-frecuentes', 'Preguntas frecuentes']] : []);
  const cuerpo = `
<article class="wrap lg bl">
<div class="rh-top mono" data-g="fade">
${migas([['Maná', '/'], ['Blog', '/blog/'], [e.tema]])}
<span><time datetime="${e.actualizado || e.fecha}">${fechaLarga(e.actualizado || e.fecha)}</time> · ${e.minutos} min</span>
</div>
<h1 class="d sv-title">${palabras(e.h1)}</h1>
<p class="lg-lead" data-g="fade">${esc(e.bajada)}</p>
<p class="bl-by" data-g="fade">Por <a class="ulink" href="/#estudio">Santiago y Damián</a>, de Maná</p>
<div class="lg-grid">
<nav class="lg-toc mono" aria-label="En esta nota">
<p class="lbl">En esta nota</p>
<ol>${partes.map(([id, t], i) => `<li><a href="#${id}"><span>${dos(i + 1)}</span>${esc(t)}</a></li>`).join('')}</ol>
</nav>
<div class="lg-body bl-body">
${e.html}
${e.faq ? `<h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>\n${preguntas(e.faq)}` : ''}
<aside class="bl-ig"><p>Publicamos rediseños y consejos para tu web en Instagram.</p><a href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener">Seguinos en @${CONTACTO.instagram}</a></aside>
</div>
</div>
${otras.length ? `<nav class="sv-otros" aria-label="Más notas"><p class="mono lbl">Más notas</p><ul>${otras.map((o) => `<li><a href="${o.ruta}"><b class="d">${esc(o.h1)}</b><span>${esc(o.bajada)}</span></a></li>`).join('')}</ul></nav>` : ''}
</article>
${cierre(e.cta || 'Contanos tu proyecto y te mandamos la propuesta.', e.hablemos || 'nose', waNota)}`;
  await escribir(`blog/${e.slug}/index.html`, pagina({
    titulo: e.titulo, descripcion: e.descripcion, ruta: e.ruta, actual: 'blog', tipo: 'article', imagen: e.imagen, cuerpo,
    ...(e.serv ? { waTexto: waNota, proyecto: e.hablemos } : {}),
    extraHead: `<meta property="article:published_time" content="${e.fecha}">\n<meta property="article:modified_time" content="${e.actualizado || e.fecha}">\n`,
    schema: [
      {
        '@type': 'BlogPosting', '@id': `${SITIO}${e.ruta}#nota`, headline: e.h1, description: e.descripcion, datePublished: e.fecha, dateModified: e.actualizado || e.fecha,
        author: ORG, publisher: ORG, inLanguage: 'es-AR', mainEntityOfPage: SITIO + e.ruta, image: SITIO + (e.imagen || '/assets/img/marca/compartir.jpg'), articleSection: e.tema, wordCount: e.palabras,
        ...(e.caso ? { about: { '@type': 'Organization', name: e.caso.nombre }, mentions: { '@type': 'CreativeWork', name: `Web de ${e.caso.nombre}`, url: `${SITIO}/proyectos/${e.caso.slug}/`, creator: ORG } } : {}),
        ...(e.serv ? { about: { '@type': 'Service', name: e.serv.es.nombre, url: `${SITIO}/servicios/${e.serv.slug}/`, provider: ORG } } : {}),
      },
      organizacion(), ...(e.faq ? [faqLd(e.faq)] : []), migasLd([['Maná', '/'], ['Blog', '/blog/'], [e.h1, e.ruta]]),
    ],
  }));
}

await escribir('blog/index.html', pagina({
  titulo: 'Blog: precios, SEO y consejos para tu web | Maná', ruta: '/blog/', actual: 'blog',
  descripcion: 'Notas para decidir mejor antes de hacer o cambiar tu página web: precios en Argentina, qué tiene que tener según tu rubro y webs explicadas por dentro.',
  extraHead: '<link rel="alternate" type="application/rss+xml" title="Blog de Maná" href="/blog/feed.xml">\n',
  cuerpo: `
<section class="wrap rh sv-head">
<div class="rh-top mono" data-g="fade">${migas([['Maná', '/'], ['Blog']])}<span>${entradas.length} ${entradas.length === 1 ? 'nota' : 'notas'}</span></div>
<h1 class="d sv-title">${palabras('Antes de hacer tu web, leé esto')}</h1>
<div class="rh-foot"><p class="rh-lead" data-g="fade">Precios, presupuestos y Google explicados por quienes hacen las webs, y qué tiene que tener la tuya según tu rubro, con ejemplos que podés recorrer.</p></div>
</section>
${[['Guías', guias], ['Google, redes y WhatsApp', deServicio], ['Webs por rubro, explicadas', casos]].filter(([, l]) => l.length).map(([t, l], _, grupos) => `<section class="wrap sv-index bl-index" aria-label="${t}">
${grupos.length > 1 ? `<h2 class="d">${t}</h2>\n` : ''}<ol>${l.map((e) => `<li data-m="reveal"><a href="${e.ruta}"><span class="mono">${esc(e.tema)}</span><span class="sv-index-t"><b class="d">${esc(e.h1)}</b><span>${esc(e.bajada)}</span><small class="mono"><time datetime="${e.fecha}">${fechaLarga(e.fecha)}</time> · ${e.minutos} min</small></span><span class="arrow">${FLECHA_DIAG}</span></a></li>`).join('')}</ol>
</section>`).join('\n')}
${cierre('¿Tenés una duda sobre tu web? Preguntanos.', 'nose', 'Hola Maná, tengo una duda sobre mi web.')}`,
  schema: [{ '@type': 'Blog', '@id': `${SITIO}/blog/#blog`, name: 'Blog de Maná', url: `${SITIO}/blog/`, publisher: ORG, inLanguage: 'es-AR', blogPost: entradas.map((e) => ({ '@type': 'BlogPosting', headline: e.h1, url: SITIO + e.ruta, datePublished: e.fecha })) }, organizacion(), migasLd([['Maná', '/'], ['Blog', '/blog/']])],
}));

await escribir('blog/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Blog de Maná</title><link>${SITIO}/blog/</link><description>Precios, SEO y consejos para la web de tu empresa.</description><language>es-ar</language>
${entradas.map((e) => `<item><title>${esc(e.h1)}</title><link>${SITIO}${e.ruta}</link><guid>${SITIO}${e.ruta}</guid><pubDate>${new Date(`${e.fecha}T12:00:00Z`).toUTCString()}</pubDate><description>${esc(e.bajada)}</description></item>`).join('\n')}
</channel></rss>
`);

// Páginas de servicios o notas que ya no existen.
for (const [dir, vivos] of [['servicios', new Set(SERVICIOS.map((s) => s.slug))], ['blog', new Set(entradas.map((e) => e.slug))]]) {
  for (const d of await readdir(path.join(RAIZ, dir), { withFileTypes: true })) {
    if (d.isDirectory() && !vivos.has(d.name)) { await rm(path.join(RAIZ, dir, d.name), { recursive: true }); console.log(`Borrada: /${dir}/${d.name}/`); }
  }
}

// ---------- 404 ----------
await escribir('404.html', pagina({
  titulo: 'No encontramos esa página | Maná', descripcion: 'La dirección no existe o cambió.', ruta: '/404', noindex: true,
  cuerpo: `
<section class="wrap rh sv-head">
<div class="rh-top mono"><span>Error 404</span></div>
<h1 class="d sv-title">${palabras('Esa página no existe')}</h1>
<div class="rh-foot"><p class="rh-lead">Puede que el link esté mal escrito o que la hayamos movido. Seguí por acá:</p></div>
</section>
<nav class="wrap sv-otros" aria-label="Páginas principales"><ul><li><a href="/"><b class="d">Inicio</b><span>Quiénes somos y qué hacemos</span></a></li><li><a href="/servicios/"><b class="d">Servicios</b><span>Qué incluye cada uno</span></a></li><li><a href="/proyectos/"><b class="d">Proyectos</b><span>Las webs, con su ficha</span></a></li><li><a href="/blog/"><b class="d">Blog</b><span>Precios y consejos</span></a></li></ul></nav>
${cierre('¿Buscabas cotizar una web? Escribinos.', 'nose', 'Hola Maná, quiero cotizar una web.')}`,
}));

// ---------- Páginas hechas a mano ----------
const A_MANO = [
  ['index.html', 'home'], ['rubros/index.html', 'rubros'], ['rubros/rubro.html', 'rubros'],
  ...['aviso-legal', 'privacidad', 'cookies', 'arrepentimiento'].map((l) => [`legal/${l}/index.html`, '']),
];
for (const [rel, actual] of A_MANO) {
  const antes = await readFile(path.join(RAIZ, rel), 'utf8');
  const crlf = antes.includes('\r\n');
  const titulo = antes.match(/<title>([^<]*)<\/title>/)[1];
  const descripcion = antes.match(/<meta name="description" content="([^"]*)"/)[1];
  const ruta = `/${rel.replace(/index\.html$/, '')}`;
  const html = versionar(marcar(antes.replace(/\r\n/g, '\n'), {
    compartir: compartir({ ruta, titulo: sinEsc(titulo), descripcion: sinEsc(descripcion), ingles: !rel.startsWith('legal/') }),
    igposts: instagramHome(), contacto: contactoHome(),
    nav: nav({ actual }), ig: instagramCabecera(false), pie: pieEnlaces(), servicios: serviciosHome(), alrededor: alrededorHome(), faq: faqHome(), ld: ldHome(),
    blog: entradas[0] ? `<a class="ig-nota" href="${entradas[0].ruta}"><span class="mono">Del blog · ${esc(entradas[0].tema)}</span><b class="d">${esc(entradas[0].h1)}</b><span class="arrow">${FLECHA_DIAG}</span></a>` : '',
  }));
  const salida = crlf ? html.replace(/\n/g, '\r\n') : html;
  if (salida !== antes) await writeFile(path.join(RAIZ, rel), salida);
}

// ---------- Buscadores e IAs ----------
const hoy = [datos.actualizado, ...entradas.map((e) => e.actualizado || e.fecha)].sort().pop();
const urls = [
  { ruta: '/', mod: hoy, en: true }, { ruta: '/servicios/', mod: hoy }, ...SERVICIOS.map((s) => ({ ruta: `/servicios/${s.slug}/`, mod: hoy })),
  { ruta: '/blog/', mod: entradas[0] && entradas[0].fecha }, ...entradas.map((e) => ({ ruta: e.ruta, mod: e.actualizado || e.fecha })),
  { ruta: '/proyectos/', mod: datos.actualizado, en: true }, { ruta: '/rubros/', mod: datos.actualizado, en: true },
  ...proyectos.map((p) => ({ ruta: `/proyectos/${p.slug}/`, mod: p.fecha || datos.actualizado, en: true })),
];
const alternos = (r) => `<xhtml:link rel="alternate" hreflang="es" href="${SITIO}${r}"/><xhtml:link rel="alternate" hreflang="en" href="${SITIO}/en${r}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITIO}${r}"/>`;
await escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.flatMap((u) => (u.en ? [['', u], ['/en', u]] : [['', u]])).map(([pre, u]) => `<url><loc>${SITIO}${pre}${u.ruta}</loc>${u.mod ? `<lastmod>${u.mod}</lastmod>` : ''}${u.en ? alternos(u.ruta) : ''}</url>`).join('\n')}
</urlset>
`);

await escribir('robots.txt', `# Maná — buscadores e inteligencias artificiales son bienvenidos.
# Un resumen del estudio para modelos de lenguaje: ${SITIO}/llms.txt

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: ${SITIO}/sitemap.xml
`);

await escribir('llms.txt', `# Maná

> Maná es un estudio de diseño y desarrollo web de Argentina, formado por Santiago y Damián. Hace webs para empresas, rediseños, landing pages, tiendas online y plataformas a medida: es su servicio principal. Alrededor de la web, con un equipo especializado para cada uno y coordinados por ellos dos, ofrece gestión de redes sociales, contenido para redes, videos, bots de WhatsApp y la optimización del perfil de negocio en Google. Trabaja a distancia con empresas de Argentina, España y otros países, en español e inglés.

## Contacto

- WhatsApp: ${CONTACTO.whatsappTexto} (https://wa.me/${CONTACTO.whatsapp})
- Email: ${CONTACTO.email}
- Instagram: @${CONTACTO.instagram} (${CONTACTO.instagramUrl})
- Pedir cotización (formulario de 5 pasos): ${SITIO}/#hablemos
- Horario: lunes a viernes de 9 a 18 h de Argentina. Respuesta en menos de 24 horas hábiles.

## Cómo trabaja

- Cada trabajo se acuerda en una propuesta por escrito con alcance, precio, plazo y condiciones. No hay precios fijos publicados.
- La web se arma en una dirección de prueba y se publica cuando el cliente la aprueba.
- El dominio se registra siempre a nombre del cliente.
- Dos modalidades: pago único con transferencia del código, o desarrollo más abono mensual con hosting, cambios y soporte.
- Tecnologías habituales: Astro, Next.js, React y Supabase. Cobros con Mercado Pago.

## Servicios

${SERVICIOS.map((s) => `- [${s.es.nombre}](${SITIO}/servicios/${s.slug}/): ${s.es.resumen}`).join('\n')}

## Preguntas frecuentes

${FAQ.map((f) => `### ${f.es[0]}\n\n${f.es[1]}`).join('\n\n')}

## Blog

${entradas.map((e) => `- [${e.h1}](${SITIO}${e.ruta}): ${e.descripcion}`).join('\n')}

## Proyectos

${proyectos.map((p) => `- [${p.nombre}](${SITIO}/proyectos/${p.slug}/): ${[p.tipo, p.rubro].filter(Boolean).join(', ')}. ${p.resumen || ''}`).join('\n')}

## Opcional

- [Todos los proyectos](${SITIO}/proyectos/)
- [Rubros](${SITIO}/rubros/)
- [English version](${SITIO}/en/)
`);

console.log(`Listo: ${SERVICIOS.length} servicios, ${entradas.length} ${entradas.length === 1 ? 'nota' : 'notas'} de blog, sitemap (${urls.length} páginas en español), robots, llms.txt y ${A_MANO.length} páginas a mano al día.`);
