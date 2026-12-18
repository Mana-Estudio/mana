// Los servicios que rodean a la web (perfil de Google, SEO local, anuncios, redes, contenido, videos, reseñas y el
// agente, más la tienda): sus ilustraciones, el recorrido del cliente y el bloque de la home. Los datos están en datos.mjs (los servicios con
// `grupo: 'alrededor'`, `etapa` y `mockup`, y ETAPAS) y lo que dice cada página en servicios.mjs.
//
// Las ilustraciones son HTML y CSS (clases .ms- en styles.css): una maqueta por servicio, medida en em sobre un
// escenario de 40 × 30 em, así se ve igual en una tarjeta que en la portada de su página. No hay imágenes que mantener.
// Cada tarjeta y cada link lleva a la página del servicio, en el idioma de la página.

import { SERVICIOS, ETAPAS } from './datos.mjs';
import { esc, FLECHA_DIAG, servicioUrl } from './marco.mjs';

let EN = false;
const L = (es, en) => (EN ? en : es);
const tx = (s, k) => (EN ? s.en : s.es)[k];
export const ALREDEDOR = SERVICIOS.filter((s) => s.grupo === 'alrededor');
const etapa = (clave) => ETAPAS.find((e) => e.clave === clave);
const porSlug = (slug) => SERVICIOS.find((s) => s.slug === slug);
const destino = (s) => `href="${servicioUrl(s, EN)}"`;

// ---------- Íconos ----------
const ICONO = {
  google: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>',
  redes: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4M7.5 13.5h3M13.5 13.5h3M7.5 16.5h3"/>',
  contenido: '<rect x="8" y="3.5" width="12" height="15" rx="2.2"/><path d="M4.5 7.5v10.8A2.7 2.7 0 0 0 7.2 21H15"/>',
  videos: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M10.3 9.2v5.6l4.7-2.8z"/>',
  whatsapp: '<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z"/><path d="M8.6 11.5h.01M12 11.5h.01M15.4 11.5h.01"/>',
  tienda: '<path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18M6 6.3h.01M8.4 6.3h.01M7 12h6M7 15h10"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  agenda: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4M9 14.5l2 2 4-4"/>',
  campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  tel: '<path d="M6.6 3.5h2.6l1.5 4-2 1.4a10 10 0 0 0 6.4 6.4l1.4-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
  ruta: '<path d="M12 3l8 8-8 8-8-8z"/><path d="M10 13v-2h4l-1.5-1.5M14 11l-1.5 1.5"/>',
  globo: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  estrella: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  anuncio: '<path d="M4 10v4h3l7 4V6l-7 4z"/><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5"/>',
};
const ico = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONO[k]}</svg>`;
const ICONO_SERVICIO = { google: 'google', busqueda: 'lupa', anuncios: 'anuncio', resenas: 'estrella', redes: 'redes', contenido: 'contenido', videos: 'videos', whatsapp: 'whatsapp', tienda: 'tienda' };

// Los usa también herramientas/proyectos/posteos-servicios.mjs (los posteos de Instagram de cada servicio).
export { ico, ICONO_SERVICIO };

// ---------- Ilustraciones: una maqueta en HTML por servicio ----------
// Todo se mide en em sobre un escenario de 40 × 30 em (font-size en cqw): se ve igual en una tarjeta que en la portada.
function maqueta(tipo) {
  if (tipo === 'google') {
    return `<div class="ms ms--google">
