// El marco de todas las páginas: menú, pie, scripts, tarjeta para compartir y datos para buscadores (JSON-LD).
// Lo usan los tres generadores: herramientas/sitio/generar.mjs (servicios, blog y las páginas a mano),
// herramientas/proyectos/generar.mjs (proyectos) y scripts/traducir.mjs (inglés).
//
// En las páginas hechas a mano (index.html, rubros/, legal/) cada parte va entre marcas: <!-- marco:nav --> …
// <!-- /marco:nav -->. Lo de adentro se reescribe solo: no se edita a mano.

import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITIO, CONTACTO, SERVICIOS, FAQ, POSTEOS, wa } from './datos.mjs';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// CSS y JS con ?v=<huella>: el dominio guarda los assets 4 horas en el navegador. Cambia el archivo, cambia la dirección.
const huellas = new Map();
export function asset(a) {
  if (!huellas.has(a)) {
    // Sin \r: la misma huella en Windows y en el servidor.
    const b = readFileSync(path.join(RAIZ, 'assets', a), 'utf8').replace(/\r\n/g, '\n');
    huellas.set(a, createHash('sha1').update(b).digest('hex').slice(0, 10));
  }
  return `/assets/${a}?v=${huellas.get(a)}`;
}
export const versionar = (html) => html.replace(/(["'])\/assets\/((?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=\w+)?\1/g, (m, q, a) => `${q}${asset(a)}${q}`);

const ICO_IG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"></rect><circle cx="12" cy="12" r="4.1"></circle><path d="M17.2 6.8h.01" stroke-width="2.4"></path></svg>';
export const FLECHA = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
export const FLECHA_DIAG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

// ---------- Menú ----------
// actual: 'servicios' | 'proyectos' | 'rubros' | 'blog' | 'home' | ''.
export function nav({ en = false, actual = '' } = {}) {
  const pre = en ? '/en' : '';
  const home = actual === 'home';
  const items = [
    ['servicios', en ? (home ? '#servicios' : '/en/#servicios') : '/servicios/', en ? 'Services' : 'Servicios'],
    ['proyectos', `${pre}/proyectos/`, en ? 'Projects' : 'Proyectos'],
    ['rubros', home ? '#rubros' : `${pre}/rubros/`, en ? 'Industries' : 'Rubros'],
    ...(en ? [] : [['blog', '/blog/', 'Blog']]),
    ['estudio', home ? '#estudio' : `${pre}/#estudio`, en ? 'Studio' : 'Estudio'],
  ];
  return `<nav aria-label="${en ? 'Main' : 'Principal'}" class="nav-links" data-g="nav" style="font-size: 15px; font-weight: 500">
${items.map(([k, href, t]) => `<a class="ulink" href="${href}"${k === actual ? ' aria-current="page"' : ''}>${t}</a>`).join('\n')}
</nav>`;
}
export const instagramCabecera = (en) => `<a class="hd-ig" data-g="nav" href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener" aria-label="${en ? `Maná on Instagram, @${CONTACTO.instagram}` : `Instagram de Maná, @${CONTACTO.instagram}`}">${ICO_IG}</a>`;

// ---------- Pie: servicios, páginas y contacto ----------
export function pieEnlaces({ en = false } = {}) {
  const pre = en ? '/en' : '';
  const servicios = SERVICIOS.map((s) => (en
    ? `<li><a class="ulink" href="/en/#contacto" data-hablemos="${s.hablemos}">${esc(s.en.menu)}</a></li>`
    : `<li><a class="ulink" href="/servicios/${s.slug}/">${esc(s.es.menu)}</a></li>`)).join('');
  const sitio = [
    [`${pre}/proyectos/`, en ? 'Projects' : 'Proyectos'],
    [`${pre}/rubros/`, en ? 'Industries' : 'Rubros'],
    ...(en ? [] : [['/blog/', 'Blog']]),
    [`${pre}/#estudio`, en ? 'Studio' : 'Estudio'],
    [`${pre}/#preguntas`, en ? 'FAQ' : 'Preguntas frecuentes'],
  ].map(([h, t]) => `<li><a class="ulink" href="${h}">${t}</a></li>`).join('');
  return `<div class="ft">
<a class="ft-ig" href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener">${ICO_IG}<span><small>${en ? 'Follow us on Instagram' : 'Seguinos en Instagram'}</small><b class="d">@${CONTACTO.instagram}</b></span></a>
<nav class="ft-col" aria-label="${en ? 'Services' : 'Servicios'}"><p class="mono">${en ? 'Services' : 'Servicios'}</p><ul>${servicios}</ul></nav>
<nav class="ft-col" aria-label="${en ? 'Site' : 'El sitio'}"><p class="mono">${en ? 'Site' : 'El sitio'}</p><ul>${sitio}</ul></nav>
<div class="ft-col"><p class="mono">${en ? 'Contact' : 'Contacto'}</p><ul><li><a class="ulink" href="${wa(en ? 'Hi Maná, I’d like a quote for a website.' : 'Hola Maná, quiero cotizar una web.')}" target="_blank" rel="noopener">WhatsApp ${CONTACTO.whatsappTexto}</a></li><li><a class="ulink" href="mailto:${CONTACTO.email}">${CONTACTO.email}</a></li><li><a class="ulink" href="${pre}/#contacto">${en ? 'Get a quote' : 'Pedir cotización'}</a></li></ul></div>
</div>`;
}

// ---------- Home: servicios y preguntas ----------
// Solo los de la web: lo que la rodea va en su propio bloque (alrededorHome, en alrededor.mjs).
export function serviciosHome({ en = false } = {}) {
  return SERVICIOS.filter((s) => !s.grupo).map((s, i) => {
    const t = en ? s.en : s.es;
    const titulo = en ? esc(t.nombre) : `<a href="/servicios/${s.slug}/">${esc(t.nombre)}</a>`;
    const link = en
      ? `<a class="svc-cta" href="#contacto" data-hablemos="${s.hablemos}">Get a quote<span aria-hidden="true">→</span></a>`
      : `<span class="svc-acts"><a class="svc-cta" href="#contacto" data-hablemos="${s.hablemos}">Pedir cotización<span aria-hidden="true">→</span></a><a class="ulink svc-more" href="/servicios/${s.slug}/" aria-label="Qué incluye: ${esc(t.nombre)}">Qué incluye</a></span>`;
    return `<div class="svc" style="display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 8px 16px; padding: 28px 16px; border-bottom: 1px solid #E3E7EC">
<span class="mono" style="padding-top: 10px; font-size: 13px; color: #5A6472">${String(i + 1).padStart(2, '0')}</span>
<div style="display: flex; flex-direction: column; gap: 12px">
<h3 class="d" style="margin: 0; font-size: clamp(28px, 2.6vw, 38px); line-height: 1.05; font-weight: 500; letter-spacing: -0.035em">${titulo}</h3>
<p style="margin: 0; max-width: 520px; font-size: 17px; line-height: 1.6; color: #3D4550; text-wrap: pretty">${esc(t.resumen)}</p>
${link}
</div>
</div>`;
  }).join('\n');
}

// Instagram: los posteos elegidos (datos.mjs) y el link al perfil.
export const instagramHome = ({ en = false } = {}) => `<ul class="ig-grid">
${POSTEOS.map((p) => `<li><a href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener" aria-label="${en ? 'See it on Instagram' : 'Ver en Instagram'}, @${CONTACTO.instagram}"><img src="/assets/img/marca/ig-${p.slug}.webp" alt="${esc(en ? p.en : p.es)}" width="720" height="900" loading="lazy" decoding="async"></a></li>`).join('\n')}
</ul>`;

// Los datos de contacto de la sección «Hablemos».
export const contactoHome = ({ en = false } = {}) => `<ul class="ct-vias">
<li><a href="${wa(en ? 'Hi Maná, I’d like a quote for a website.' : 'Hola Maná, quiero cotizar una web.')}" target="_blank" rel="noopener"><small class="mono">WhatsApp</small><span>${CONTACTO.whatsappTexto}</span></a></li>
<li><a href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener"><small class="mono">Instagram</small><span>@${CONTACTO.instagram}</span></a></li>
<li><a href="mailto:${CONTACTO.email}"><small class="mono">Email</small><span>${CONTACTO.email}</span></a></li>
</ul>`;

// Preguntas con <details>: andan sin JavaScript y los buscadores leen la respuesta aunque esté cerrada.
export const preguntas = (items) => `<div class="faq">
${items.map(([q, a, mas], i) => `<details class="faq-i"${i === 0 ? ' open' : ''}><summary><h3 class="d">${esc(q)}</h3><span class="faq-x" aria-hidden="true"></span></summary><div class="faq-a"><p>${a}</p>${mas ? `<p><a class="ulink" href="${mas[0]}">${esc(mas[1])} →</a></p>` : ''}</div></details>`).join('\n')}
</div>`;
export const faqHome = ({ en = false } = {}) => preguntas(FAQ.map((f) => [f[en ? 'en' : 'es'][0], esc(f[en ? 'en' : 'es'][1]), en ? null : f.mas]));

// ---------- Datos para buscadores e IAs (schema.org) ----------
const sinHtml = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
export const ORG = { '@id': `${SITIO}/#mana` };
export function organizacion({ en = false } = {}) {
  return {
    '@type': 'ProfessionalService',
    ...ORG,
    name: 'Maná',
    alternateName: ['Maná Estudio', 'Mana Estudio', 'manaestudio.ar'],
    url: `${SITIO}/`,
    description: en
      ? 'Web design and development studio from Argentina: company websites, redesigns, landing pages, online stores and custom platforms.'
      : 'Estudio de diseño y desarrollo web de Argentina: webs para empresas, rediseños, landing pages, tiendas online y plataformas a medida.',
    logo: `${SITIO}/assets/img/marca/logo-512.png`,
    image: `${SITIO}/assets/img/marca/compartir.jpg`,
    email: CONTACTO.email,
    telephone: `+${CONTACTO.whatsapp}`,
    sameAs: [CONTACTO.instagramUrl],
    address: { '@type': 'PostalAddress', addressCountry: 'AR' },
    areaServed: ['Argentina', 'España'].map((name) => ({ '@type': 'Country', name })),
    knowsLanguage: ['es', 'en'],
    founder: ['Santiago', 'Damián'].map((name) => ({ '@type': 'Person', name, worksFor: ORG })),
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: `+${CONTACTO.whatsapp}`, email: CONTACTO.email, url: `${SITIO}${en ? '/en/' : '/'}#contacto`, availableLanguage: ['es', 'en'] },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: en ? 'Web design and development services' : 'Servicios de diseño y desarrollo web',
      itemListElement: SERVICIOS.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s[en ? 'en' : 'es'].nombre, description: s[en ? 'en' : 'es'].resumen, ...(en ? {} : { url: `${SITIO}/servicios/${s.slug}/` }) },
      })),
    },
  };
}
export const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: sinHtml(q), acceptedAnswer: { '@type': 'Answer', text: sinHtml(a) } })) });
export const migasLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITIO + ruta })) });
export const ld = (...nodos) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodos }).replace(/</g, '\\u003c')}</script>`;
export const ldHome = ({ en = false } = {}) => ld(
  organizacion({ en }),
  { '@type': 'WebSite', '@id': `${SITIO}/#web`, url: `${SITIO}/`, name: 'Maná', inLanguage: ['es-AR', 'en'], publisher: ORG },
  faqLd(FAQ.map((f) => f[en ? 'en' : 'es'])),
);

