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
import { SITIO, CONTACTO, SALUDO, SERVICIOS, PLANES, FAQ, POSTEOS, wa, ruta as ir, rutaEn } from './datos.mjs';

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
// actual: 'plan' | 'servicios' | 'proyectos' | 'rubros' | 'blog' | 'home' | ''.
// En español el plan mensual va primero; en inglés va en el pie (es solo para Argentina) y en su lugar está el estudio.
export function nav({ en = false, actual = '' } = {}) {
  const pre = en ? '/en' : '';
  const home = actual === 'home';
  const items = [
    ...(en ? [] : [['plan', '/plan-mensual/', 'Plan mensual']]),
    ['servicios', ir('/servicios/', en), en ? 'Services' : 'Servicios'],
    ['proyectos', `${pre}/proyectos/`, en ? 'Projects' : 'Proyectos'],
    ['rubros', home ? '#rubros' : `${pre}/rubros/`, en ? 'Industries' : 'Rubros'],
    ...(en ? [['estudio', home ? '#estudio' : '/en/#estudio', 'Studio']] : [['blog', '/blog/', 'Blog']]),
  ];
  return `<nav aria-label="${en ? 'Main' : 'Principal'}" class="nav-links" data-g="nav" style="font-size: 15px; font-weight: 500">
${items.map(([k, href, t]) => `<a class="ulink" href="${href}"${k === actual ? ' aria-current="page"' : ''}>${t}</a>`).join('\n')}
</nav>`;
}
export const instagramCabecera = (en) => `<a class="hd-ig" data-g="nav" href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener" aria-label="${en ? `Maná on Instagram, @${CONTACTO.instagram}` : `Instagram de Maná, @${CONTACTO.instagram}`}">${ICO_IG}</a>`;

// ---------- Pie: servicios, páginas y contacto ----------
export const servicioUrl = (s, en = false) => ir(`/servicios/${s.slug}/`, en);
// La línea de abajo del pie, igual en todas las páginas (en las hechas a mano está escrita en el HTML).
export const FIRMA = { es: 'Maná — Web, Google y redes para negocios', en: 'Maná — Web design studio from Argentina' };
export function pieEnlaces({ en = false } = {}) {
  const pre = en ? '/en' : '';
  const li = (href, t) => `<li><a class="ulink" href="${href}">${esc(t)}</a></li>`;
  const servicios = (l) => l.map((s) => li(servicioUrl(s, en), s[en ? 'en' : 'es'].menu)).join('');
  const plan = [['/plan-mensual/', 'Plan mensual', 'Monthly plan (Argentina)'], ['/marketing-odontologico/', 'Marketing odontológico', 'Dental websites']]
    .map(([r, es, t]) => li(ir(r, en), en ? t : es)).join('');
  const sitio = [
    [`${pre}/proyectos/`, en ? 'Projects' : 'Proyectos'],
    [`${pre}/rubros/`, en ? 'Industries' : 'Rubros'],
    ...(en ? [] : [['/blog/', 'Blog']]),
    [`${pre}/#estudio`, en ? 'Studio' : 'Estudio'],
    [`${pre}/#preguntas`, en ? 'FAQ' : 'Preguntas frecuentes'],
  ].map(([h, t]) => `<li><a class="ulink" href="${h}">${t}</a></li>`).join('');
  return `<div class="ft">
<a class="ft-ig" href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener">${ICO_IG}<span><small>${en ? 'Follow us on Instagram' : 'Seguinos en Instagram'}</small><b class="d">@${CONTACTO.instagram}</b></span></a>
<nav class="ft-col" aria-label="${en ? 'Websites' : 'Tu web'}"><p class="mono">${en ? 'Websites' : 'Tu web'}</p><ul>${en ? '' : plan}${servicios(SERVICIOS.filter((s) => !s.grupo))}${en ? plan : ''}</ul></nav>
<nav class="ft-col" aria-label="${en ? 'Google, social and AI' : 'Google, redes y WhatsApp'}"><p class="mono">${en ? 'Google, social and AI' : 'Google, redes y WhatsApp'}</p><ul>${servicios(SERVICIOS.filter((s) => s.grupo))}</ul></nav>
<nav class="ft-col" aria-label="${en ? 'Site' : 'El sitio'}"><p class="mono">${en ? 'Site' : 'El sitio'}</p><ul>${sitio}</ul></nav>
<div class="ft-col"><p class="mono">${en ? 'Contact' : 'Contacto'}</p><ul><li><a class="ulink" href="${wa(SALUDO[en ? 'en' : 'es'])}" target="_blank" rel="noopener">WhatsApp <span style="white-space: nowrap">${CONTACTO.whatsappTexto}</span></a></li><li><a class="ulink" href="mailto:${CONTACTO.email}">${CONTACTO.email}</a></li><li><a class="ulink" href="${pre}/#contacto">${en ? 'Tell us about your project' : 'Contanos de tu negocio'}</a></li></ul></div>
</div>`;
}