<div class="ms-card ms-g-panel">
<div class="ms-g-map"><svg class="ms-g-roads" viewBox="0 0 220 100" preserveAspectRatio="none"><path d="M0 72C60 62 92 92 220 52"/><path d="M38 0L74 100"/><path d="M152 0C140 40 172 70 160 100"/><path d="M0 26L220 38"/></svg>
<i class="ms-g-pin" style="left:20%;top:62%"></i><i class="ms-g-pin" style="left:80%;top:22%"></i><i class="ms-g-pin" style="left:88%;top:70%"></i>
<span class="ms-g-me" style="left:52%;top:46%"><b>${ico('google', 14)}</b><em>${L('Tu negocio', 'Your business')}</em></span></div>
<div class="ms-g-info">
<p class="ms-g-name">${L('Tu negocio', 'Your business')}</p>
<p class="ms-g-rate"><span>${L('4,9', '4.9')}</span><span class="ms-stars"></span><span class="ms-mut">(128)</span></p>
<p class="ms-mut">${L('Estudio', 'Studio')} · <span class="ms-ok">${L('Abierto', 'Open')}</span> ${L('hasta las 19 h', 'until 7 pm')}</p>
<p class="ms-g-btns"><span>${ico('tel', 12)}${L('Llamar', 'Call')}</span><span>${ico('ruta', 12)}${L('Cómo llegar', 'Directions')}</span><span class="is-on">${ico('globo', 12)}${L('Sitio web', 'Website')}</span></p>
</div>
</div>
<div class="ms-card ms-g-review">
<span class="ms-stars"></span>
<p>${L('“Muy buena atención, lo recomiendo.”', '“Great service, highly recommend.”')}</p>
<p class="ms-g-reply"><b>${L('Respuesta del propietario', 'Response from the owner')}</b>${L('¡Gracias por elegirnos!', 'Thanks for choosing us!')}</p>
</div>
<div class="ms-card ms-g-stats">
<p class="ms-k">${L('Este mes', 'This month')}</p>
<p class="ms-bars"><span style="--v:.55"><i></i>${L('Llamadas', 'Calls')}</span><span style="--v:.82"><i></i>${L('Cómo llegar', 'Directions')}</span><span style="--v:.68"><i></i>${L('Visitas a la web', 'Website visits')}</span></p>
</div>
</div>`;
  }
  if (tipo === 'redes') {
    const colores = ['#56B3F2', '#1E5D8C', '#F2C9A7', '#9FD8C4', '#BDB4F0', '#F28B6D'];
    const celdas = [];
    for (let i = 0; i < 28; i++) {
      const semana = Math.floor(i / 7);
      const dia = i % 7;
      const post = [0, 2, 4].includes(dia) || (dia === 5 && semana % 2 === 1);
      const estado = semana < 2 || (semana === 2 && dia === 0) ? 'ok' : 'prog';
      celdas.push(post
        ? `<span class="ms-r-c is-${estado}"><i style="--c:${colores[(i * 7 + semana) % colores.length]}"></i></span>`
        : '<span class="ms-r-c"></span>');
    }
    const dias = EN ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    return `<div class="ms ms--redes">
<div class="ms-card ms-r-cal">
<p class="ms-r-head"><b>${L('Diciembre', 'December')}</b><span class="ms-r-nets"><i>Instagram</i><i>Facebook</i></span></p>
<p class="ms-r-days">${dias.map((d) => `<span>${d}</span>`).join('')}</p>
<p class="ms-r-grid">${celdas.join('')}</p>
<p class="ms-r-leg"><span><i class="is-ok"></i>${L('Publicado', 'Published')}</span><span><i></i>${L('Programado', 'Scheduled')}</span></p>
</div>
<div class="ms-card ms-r-dm">
<p class="ms-bub is-in">${L('¿Hacen envíos?', 'Do you ship?')}</p>
<p class="ms-bub is-out">${L('¡Sí, a todo el país! Te paso el link.', 'Yes, nationwide! Here’s the link.')}</p>
<p class="ms-mut ms-r-ok">${ico('check', 11)}${L('Respondido', 'Replied')}</p>
</div>
<div class="ms-card ms-r-rep">
<p class="ms-k">${L('Informe del mes', 'Monthly report')}</p>
<svg class="ms-spark" viewBox="0 0 100 36" preserveAspectRatio="none"><path class="a" d="M0 30L14 26L28 28L42 18L56 20L70 11L84 13L100 4V36H0z"/><path d="M0 30L14 26L28 28L42 18L56 20L70 11L84 13L100 4"/></svg>
<p class="ms-mut">${L('Consultas desde redes', 'Inquiries from social')}</p>
</div>
</div>`;
  }
  if (tipo === 'busqueda') {
    const res = (yo, t, u) => `<p class="ms-b-res${yo ? ' is-me' : ''}"><em>${u}</em><b>${t}</b><i></i><i></i></p>`;
    const paginas = EN ? ['Home', 'Implants', 'Orthodontics', 'Cleaning', 'Contact'] : ['Inicio', 'Implantes', 'Ortodoncia', 'Limpieza', 'Contacto'];
    return `<div class="ms ms--busqueda">