// ---------- Cabeza: dirección única, idiomas y tarjeta para compartir ----------
// `ruta` es la española. Con `ingles` la página existe en los dos idiomas.
export function compartir({ ruta, titulo, descripcion, en = false, ingles = false, imagen = '/assets/img/marca/compartir.jpg', tipo = 'website' }) {
  const url = SITIO + (en ? '/en' : '') + ruta;
  return `<link rel="canonical" href="${esc(url)}">
${ingles ? `<link rel="alternate" hreflang="es" href="${esc(SITIO + ruta)}">
<link rel="alternate" hreflang="en" href="${esc(`${SITIO}/en${ruta}`)}">
<link rel="alternate" hreflang="x-default" href="${esc(SITIO + ruta)}">
` : ''}<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:type" content="${tipo}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:site_name" content="Maná">
<meta property="og:locale" content="${en ? 'en_US' : 'es_AR'}">
<meta property="og:image" content="${esc(imagen.startsWith('/') ? SITIO + imagen : imagen)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/marca/apple-touch-icon.png">`;
}

// Reescribe lo que va entre <!-- marco:x --> y <!-- /marco:x -->.
export function marcar(html, partes) {
  let out = html;
  for (const [k, v] of Object.entries(partes)) {
    const re = new RegExp(`(<!-- marco:${k} -->)[\\s\\S]*?(<!-- /marco:${k} -->)`, 'g');
    out = out.replace(re, (m, a, b) => `${a}\n${v}\n${b}`);
  }
  return out;
}
