// Los bloques de la home que cambian de un idioma al otro: la portada y lo que ofrecemos. En español se vende el plan
// mensual; en inglés, la web y lo que la rodea a distancia, porque el plan es solo para Argentina (datos.mjs: PLANES).
// Van entre <!-- marco:portada --> y <!-- marco:plan -->: los escriben generar.mjs (español) y traducir.mjs (inglés).
// Las tarjetas de los planes (`planes`) y las condiciones (`condiciones`) las usa también la página /plan-mensual/.

import { PLANES, PLAN, AGENTE_DONDE, SALUDO, wa, ruta } from './datos.mjs';
import { esc, FLECHA } from './marco.mjs';
import { recorrido } from './alrededor.mjs';

const ICO_WA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.2-1.5A9.93 9.93 0 1 0 12.04 2zm0 1.8a8.13 8.13 0 1 1-4.3 15.02l-.3-.19-3.06.88.9-2.97-.2-.31A8.12 8.12 0 0 1 12.04 3.8zM8.7 7.3c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.12.16 1.74 2.78 4.3 3.79 2.13.84 2.56.67 3.02.63.46-.04 1.49-.61 1.7-1.2.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.3-.25-.12-1.49-.73-1.72-.82-.23-.08-.4-.12-.56.13-.17.25-.65.82-.8.98-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25a7.6 7.6 0 0 1-1.4-1.74c-.14-.25-.01-.39.11-.51.12-.11.25-.3.38-.44.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.07-.12-.56-1.36-.78-1.86-.2-.48-.4-.42-.56-.42z"></path></svg>';

// ---------- Portada ----------
const MARCA = '<span data-g="mark" aria-hidden="true" style="position: absolute; z-index: -1; left: -0.02em; right: 0.22em; bottom: 0.08em; height: 0.3em; background: var(--mana)"></span>';
const linea = (t, marcada) => `<span style="display: block">${t.split(' ').map((w, i, l) => {
  const fin = marcada && i === l.length - 1;
  return `<span class="mask"><span data-g="word" style="display: inline-block${fin ? '; position: relative; isolation: isolate' : ''}">${esc(w)}${fin ? MARCA : ''}</span></span>`;
}).join(' ')}</span>`;