<div class="ms-card ms-b-win">
<p class="ms-b-q">${ico('lupa', 14)}<span>${L('ortodoncia en Caballito', 'orthodontist near me')}</span></p>
${res(0, L('Qué es la ortodoncia', 'What is orthodontics'), L('enciclopedia.com', 'encyclopedia.com'))}
${res(1, L('Ortodoncia en Caballito | Tu negocio', 'Orthodontics in your area | Your business'), L('tunegocio.com.ar › ortodoncia', 'yourbusiness.com › orthodontics'))}
${res(0, L('Guía de profesionales', 'Directory of professionals'), L('directorio.com', 'directory.com'))}
</div>
<div class="ms-card ms-b-pag">
<p class="ms-k">${L('Páginas de tu web', 'Pages on your site')}</p>
${paginas.map((p, i) => `<p class="ms-b-li${i === 2 ? ' is-on' : ''}"><i></i>${p}</p>`).join('')}
</div>
<p class="ms-chip ms-b-chip">${ico('check', 12)}${L('Una página por servicio', 'One page per service')}</p>
</div>`;
  }
  if (tipo === 'resenas') {
    // Un QR de mentira (no lleva a ningún lado): tres esquinas y un relleno parejo.
    const n = 13;
    const esquina = (x, y) => (x < 4 && y < 4) || (x > n - 5 && y < 4) || (x < 4 && y > n - 5);
    const puntos = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!esquina(x, y) && (x * 7 + y * 5 + x * y) % 3 === 0) puntos.push(`M${x} ${y}h1v1h-1z`);
    const ojo = (x, y) => `M${x} ${y}h3v3h-3z`;
    const qr = `<svg class="ms-q-qr" viewBox="0 0 ${n} ${n}" aria-hidden="true"><path d="${puntos.join('')}" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width=".9"><path d="${ojo(0.5, 0.5)}"/><path d="${ojo(n - 3.5, 0.5)}"/><path d="${ojo(0.5, n - 3.5)}"/></g></svg>`;
    return `<div class="ms ms--resenas">
<div class="ms-card ms-q-sign"><p class="ms-q-t">${L('¿Cómo te atendimos?', 'How did we do?')}</p>${qr}<p class="ms-q-s">${L('Escaneá y contalo en Google', 'Scan and tell us on Google')}</p></div>
<div class="ms-card ms-q-msg"><p class="ms-k">${L('Después de la visita', 'After the visit')}</p><p class="ms-bub is-out">${L('¡Gracias por venir! Si tenés un minuto, contá cómo te fue: g.page/tunegocio', 'Thanks for coming! If you have a minute, tell us how it went: g.page/yourbusiness')}</p></div>
<div class="ms-card ms-q-rev"><p class="ms-q-who"><i>${L('L', 'L')}</i><b>Laura</b><span class="ms-stars"></span></p><p>${L('“Me explicaron todo antes de empezar.”', '“They explained everything before starting.”')}</p><p class="ms-g-reply"><b>${L('Tu respuesta', 'Your reply')}</b>${L('¡Gracias, Laura! Te esperamos.', 'Thank you, Laura! See you soon.')}</p></div>
</div>`;
  }
  if (tipo === 'anuncios') {
    return `<div class="ms ms--anuncios">
<div class="ms-card ms-a-ad"><p class="ms-a-k">${L('Patrocinado', 'Sponsored')}</p><p class="ms-a-u">${L('tunegocio.com.ar', 'yourbusiness.com')}</p><p class="ms-a-t">${L('Aire acondicionado instalado en 48 h', 'Air conditioning installed in 48 h')}</p><p class="ms-mut">${L('Presupuesto por WhatsApp. Zona norte.', 'Quotes on WhatsApp. North side.')}</p></div>
<div class="ms-a-phone"><span class="ms-a-hero"></span><p class="ms-a-h">${L('Tu aire, instalado esta semana', 'Your AC, installed this week')}</p><i></i><i></i><span class="ms-a-btn">${L('Pedir presupuesto', 'Get a quote')}</span></div>
<div class="ms-card ms-a-stats"><p class="ms-k">${L('Consultas por campaña', 'Inquiries per campaign')}</p><p class="ms-bars"><span style="--v:.84"><i></i>${L('Google · Instalación', 'Google · Installation')}</span><span style="--v:.58"><i></i>${L('Instagram · Verano', 'Instagram · Summer')}</span><span style="--v:.34"><i></i>${L('Google · Service', 'Google · Repairs')}</span></p></div>
</div>`;
  }
  if (tipo === 'contenido') {
    return `<div class="ms ms--contenido">