// ---------- Home: servicios y preguntas ----------
// Solo los de la web: lo que la rodea va en su propio bloque (alrededorHome, en alrededor.mjs).
export function serviciosHome({ en = false } = {}) {
  return SERVICIOS.filter((s) => !s.grupo).map((s, i) => {
    const t = en ? s.en : s.es;
    const url = servicioUrl(s, en);
    const titulo = `<a href="${url}">${esc(t.nombre)}</a>`;
    const incluye = en ? 'What’s included' : 'Qué incluye';
    const link = `<span class="svc-acts"><a class="svc-cta" href="#contacto" data-hablemos="${s.hablemos}">${en ? 'Get a quote' : 'Pedir cotización'}<span aria-hidden="true">→</span></a><a class="ulink svc-more" href="${url}" aria-label="${incluye}: ${esc(t.nombre)}">${incluye}</a></span>`;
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
<li><a href="${wa(SALUDO[en ? 'en' : 'es'])}" target="_blank" rel="noopener"><small class="mono">WhatsApp</small><span>${CONTACTO.whatsappTexto}</span></a></li>
<li><a href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener"><small class="mono">Instagram</small><span>@${CONTACTO.instagram}</span></a></li>
<li><a href="mailto:${CONTACTO.email}"><small class="mono">Email</small><span>${CONTACTO.email}</span></a></li>
</ul>`;

// Preguntas con <details>: andan sin JavaScript y los buscadores leen la respuesta aunque esté cerrada.
export const preguntas = (items) => `<div class="faq">
${items.map(([q, a, mas], i) => `<details class="faq-i"${i === 0 ? ' open' : ''}><summary><h3 class="d">${esc(q)}</h3><span class="faq-x" aria-hidden="true"></span></summary><div class="faq-a"><p>${a}</p>${mas ? `<p><a class="ulink" href="${mas[0]}">${esc(mas[1])} →</a></p>` : ''}</div></details>`).join('\n')}
</div>`;
export const faqHome = ({ en = false } = {}) => preguntas(FAQ[en ? 'en' : 'es'].map(([q, a, mas]) => [q, esc(a), mas]));

// ---------- Datos para buscadores e IAs (schema.org) ----------
const sinHtml = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
export const ORG = { '@id': `${SITIO}/#mana` };
export const planResumen = (en = false) => (en
  ? 'A monthly fee that covers the website, Google Business Profile, reviews, an AI agent and social media, for businesses in Argentina. Three plans: Presence, Growth and Expansion.'
  : `Una cuota por mes que junta la web, el perfil de Google, las reseñas, un agente de IA y las redes, para negocios de Argentina. Tres planes: ${PLANES.map((p) => p.es.nombre).join(', ').replace(/, ([^,]+)$/, ' y $1')}.`);
export function organizacion({ en = false } = {}) {
  return {
    '@type': 'ProfessionalService',
    ...ORG,
    name: 'Maná',
    alternateName: ['Maná Estudio', 'Mana Estudio', 'manaestudio.ar'],
    url: `${SITIO}/`,
    slogan: en ? 'Get found, get chosen, get messages.' : 'Que te encuentren, te elijan y te escriban.',
    description: en
      ? 'Web design studio from Argentina: company websites, redesigns, landing pages, online stores and custom platforms, plus Google Business Profile, local SEO, reviews, ads, social media content and AI agents.'
      : 'Estudio de Argentina que hace webs y se ocupa de lo que las rodea: perfil de Google, SEO local, reseñas, redes sociales, anuncios y agentes de IA. Con un plan mensual que incluye la web, o la web sola.',
    knowsAbout: en
      ? ['Web design', 'Website redesign', 'Landing pages', 'Ecommerce development', 'Local SEO', 'Google Business Profile', 'Google reviews', 'Google Ads', 'Meta Ads', 'Social media content', 'AI chatbots', 'Dental website design']
      : ['Diseño web', 'Rediseño web', 'Landing pages', 'Tiendas online', 'SEO local', 'Perfil de negocio en Google', 'Reseñas de Google', 'Google Ads', 'Meta Ads', 'Gestión de redes sociales', 'Agentes de IA para WhatsApp', 'Marketing odontológico'],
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
      name: en ? 'Websites, Google, social media and AI agents' : 'Plan mensual y servicios de web, Google, redes y WhatsApp',
      itemListElement: [
        { '@type': 'Offer', areaServed: { '@type': 'Country', name: 'Argentina' }, itemOffered: { '@type': 'Service', name: en ? 'Monthly plan with the website included' : 'Plan mensual con la web incluida', description: planResumen(en), url: SITIO + ir('/plan-mensual/', en) } },
        ...SERVICIOS.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s[en ? 'en' : 'es'].nombre, description: s[en ? 'en' : 'es'].resumen, url: SITIO + servicioUrl(s, en) },
        })),
      ],
    },
  };
}
export const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: sinHtml(q), acceptedAnswer: { '@type': 'Answer', text: sinHtml(a) } })) });
export const migasLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITIO + ruta })) });
export const ld = (...nodos) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodos }).replace(/</g, '\\u003c')}</script>`;
export const ldHome = ({ en = false } = {}) => ld(
  organizacion({ en }),
  { '@type': 'WebSite', '@id': `${SITIO}/#web`, url: `${SITIO}/`, name: 'Maná', inLanguage: ['es-AR', 'en'], publisher: ORG },
  faqLd(FAQ[en ? 'en' : 'es']),
);

// ---------- Cabeza: dirección única, idiomas y tarjeta para compartir ----------
// `ruta` es la española (la inglesa sale de rutaEn, en datos.mjs). Con `ingles` la página existe en los dos idiomas.
export function compartir({ ruta, titulo, descripcion, en = false, ingles = false, imagen = en ? '/assets/img/marca/compartir-en.jpg' : '/assets/img/marca/compartir.jpg', tipo = 'website' }) {
  const enUrl = SITIO + rutaEn(ruta);
  const url = en ? enUrl : SITIO + ruta;
  return `<link rel="canonical" href="${esc(url)}">
${ingles ? `<link rel="alternate" hreflang="es" href="${esc(SITIO + ruta)}">
<link rel="alternate" hreflang="en" href="${esc(enUrl)}">
<link rel="alternate" hreflang="x-default" href="${esc(SITIO + ruta)}">
` : ''}<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:type" content="${tipo}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:site_name" content="Maná">
<meta property="og:locale" content="${en ? 'en_US' : 'es_AR'}">
${ingles ? `<meta property="og:locale:alternate" content="${en ? 'es_AR' : 'en_US'}">\n` : ''}<meta property="og:image" content="${esc(imagen.startsWith('/') ? SITIO + imagen : imagen)}">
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