// `total` es la cantidad de proyectos (la pone generar.mjs, y la corrige el generador de proyectos).
export function portadaHome({ en = false, total = '' } = {}) {
  const t = en ? {
    kicker: 'Web design studio from Argentina',
    titulo: ['Get found.', 'Get chosen.', 'Get messages.'],
    lead: 'We design and build websites for companies in Argentina, Spain and abroad, and take care of what brings people to them: Google, reviews, ads, content and an AI agent that replies at any hour.',
    cta: 'Tell us about your project',
    datos: [['Reply', 'One business day'], ['Archive', `<span data-proyectos-total>${total}</span> projects`], ['You talk to', 'Santiago &amp; Damián']],
  } : {
    kicker: 'Diseño web, Google y redes para negocios',
    titulo: ['Que te encuentren,', 'te elijan', 'y te escriban.'],
    lead: 'Hacemos tu web, ordenamos tu Google, llevamos tus redes y ponemos un agente que contesta a cualquier hora. Todo en un plan por mes, con la web incluida. O solo la web, si es lo que necesitás.',
    cta: 'Pedí tu muestra',
    datos: [['Muestra', 'Antes de pagar'], ['Archivo', `<span data-proyectos-total>${total}</span> proyectos`], ['Respuesta', 'Menos de 24 h hábiles']],
  };
  return `<div class="hx-main">
<h1 id="hx-title" class="hx-h1">
<span data-g="fade" class="mono hx-kicker"><span class="hx-dot" aria-hidden="true"><span data-m="pulse"></span><span></span></span><span>${esc(t.kicker)}</span></span>
<span class="d hx-title hx-title--tres">
${t.titulo.map((l, i) => linea(l, i === t.titulo.length - 1)).join('\n')}
</span>
</h1>
<p data-g="fade" class="hx-lead">${esc(t.lead)}</p>
<div data-g="fade" class="hx-ctas">
<a href="#contacto" class="btn hx-cta" data-m="magnet">${esc(t.cta)}<span class="bi">${FLECHA}</span></a>
<a href="${wa(SALUDO[en ? 'en' : 'es'])}" class="hx-wa" target="_blank" rel="noopener">${ICO_WA}WhatsApp</a>
</div>
</div>
<dl class="hx-stats">
${t.datos.map(([k, v]) => `<div data-g="fade"><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('\n')}
</dl>`;
}

// ---------- Tarjetas ----------
// Una tarjeta por opción: los tres planes o, en la home en inglés, las tres formas de trabajar. Con `top` va en oscuro.
const tarjetas = (lista, nivel = 3) => `<ul class="pn-grid">
${lista.map((c) => `<li class="pn-card${c.top ? ' is-top' : ''}" data-m="reveal">
${c.tag ? `<p class="pn-tag mono">${esc(c.tag)}</p>` : ''}
<h${nivel} class="d pn-name">${esc(c.nombre)}</h${nivel}>
<p class="pn-for">${esc(c.para)}</p>
<ul class="pn-list">${c.incluye.map((x, i) => `<li${c.suma && i === 0 ? ' class="is-base"' : ''}>${esc(x)}</li>`).join('')}</ul>
<p class="pn-acts"><a class="pn-cta" href="${c.href}" data-hablemos="${c.form}">${esc(c.cta)}<span aria-hidden="true">→</span></a>${c.mas ? `<a class="pn-mas" href="${c.mas[0]}">${esc(c.mas[1])}</a>` : ''}</p>
</li>`).join('\n')}
</ul>`;
export function planes({ en = false, nivel = 3 } = {}) {
  return tarjetas(PLANES.map((p) => ({
    ...p[en ? 'en' : 'es'], top: p.destacado, suma: p.id !== 'presencia', form: 'plan',
    tag: p.destacado ? (en ? 'The one we recommend' : 'El que recomendamos') : '',
    cta: en ? 'Ask for your preview' : 'Pedí tu muestra', href: en ? '/en/#contacto' : '/#contacto',
  })), nivel);
}

// Las condiciones que se preguntan siempre, en cuatro datos.
const datos = (l) => `<dl class="pn-facts" data-m="reveal">${l.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
export const condiciones = ({ en = false } = {}) => datos(en ? [
  [`Website live in ${PLAN.diasWeb} business days`, 'Counted from the day you send us all the material. If we miss it, you don’t pay the second month.'],
  [`${PLAN.meses} months, then month to month`, 'That’s what lets us include the website in the fee. Prefer no commitment? Pay for the website upfront.'],
  [`At ${PLAN.salida} days, the numbers`, 'We compare inquiries, calls and reviews with the ones from day one, and you decide how to go on.'],
  ['Everything in your name', `The domain, the Google profile and the social accounts, from day one. The website, at ${PLAN.meses} months.`],
] : [
  [`La web, en ${PLAN.diasWeb} días hábiles`, 'Se cuentan desde que nos pasás todo el material. Si no llegamos, el segundo mes no lo pagás.'],
  [`${PLAN.meses} meses, después mes a mes`, 'Es lo que permite incluir la web en la cuota. ¿Sin permanencia? Pagás la web al empezar.'],
  [`A los ${PLAN.salida} días, los números`, 'Comparamos consultas, llamadas y reseñas con las del primer día, y decidís cómo seguir.'],
  ['Todo a tu nombre', `El dominio, el perfil de Google y las redes, desde el primer día. La web, a los ${PLAN.meses} meses.`],
]);

// ---------- Lo que ofrecemos (la sección 01 de la home) ----------
const boton = (texto, preset) => `<a href="#contacto" class="btn sv-btn" data-m="magnet" data-hablemos="${preset}">${esc(texto)}<span class="bi">${FLECHA}</span></a>`;
export function planHome({ en = false } = {}) {
  if (en) {
    const ir = (r) => ruta(r, true);
    return `<div class="wrap">
<div class="pn-head" data-m="reveal">
<p class="mono lbl">(01) What we do</p>
<h2 class="d pn-title" id="pn-title">A website, and people who reach it.</h2>
<p class="pn-lead">A good website is worth little if nobody finds it, or if whoever writes gets no answer. We build it, and we take care of what comes before and after. All of it remotely, in English and Spanish.</p>
</div>
${recorrido({ en: true })}
${tarjetas([
    { nombre: 'A new website', para: 'For companies without a website, or with one that isn’t really theirs.', cta: 'Get a quote', form: 'cero', href: '#contacto', mas: [ir('/servicios/diseno-web/'), 'What’s included'],
      incluye: ['Structure and copy written by us, in English, Spanish or both', 'Your own design and code, no templates', 'Designed for the phone first', 'Inquiries straight to your WhatsApp or inbox', 'Titles, speed and search data ready for Google'] },
    { nombre: 'A better website', tag: 'If you already have one', top: true, para: 'For companies whose website is there but doesn’t bring in work.', cta: 'Send us your website', form: 'rediseno', href: '#contacto', mas: [ir('/servicios/rediseno-web/'), 'What’s included'],
      incluye: ['A review of what’s holding inquiries back', 'What’s worth keeping and what isn’t, in writing', 'The new one built at a test address while yours stays online', 'Old addresses redirected, so you keep your Google visits', 'Published only once you approve it'] },
    { nombre: 'More people reaching it', para: 'For websites that are live but quiet.', cta: 'Ask us', form: 'nose', href: '#contacto', mas: [ir('/servicios/'), 'All services'],
      incluye: ['Google Business Profile in order and kept current', 'One page per service and per area, for local searches', 'Google and Meta ads, each with its own landing page', 'Posts, carousels and short videos from your material', 'An AI agent that answers on your website at any hour'] },
  ])}
${datos([
    ['We work remotely', 'From Argentina (UTC−3), over WhatsApp, email and video calls. Our day overlaps with the Americas and with Europe’s mornings.'],
    ['Everything in writing', 'Scope, price, timeline and who owns what, before we start.'],
    ['The domain is yours', 'It’s always registered in your name. The website is yours once it’s paid for.'],
    ['No promises we can’t keep', 'Nobody can guarantee the first spot on Google. We commit to the work, the dates and showing you the numbers.'],
  ])}
<p class="pn-note" data-m="reveal"><b>Is your business in Argentina?</b> There’s a monthly plan with the website, Google, reviews, social media and the AI agent in one fee. <a class="ulink" href="${ir('/plan-mensual/')}">See the monthly plan</a></p>
</div>`;
  }
  return `<div class="wrap">
<div class="pn-head" data-m="reveal">
<p class="mono lbl">(01) El plan mensual</p>
<h2 class="d pn-title" id="pn-title">Un plan por mes, con la web incluida.</h2>
<p class="pn-lead">Te recomiendan, te buscan y no encuentran nada. Escriben a las diez de la noche y nadie contesta. Las redes quedan para después. Nos ocupamos de todo eso, todos los meses y en una sola cuota.</p>
</div>
${recorrido()}
${planes()}
${condiciones()}
<div class="pn-end" data-m="reveal">
<div class="sv-acts">${boton('Pedí tu muestra', 'plan')}<a class="ulink sv-wa" href="/plan-mensual/">Cómo funciona el plan, paso a paso</a></div>
<p class="pn-note">${esc(AGENTE_DONDE.es)} El plan es para negocios de Argentina, porque vamos a tu local a sacar las fotos y los videos.</p>
</div>
</div>`;
}

// ---------- /rubros/: las webs que ya hicimos, por rubro ----------
// La lista de esa página la arma el navegador: esta va en <noscript>, para los buscadores y las IA que no corren JavaScript.
// Lo único que se ve siempre es la nota de abajo.
export function porRubro({ en = false, proyectos = [] } = {}) {
  const tx = (p, k) => (en && p.en && p.en[k]) || p[k];
  const grupos = new Map();
  for (const p of proyectos) if (p.rubro) grupos.set(p.rubro, [...(grupos.get(p.rubro) || []), p]);
  const pre = en ? '/en' : '';
  const items = [...grupos.values()].filter((l) => l.length > 1).sort((a, b) => b.length - a.length).map((l) => `<li><h3 class="d">${esc(tx(l[0], 'rubro'))}</h3><p>${l.slice(0, 6).map((p) => `<a class="ulink" href="${pre}/proyectos/${p.slug}/">${esc(p.nombre)}</a>`).join(', ')}${l.length > 6 ? (en ? ` and ${l.length - 6} more` : ` y ${l.length - 6} más`) : ''}.</p></li>`).join('\n');
  return `<section class="wrap pr">
<noscript>
<div class="sv-h2"><h2 class="d" id="pr-t">${en ? 'Websites we’ve made, by industry' : 'Webs que ya hicimos, por rubro'}</h2><a class="ulink" href="${pre}/proyectos/">${en ? `See all ${proyectos.length} projects →` : `Ver los ${proyectos.length} proyectos →`}</a></div>
<ul class="pr-grid">
${items}
</ul>
</noscript>
<p class="pn-note">${en
    ? `Is it a dental practice? We have a page on <a class="ulink" href="${ruta('/marketing-odontologico/', true)}">dental website design</a>. If your industry isn’t here, tell us about it: we build websites from scratch too.`
    : `¿Tenés un consultorio odontológico? Te contamos cómo trabajamos en <a class="ulink" href="/marketing-odontologico/">marketing odontológico</a>. Y si tu rubro no está, escribinos igual: lo que cambia es la web, no cómo trabajamos.`}</p>
</section>`;
}