<div class="ms-c-post ms-c-a"><span class="ms-c-obj"></span><span class="ms-c-tag">${L('Nuevo', 'New')}</span><span class="ms-c-name">${L('Colección de verano', 'Summer collection')}</span></div>
<div class="ms-c-post ms-c-b"><span class="ms-c-q">“</span><span class="ms-c-txt">${L('Lo simple, bien hecho.', 'Simple things, done well.')}</span><span class="ms-c-by">${L('Tu marca', 'Your brand')}</span></div>
<div class="ms-c-post ms-c-front"><span class="ms-c-n">1/5</span><span class="ms-c-h">${L('3 cosas para mirar antes de elegir', '3 things to check before you choose')}</span><span class="ms-c-swipe">${L('Deslizá', 'Swipe')}<svg viewBox="0 0 16 16" width="10" height="10" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="ms-c-dots"><i class="is-on"></i><i></i><i></i><i></i><i></i></span></div>
<div class="ms-card ms-c-cap"><i class="ms-c-av"></i><p><b>${L('tumarca', 'yourbrand')}</b> ${L('Guardalo para cuando lo necesites.', 'Save it for when you need it.')} <span class="ms-c-hash">${L('#tumarca #consejos', '#yourbrand #tips')}</span></p></div>
</div>`;
  }
  if (tipo === 'videos') {
    let onda = 'M0 10';
    for (let x = 2; x <= 120; x += 2) onda += `L${x} ${(10 + Math.sin(x * 0.55) * (3 + 5 * Math.abs(Math.sin(x * 0.07)))).toFixed(1)}`;
    return `<div class="ms ms--videos">
<div class="ms-v-phone">
<span class="ms-v-scene"><i class="ms-v-sun"></i><i class="ms-v-hill"></i><i class="ms-v-hill is-b"></i></span>
<span class="ms-v-sub">${L('Así quedó<br>la obra', 'How the<br>build turned out')}</span>
<span class="ms-v-side"><i></i><i></i><i></i></span>
<span class="ms-v-prog"><i></i></span>
</div>
<div class="ms-card ms-v-tl">
<p class="ms-v-tlh"><b>${L('Edición', 'Edit')}</b><span class="ms-mut">0:30</span></p>
<p class="ms-v-row"><span class="ms-v-lbl">Video</span><span class="ms-v-clips"><i style="--w:28%;--c:#1E5D8C"></i><i style="--w:40%;--c:#56B3F2"></i><i style="--w:32%;--c:#9FD8C4"></i></span></p>
<p class="ms-v-row"><span class="ms-v-lbl">${L('Texto', 'Text')}</span><span class="ms-v-clips is-sub"><i style="--w:21%"></i><i style="--w:27%"></i><i style="--w:23%"></i><i style="--w:19%"></i></span></p>
<p class="ms-v-row"><span class="ms-v-lbl">${L('Música', 'Music')}</span><span class="ms-v-wave"><svg viewBox="0 0 120 20" preserveAspectRatio="none"><path d="${onda}"/></svg></span></p>
<i class="ms-v-head"></i>
</div>
<p class="ms-v-formats"><span class="is-on">9:16</span><span>1:1</span><span>16:9</span></p>
</div>`;
  }
  if (tipo === 'whatsapp') {
    return `<div class="ms ms--whatsapp">
<div class="ms-card ms-w-chat">
<p class="ms-w-head"><i class="ms-w-av">${L('TN', 'YB')}</i><span><b>${L('Tu negocio', 'Your business')}</b><em>${L('en línea', 'online')}</em></span></p>
<div class="ms-w-body">
<p class="ms-bub is-in">${L('Hola, ¿tienen turno el jueves?', 'Hi, any appointments on Thursday?')}<time>22:47</time></p>
<p class="ms-bub is-out">${L('¡Hola! Sí: el jueves tengo 10:30 y 16:00. ¿Cuál te reservo?', 'Hi! Yes: on Thursday I have 10:30 am and 4 pm. Which one should I book?')}<time>22:47</time></p>
<p class="ms-w-quick"><span>${L('10:30', '10:30 am')}</span><span class="is-on">${L('16:00', '4 pm')}</span></p>
<p class="ms-bub is-out">${L('Listo, te espero el jueves a las 16:00. Te aviso el día antes.', 'Done, see you Thursday at 4 pm. I’ll remind you the day before.')}<time>22:48</time></p>
</div>
</div>
<p class="ms-chip ms-w-t1">${ico('reloj', 12)}${L('Responde a cualquier hora', 'Replies at any hour')}</p>
<div class="ms-card ms-w-t2">${ico('agenda', 16)}<p><b>${L('Turno agendado', 'Appointment booked')}</b><em>${L('Jueves · 16:00', 'Thursday · 4 pm')}</em></p></div>
</div>`;
  }
  if (tipo === 'tienda') {
    const precio = (es, en) => L(`$ ${es}`, `${en}`);
    const prods = [['#F2C9A7', 'is-mug'], ['#9FD8C4', 'is-can'], ['#BDB4F0', 'is-bag'], ['#56B3F2', 'is-mug']];
    return `<div class="ms ms--tienda">
<div class="ms-t-phone">
<p class="ms-t-head"><b>${L('Tu tienda', 'Your store')}</b><span class="ms-t-bag">${ico('tienda', 14)}<i>2</i></span></p>
<p class="ms-t-cats"><span class="is-on">${L('Todo', 'All')}</span><span>${L('Nuevos', 'New')}</span><span>${L('Ofertas', 'Sale')}</span></p>
<p class="ms-t-grid">${prods.map(([c, f], i) => `<span class="ms-t-prod"><i class="${f}" style="--c:${c}"></i><b></b><em>${[precio('24.900', '24.90'), precio('18.500', '18.50'), precio('31.200', '31.20'), precio('24.900', '24.90')][i]}</em></span>`).join('')}</p>
</div>
<div class="ms-card ms-t-cart">
<p class="ms-t-ch"><b>${L('Tu pedido', 'Your order')}</b><span class="ms-mut">${L('2 productos', '2 items')}</span></p>
<p class="ms-t-item"><i class="is-mug" style="--c:#F2C9A7"></i><span>${L('Taza de cerámica', 'Ceramic mug')}</span><em>${precio('24.900', '24.90')}</em></p>
<p class="ms-t-item"><i class="is-mug" style="--c:#56B3F2"></i><span>${L('Taza de cerámica', 'Ceramic mug')}</span><em>${precio('24.900', '24.90')}</em></p>
<p class="ms-t-tot"><span>Total</span><b>${precio('49.800', '49.80')}</b></p>
<p class="ms-t-pay">${(EN ? ['Card', 'Transfer', 'Wallet'] : ['Mercado Pago', 'Tarjeta', 'Transferencia']).map((p, i) => `<span${i === 0 ? ' class="is-on"' : ''}>${p}</span>`).join('')}</p>
<span class="ms-t-btn">${L('Pagar', 'Pay')}</span>
</div>
<div class="ms-card ms-t-toast">${ico('campana', 16)}<p><b>${L('Nuevo pedido #1043', 'New order #1043')}</b><em>${L('Hace 1 min', '1 min ago')}</em></p></div>
</div>`;
  }
  return '';
}

export function escenario(s, { en = false, clase = '' } = {}) {
  EN = en;
  return `<div class="ms-stage${clase ? ` ${clase}` : ''}" role="img" aria-label="${esc(tx(s, 'ilustracion'))}">${maqueta(s.mockup)}</div>`;
}

// ---------- El recorrido del cliente: cinco pasos, la web en el medio ----------
// actual: el slug de la página en la que está (se marca su paso; las páginas de la web marcan "Te eligen").
export function recorrido({ en = false, actual = '' } = {}) {
  EN = en;
  const aqui = porSlug(actual);
  const enWeb = !!aqui && !aqui.grupo && !aqui.etapa;
  const web = (slug, texto) => `<a class="jr-svc" ${destino(porSlug(slug))}${slug === actual ? ' aria-current="page"' : ''}>${texto}</a>`;
  const pasos = ETAPAS.map((e, k) => {
    const esWeb = e.clave === 'eligen';
    const servicios = SERVICIOS.filter((s) => s.etapa === e.clave);
    const icono = esWeb ? 'web' : ICONO_SERVICIO[(servicios[0] || {}).mockup] || 'web';
    const activo = (esWeb && enWeb) || (!!aqui && aqui.etapa === e.clave);
    const suyos = servicios.map((s) => `<a class="jr-svc" ${destino(s)}${s.slug === actual ? ' aria-current="page"' : ''}>${esc(tx(s, 'menu'))}</a>`).join('');
    const links = esWeb
      ? `<span class="jr-svc is-web">${L('Tu web', 'Your website')}</span>${web('diseno-web', L('Desde cero', 'From scratch'))}${web('rediseno-web', L('Mejorar la tuya', 'Improve yours'))}${suyos}`
      : suyos;
    return `<li class="jr-st${esWeb ? ' jr-web' : ''}${activo ? ' is-here' : ''}" style="--k:${k}">
<span class="jr-node" aria-hidden="true">${ico(icono, esWeb ? 26 : 20)}</span>
<span class="jr-step">${esc(L(e.nombre, e.en))}</span>
<span class="jr-svcs">${links}</span>
</li>`;
  }).join('\n');
  return `<div class="jr${aqui ? ' is-page' : ''}" data-m="reveal">
<div class="jr-top"><p class="jr-k mono">${L('El recorrido de tu cliente', 'Your client’s journey')}</p><p class="jr-note">${L('La web está en el medio. Antes te tienen que encontrar y después alguien tiene que contestar.', 'Your website is in the middle. Before it, people have to find you; after it, someone has to reply.')}</p></div>
<div class="jr-body">
<span class="jr-line" aria-hidden="true"><span class="jr-run"><b></b></span></span>
<ol class="jr-track" aria-label="${L('El recorrido de tu cliente, paso a paso', 'Your client’s journey, step by step')}">
${pasos}
</ol>
</div>
</div>`;
}

// ---------- Tarjeta de un servicio (home y /servicios/) ----------
export function tarjeta(s, { en = false } = {}) {
  EN = en;
  const e = etapa(s.etapa);
  return `<li><a class="card sx-card" ${destino(s)} data-m="card" data-cursor="${EN ? 'View service' : 'Ver servicio'}" draggable="false">
<span class="sx-shot" data-m="media">${escenario(s, { en })}</span>
<span class="sx-info"><span class="sx-t"><span class="sx-step mono">${esc(e ? L(e.nombre, e.en) : '')}</span><span class="d sx-name" data-m="title">${esc(tx(s, 'nombre'))}</span><span class="sx-desc">${esc(tx(s, 'corto') || tx(s, 'resumen'))}</span></span><span class="arrow sx-go" data-m="arrow">${FLECHA_DIAG}</span></span>
</a></li>`;
}
// Los que llevan tarjeta: los de alrededor y los de la web con ilustración (la tienda).
export const CON_TARJETA = () => [...ALREDEDOR, ...SERVICIOS.filter((s) => !s.grupo && s.mockup)];

// ---------- La home: los servicios que rodean a la web (entre <!-- marco:alrededor --> y <!-- /marco:alrededor -->) ----------
// La franja del recorrido va en el bloque del plan (home.mjs).
export function alrededorHome({ en = false } = {}) {
  EN = en;
  return `<div class="svh">
<div class="wrap svh-head">
<h2 class="d svh-title" data-m="reveal">${L('Lo que trae gente a tu web.', 'What brings people to your website.')}</h2>
<p class="svh-lead" data-m="reveal">${L('Google, reseñas, redes, anuncios y alguien que conteste. Es lo que el plan mensual suma a la web. Entrá a cada uno para ver qué incluye, cómo se hace y qué no prometemos.', 'Google, reviews, social media, ads and someone to reply. Open each one to see what it includes, how we do it and what we don’t promise.')}</p>
</div>
<div class="wrap">
<ul class="sx-grid">
${CON_TARJETA().map((s) => tarjeta(s, { en })).join('\n')}
</ul>
<p class="svh-all" data-m="reveal"><a class="ulink" href="${L('/servicios/', '/en/services/')}">${L('Ver todos los servicios, con lo que incluye cada uno', 'See every service and what it includes')}</a></p>
</div>
</div>`;
}
