// Las piezas visuales de las páginas de servicio: cifras públicas con su fuente, antes y después, comparaciones, el
// informe de ejemplo, piezas reales y garantías. Se usan desde un bloque de servicios.mjs o servicios.en.mjs con `visual`:
//   { h, p, visual: { tipo: 'cifras' | 'antes-despues' | 'compara' | 'informe' | 'piezas' | 'garantias' | 'veces' |
//     'horas' | 'antes-real' | 'motivos', ... }, cta }
// Un bloque con visual ocupa todo el ancho: el título y el texto arriba, como los demás, y la pieza debajo.
// visual(v, en) arma la pieza en el idioma de la página: lo que viene en `v` ya está escrito en ese idioma; lo fijo de
// cada pieza (maquetas, etiquetas, fuente) sale de L(es, en).
//
// Reglas (cerebro, «Esencial»): nada inventado. Las cifras son públicas y llevan la fuente enlazada; los antes y
// después y los informes son ejemplos y lo dicen en la misma pieza, no en una nota aparte. Sin JS se ve todo: la
// animación (micro.js, [data-viz]) solo arranca desde el estado final ya dibujado.
// Clases .vz- en styles.css. Todo se mide en em, así cada maqueta escala con su contenedor.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { esc, RAIZ } from './marco.mjs';
import { ico } from './alrededor.mjs';

let EN = false;
const L = (es, en) => (EN ? en : es);

const FLECHA_ABAJO = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';
const ICO_NO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 12h10"/></svg>';
const fuentesDe = (fuentes) => `<p class="vz-src">${fuentes.length > 1 ? L('Fuentes', 'Sources') : L('Fuente', 'Source')}: ${fuentes.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</p>`;

// ---------- Cifras: de cada 100, cuántos (gráfico de unidades) ----------
// items: [{ valor: '88,2 %', de100: 88, texto: 'de los adultos en Argentina usa Instagram', aria }]; fuentes: [[texto, url]]
function cifras({ items, fuentes, lectura }) {
  const grilla = (n) => Array.from({ length: 100 }, (_, i) => (i < n ? '<i class="on"></i>' : '<i></i>')).join('');
  return `<div class="vz-cifras" data-viz>
<ul class="vz-wf-list">
${items.map((it) => `<li class="vz-wf">
<div class="vz-wf-grid" role="img" aria-label="${esc(it.aria)}">${grilla(it.de100)}</div>
<p class="vz-wf-cap"><b class="d">${esc(it.valor)}</b><span>${esc(it.texto)}</span></p>
</li>`).join('\n')}
</ul>
${lectura ? `<p class="vz-lectura d">${esc(lectura)}</p>` : ''}
${fuentesDe(fuentes)}
</div>`;
}

// ---------- Antes y después: maquetas por servicio ----------
const marca = (n) => `<span class="vz-n" aria-hidden="true">${n}</span>`;
// Estrellas: s es la parte llena (1 = cinco estrellas).
const estrellas = (s = 1) => `<span class="vz-stars" style="--s:${s}"></span>`;
// El pie de cada pantalla: lo que cambió, en rojo antes y en verde después.
const pie = (despues, texto) => `<p class="vz-pie${despues ? ' is-ok' : ''}">${texto}</p>`;
// El negocio de ejemplo, en cada idioma.
const N = () => ({
  nombre: L('Tu Consultorio', 'Your Clinic'), usuario: L('tuconsultorio', 'yourclinic'), dominio: L('tuconsultorio.com.ar', 'yourclinic.com'),
  direccion: L('Av. Rivadavia 5200, Caballito.', '120 Main Street, Downtown.'), zona: L('Caballito', 'downtown'),
});
const nota = (n) => (EN ? n.replace(',', '.') : n);

function instagram(despues) {
  const n = N();
  const cel = (clase, txt = '') => `<span class="vz-ig-t ${clase}">${txt ? `<em>${txt}</em>` : ''}</span>`;
  const st = (p, s, g) => `<p class="vz-ig-st"><span><b>${p}</b>${L('publicaciones', 'posts')}</span><span><b>${s}</b>${L('seguidores', 'followers')}</span><span><b>${g}</b>${L('seguidos', 'following')}</span></p>`;
  if (!despues) {
    const antes = [cel('t-gris'), cel('t-amar', L('FELIZ DÍA', 'HAPPY DAY')), cel('t-vacia'), cel('t-foto'), cel('t-rosa', 'PROMO'), cel('t-foto2')];
    return `<div class="vz-ig is-antes">
<p class="vz-ig-bar"><b>${n.usuario}</b></p>
<div class="vz-ig-top"><span class="vz-ig-av is-gris"></span>${st(38, 212, 180)}</div>
<div class="vz-ig-bio"><p><b>${n.nombre}</b></p><p>${L('Bienvenidos!! Consultas x privado', 'Welcome!! DM for info')}</p></div>
<p class="vz-ig-btns"><span>${L('Seguir', 'Follow')}</span><span>${L('Mensaje', 'Message')}</span></p>
<p class="vz-ig-hl is-vacio"><span><i></i>${L('Fotos', 'Photos')}</span></p>
<p class="vz-ig-grid">${antes.join('')}</p>
<p class="vz-ig-pie">${L('Última publicación: hace 7 semanas', 'Last post: 7 weeks ago')}</p>
</div>`;
  }
  const nuevo = [cel('t-a', L('¿Duele un implante?', 'Does an implant hurt?')), cel('t-f'), cel('t-b', L('Turnos de sábado', 'Saturday appointments')), cel('t-f2'), cel('t-c', L('El equipo', 'The team')), cel('t-a2', L('3 dudas antes de la ortodoncia', '3 questions before braces'))];
  return `<div class="vz-ig is-despues">
<p class="vz-ig-bar"><b>${n.usuario}</b></p>
<div class="vz-ig-top"><span class="vz-ig-av"><b>${L('TC', 'YC')}</b></span>${st(61, 864, 190)}</div>
<div class="vz-ig-bio vz-mk">${marca(1)}<p><b>${n.nombre}</b> <span class="vz-ig-cat">${L('Odontología', 'Dentist')}</span></p><p>${L('Odontología general, ortodoncia e implantes.', 'General dentistry, orthodontics and implants.')}</p><p>${n.direccion}</p><p>${L('Turnos por WhatsApp, de lunes a sábado.', 'Book on WhatsApp, Monday to Saturday.')}</p></div>
<p class="vz-ig-btns vz-mk">${marca(2)}<span class="is-on">${ico('whatsapp', 11)}WhatsApp</span><span>${ico('globo', 11)}${L('Sitio web', 'Website')}</span><span>${ico('ruta', 11)}${L('Cómo llegar', 'Directions')}</span></p>
<p class="vz-ig-hl vz-mk">${marca(3)}<span><i></i>${L('Turnos', 'Booking')}</span><span><i></i>${L('Obras sociales', 'Insurance')}</span><span><i></i>${L('Equipo', 'Team')}</span><span><i></i>${L('Preguntas', 'FAQ')}</span></p>
<p class="vz-ig-grid vz-mk">${marca(4)}${nuevo.join('')}</p>
<p class="vz-ig-pie is-ok">${L('Última publicación: hace 2 días', 'Last post: 2 days ago')}</p>
</div>`;
}

// Ficha de negocio en Google Maps.
function ficha(despues) {
  const n = N();
  const busca = `<p class="vz-gm-q">${ico('lupa', 12)}<span>${n.nombre}</span></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-gm is-antes">${busca}
<div class="vz-gm-fotos is-vacio"><span>${L('Sin fotos', 'No photos')}</span></div>
<div class="vz-gm-info"><p class="vz-gm-name">${n.nombre}</p>
<p class="vz-gm-rate"><b>${nota('4,1')}</b>${estrellas(0.8)}<span class="vz-mut">(9) · ${L('Dentista', 'Dentist')}</span></p>
<p class="vz-mut">${L('Horario sin confirmar', 'Hours not confirmed')}</p></div>
<p class="vz-gm-btns"><span>${ico('tel', 11)}${L('Llamar', 'Call')}</span><span>${ico('ruta', 11)}${L('Cómo llegar', 'Directions')}</span></p>
<div class="vz-gm-nov is-vacio"><p class="vz-mut">${L('Novedades', 'Updates')}</p><p>${L('Este negocio todavía no publicó novedades.', 'This business hasn’t posted any updates yet.')}</p></div>
<div class="vz-gm-nov is-vacio"><p class="vz-mut">${L('Reseñas', 'Reviews')}</p><p>${L('La última, de hace un año.', 'The latest one is a year old.')}</p></div>
${pie(false, L('Datos de cuando se creó la ficha', 'Details from when it was created'))}
</div>`;
  }
  return `<div class="vz-scr vz-gm is-despues">${busca}
<div class="vz-gm-fotos vz-mk">${marca(1)}<i class="f1"></i><i class="f2"></i><i class="f3"></i></div>
<div class="vz-gm-info vz-mk">${marca(2)}<p class="vz-gm-name">${n.nombre}</p>
<p class="vz-gm-rate"><b>${nota('4,8')}</b>${estrellas(0.96)}<span class="vz-mut">(64) · ${L('Odontólogo', 'Dentist')}</span></p>
<p><span class="vz-ok">${L('Abierto', 'Open')}</span> · ${L('Cierra a las 19 h', 'Closes 7 pm')}</p></div>
<p class="vz-gm-btns vz-mk">${marca(3)}<span>${ico('tel', 11)}${L('Llamar', 'Call')}</span><span>${ico('ruta', 11)}${L('Cómo llegar', 'Directions')}</span><span class="is-on">${ico('globo', 11)}${L('Sitio web', 'Website')}</span><span>${ico('agenda', 11)}${L('Turno', 'Book')}</span></p>
<div class="vz-gm-nov vz-mk">${marca(4)}<p class="vz-mut">${L('Novedad · hace 3 días', 'Update · 3 days ago')}</p><p><b>${L('Turnos de sábado, de 9 a 13 h.', 'Saturday appointments, 9 am to 1 pm.')}</b> ${L('Pedilo por WhatsApp.', 'Book on WhatsApp.')}</p></div>
<div class="vz-gm-nov"><p class="vz-mut">${L('Reseñas · hace 1 semana', 'Reviews · 1 week ago')}</p><p>${estrellas(1)}</p><p>${L('«Me atendieron enseguida y me explicaron todo.»', '“They saw me right away and explained everything.”')}</p></div>
${pie(true, L('Al día: fotos, horarios y novedades', 'Up to date: photos, hours and updates'))}
</div>`;
}

// Reseñas de Google: la nota, la distribución y las últimas.
function resenas(despues) {
  const barras = (vs) => `<div class="vz-rv-dist">${vs.map((v, i) => `<p><span>${5 - i}</span><i style="--v:${v}"></i></p>`).join('')}</div>`;
  const resena = (ini, cuando, s, texto, resp) => `<div class="vz-rv-item"><p class="vz-rv-who"><span class="vz-rv-av">${ini}</span><span class="vz-mut">${cuando}</span></p><p>${estrellas(s)}</p><p>${texto}</p>${resp ? `<p class="vz-rv-resp"><b>${L('Respuesta del propietario', 'Response from the owner')}</b>${resp}</p>` : ''}</div>`;
  if (!despues) {
    return `<div class="vz-scr vz-rv is-antes">
<div class="vz-rv-head"><div><p class="vz-rv-nota">${nota('3,9')}</p>${estrellas(0.78)}<p class="vz-mut">${L('7 reseñas', '7 reviews')}</p></div>${barras([0.5, 0.15, 0.1, 0.15, 0.3])}</div>
${resena('M', L('Hace 8 meses', '8 months ago'), 0.4, L('Me tuvieron esperando 40 minutos.', 'They kept me waiting 40 minutes.'))}
${resena('J', L('Hace 1 año', '1 year ago'), 1, L('Excelente.', 'Excellent.'))}
${pie(false, L('2 reseñas sin responder', '2 unanswered reviews'))}
</div>`;
  }
  return `<div class="vz-scr vz-rv is-despues">
<div class="vz-rv-head vz-mk">${marca(1)}<div><p class="vz-rv-nota">${nota('4,8')}</p>${estrellas(0.96)}<p class="vz-mut">${L('126 reseñas', '126 reviews')}</p></div>${barras([1, 0.2, 0.06, 0.03, 0.04])}</div>
<div class="vz-mk">${marca(2)}${resena('L', L('Hace 2 días', '2 days ago'), 1, L('Me atendieron enseguida y me explicaron todo.', 'They saw me right away and explained everything.'), L('¡Gracias, Laura! Te esperamos en el control.', 'Thank you, Laura! See you at your check-up.'))}</div>
<div class="vz-mk">${marca(3)}${resena('D', L('Hace 5 días', '5 days ago'), 0.8, L('Muy buena atención. El turno se demoró un poco.', 'Great care. The appointment ran a little late.'), L('Gracias por avisarnos: ya sumamos turnos de sábado.', 'Thanks for telling us: we’ve added Saturday appointments.'))}</div>
${pie(true, L('Todas respondidas', 'All answered'))}
</div>`;
}

// Búsqueda en Google desde el celular: el mapa y los resultados.
function busqueda(despues) {
  const n = N();
  const q = `<p class="vz-gm-q">${ico('lupa', 12)}<span>${L('ortodoncia en Caballito', 'orthodontist near me')}</span></p>`;
  const lugar = (nom, s, yo) => `<p class="vz-bq-lugar${yo ? ' is-yo' : ''}"><b>${nom}</b><span><b>${nota(s)}</b>${estrellas(yo ? 0.96 : 0.9)}</span></p>`;
  const res = (url, t, d, yo) => `<div class="vz-bq-res${yo ? ' is-yo' : ''}"><p class="vz-mut">${url}</p><p class="vz-bq-t">${t}</p>${d ? `<p>${d}</p>` : ''}</div>`;
  const mapa = (yo) => `<div class="vz-bq-mapa"><i style="left:22%;top:60%"></i><i style="left:70%;top:30%"></i><i style="left:84%;top:72%"></i>${yo ? '<b style="left:46%;top:44%"></b>' : ''}</div>`;
  const otro = L('Otro consultorio', 'Another clinic');
  if (!despues) {
    return `<div class="vz-scr vz-bq is-antes">${q}
<div class="vz-bq-pack">${mapa(false)}${lugar(otro, '4,7')}${lugar(L('Otra clínica dental', 'Another dental clinic'), '4,5')}${lugar(L('Centro odontológico', 'Dental center'), '4,6')}</div>
${res(L('guiadedentistas.com.ar', 'dentistguide.com'), L('Dentistas en Caballito: los 10 mejores', 'The 10 best dentists near you'))}
${res(L('otraclinica.com.ar › ortodoncia', 'anotherclinic.com › orthodontics'), L('Ortodoncia en CABA | Otra clínica', 'Orthodontics downtown | Another clinic'))}
${pie(false, L('Tu consultorio no aparece', 'Your clinic doesn’t show up'))}
</div>`;
  }
  return `<div class="vz-scr vz-bq is-despues">${q}
<div class="vz-bq-pack vz-mk">${marca(1)}${mapa(true)}${lugar(n.nombre, '4,8', true)}${lugar(otro, '4,7')}</div>
<div class="vz-mk">${marca(2)}${res(L('tuconsultorio.com.ar › ortodoncia', 'yourclinic.com › orthodontics'), L('Ortodoncia en Caballito | Tu Consultorio', 'Orthodontist downtown | Your Clinic'), L('Brackets y alineadores en Av. Rivadavia 5200. Turnos por WhatsApp.', 'Braces and aligners at 120 Main Street. Book on WhatsApp.'), true)}</div>
<p class="vz-bq-links vz-mk">${marca(3)}<span>${L('Alineadores', 'Aligners')}</span><span>${L('Obras sociales', 'Insurance')}</span><span>${L('Turnos', 'Booking')}</span></p>
${pie(true, L('En el mapa y en los resultados', 'On the map and in the results'))}
</div>`;
}

// Anuncio: antes, «Promocionar» en Instagram; después, anuncio de Google que lleva a su página.
function anuncio(despues) {
  const n = N();
  if (!despues) {
    return `<div class="vz-scr vz-ad-m is-antes">
<p class="vz-po-head"><span class="vz-po-av is-gris"></span><span><b>${n.usuario}</b><em>${L('Publicidad', 'Sponsored')}</em></span></p>
<div class="vz-ad-img"><b>PROMO</b><span>${L('¡Consultanos!', 'Contact us!')}</span></div>
<p class="vz-ad-cta"><span>${L('Más información', 'Learn more')}</span>${ico('ruta', 11)}</p>
<p class="vz-mut">${L('312 me gusta', '312 likes')}</p>
<div class="vz-ad-dest"><p class="vz-mut">${L('Te lleva a', 'Takes you to')}</p><p><b>${L('La portada de la web', 'The home page')}</b></p><p class="vz-mut">${L('«Bienvenidos a Tu Consultorio»', '“Welcome to Your Clinic”')}</p></div>
${pie(false, L('Consultas que trajo: no se sabe', 'Inquiries it brought: unknown'))}
</div>`;
  }
  return `<div class="vz-scr vz-ad-m is-despues">
<div class="vz-ad-g vz-mk">${marca(1)}<p class="vz-mut"><b>${L('Patrocinado', 'Sponsored')}</b> · ${L('tuconsultorio.com.ar/implantes', 'yourclinic.com/implants')}</p><p class="vz-bq-t">${L('Implantes en Caballito · Turnos esta semana', 'Dental implants downtown · Book this week')}</p><p>${L('Evaluación con radiografía incluida. Te respondemos por WhatsApp.', 'Assessment with X-ray included. We reply on WhatsApp.')}</p></div>
<div class="vz-ad-land vz-mk">${marca(2)}<p class="vz-ad-land-t">${L('Implantes dentales en Caballito', 'Dental implants downtown')}</p><p class="vz-ad-li">${ico('check', 10)}${L('Evaluación y presupuesto en la primera visita', 'Assessment and quote on the first visit')}</p><p class="vz-ad-li">${ico('check', 10)}${L('Turnos de lunes a sábado', 'Appointments Monday to Saturday')}</p><p class="vz-ad-li">${ico('check', 10)}${L('A dos cuadras del subte A', 'Two blocks from the subway')}</p></div>
<p class="vz-ad-wa vz-mk">${marca(3)}${ico('whatsapp', 12)}${L('Pedir turno por WhatsApp', 'Book on WhatsApp')}</p>
<div class="vz-ad-met vz-mk">${marca(4)}<p><b>23</b><span>${L('consultas esta semana', 'inquiries this week')}</span></p></div>
${pie(true, L('Cada consulta, medida', 'Every inquiry, tracked'))}
</div>`;
}

// Un posteo de Instagram: antes, un flyer cargado; después, la portada de un carrusel.
function posteo(despues) {
  const n = N();
  if (!despues) {
    return `<div class="vz-scr vz-po is-antes">
<p class="vz-po-head"><span class="vz-po-av is-gris"></span><span><b>${n.usuario}</b></span></p>
<div class="vz-po-img"><b class="vz-po-of">${L('¡¡OFERTA!!', 'SALE!!!')}</b><span class="vz-po-sub">${L('BLANQUEAMIENTO + LIMPIEZA', 'WHITENING + CLEANING')}</span><i></i><i></i><i></i><i></i><em>${L('CONSULTAR X PRIVADO', 'DM FOR INFO')}</em></div>
<p class="vz-po-act"><i></i><i></i><i></i></p>
<p class="vz-po-cap"><b>${n.usuario}</b> ${L('Promo!!! consultar x privado', 'Promo!!! dm for info')}</p>
${pie(false, L('Mucho texto, nada se lee', 'Too much text, none of it read'))}
</div>`;
  }
  return `<div class="vz-scr vz-po is-despues">
<p class="vz-po-head vz-mk">${marca(1)}<span class="vz-po-av"><b>${L('TC', 'YC')}</b></span><span><b>${n.usuario}</b></span></p>
<div class="vz-po-img vz-mk">${marca(2)}<p class="vz-po-t">${L('3 señales de que necesitás ortodoncia', '3 signs you need braces')}</p><p class="vz-po-desl">${L('Deslizá', 'Swipe')} ${ico('ruta', 10)}</p></div>
<p class="vz-po-act vz-mk">${marca(3)}<i></i><i></i><i></i><span class="vz-po-dots"><i class="on"></i><i></i><i></i><i></i><i></i></span></p>
<p class="vz-po-cap vz-mk">${marca(4)}<b>${n.usuario}</b> ${L('La tercera es la que más se pasa por alto. Turnos por WhatsApp: link en la bio.', 'The third one is the most overlooked. Book on WhatsApp: link in bio.')}</p>
${pie(true, L('Se entiende en dos segundos', 'Understood in two seconds'))}
</div>`;
}

// Un reel: antes, grabado y subido; después, editado.
function reel(despues) {
  const n = N();
  if (!despues) {
    return `<div class="vz-scr vz-rl is-antes">
<div class="vz-rl-vid"><i class="vz-rl-toma"></i></div>
<p class="vz-rl-dur">0:47</p>
<p class="vz-rl-cap"><b>${n.usuario}</b> ${L('video del consultorio', 'clinic video')}</p>
${pie(false, L('Sin subtítulos, 47 segundos', 'No captions, 47 seconds'))}
</div>`;
  }
  return `<div class="vz-scr vz-rl is-despues">
<div class="vz-rl-vid"><i class="vz-rl-toma"></i>
<p class="vz-rl-hook vz-mk">${marca(1)}${L('3 cosas que nadie te cuenta de la ortodoncia', '3 things nobody tells you about braces')}</p>
<p class="vz-rl-sub vz-mk">${marca(2)}${L('Y la primera es que no duele como pensás', 'And the first: it doesn’t hurt the way you think')}</p>
<p class="vz-rl-bar"><i></i></p></div>
<p class="vz-rl-dur vz-mk">${marca(3)}0:18</p>
<p class="vz-rl-cap vz-mk">${marca(4)}<b>${n.usuario}</b> ${L('Guardalo para tu próxima consulta', 'Save it for your next visit')}</p>
${pie(true, L('Subtitulado, 18 segundos', 'Captioned, 18 seconds'))}
</div>`;
}

// Una conversación de WhatsApp a la noche.
function chat(despues) {
  const n = N();
  const msj = (dir, texto, hora) => `<p class="vz-ch-m is-${dir}">${texto}<time>${hora}</time></p>`;
  const head = (estado) => `<p class="vz-ch-head"><span class="vz-po-av"><b>${L('TC', 'YC')}</b></span><span><b>${n.nombre}</b><em>${estado}</em></span></p>`;
  const pregunta = msj('in', L('Hola, ¿tienen turno para mañana?', 'Hi, do you have an appointment tomorrow?'), L('23:14', '11:14 pm'));
  if (!despues) {
    return `<div class="vz-scr vz-ch is-antes">${head(L('últ. vez hoy a las 18:02', 'last seen today at 6:02 pm'))}
<div class="vz-ch-body">
${pregunta}
<p class="vz-ch-dia">${L('Al otro día', 'Next day')}</p>
${msj('out', L('¡Hola! Sí, ¿te queda a las 11?', 'Hi! Yes, does 11 am work?'), L('10:32', '10:32 am'))}
${msj('in', L('Ya conseguí en otro lado, gracias.', 'I already found one elsewhere, thanks.'), L('10:40', '10:40 am'))}
</div>
${pie(false, L('Respondido 11 horas después', 'Answered 11 hours later'))}
</div>`;
  }
  return `<div class="vz-scr vz-ch is-despues"><div class="vz-mk">${marca(1)}${head(L('en línea', 'online'))}</div>
<div class="vz-ch-body">
${pregunta}
<div class="vz-mk">${marca(2)}${msj('out', L('¡Hola! Soy el asistente automático de Tu Consultorio. Mañana tenés <b>10:30</b>, <b>12:00</b> o <b>17:15</b>. ¿Cuál te queda mejor?', 'Hi! I’m Your Clinic’s automated assistant. Tomorrow I have <b>10:30 am</b>, <b>12:00 pm</b> or <b>5:15 pm</b>. Which works best?'), L('23:14', '11:14 pm'))}</div>
${msj('in', L('A las 12', '12 works'), L('23:15', '11:15 pm'))}
<div class="vz-mk">${marca(3)}${msj('out', L('Listo, te reservé mañana a las 12:00. Te mando un recordatorio a la mañana.', 'Done, you’re booked for tomorrow at 12:00 pm. I’ll send you a reminder in the morning.'), L('23:15', '11:15 pm'))}</div>
</div>
${pie(true, L('Turno tomado a las 23:15', 'Booked at 11:15 pm'))}
</div>`;
}

// Una web en el celular: antes, una plantilla genérica; después, una que dice qué hace y cómo escribirle.
function web(despues) {
  const n = N();
  const url = (u) => `<p class="vz-wb-url">${ico('globo', 10)}<span>${u}</span></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-wb is-antes">${url(n.dominio)}
<p class="vz-wb-nav"><b>${n.nombre.toUpperCase()}</b><span class="vz-wb-burg"><i></i><i></i><i></i></span></p>
<div class="vz-wb-hero is-slider"><b>${L('BIENVENIDOS', 'WELCOME')}</b><span>${L('A NUESTRA WEB', 'TO OUR WEBSITE')}</span><span class="vz-wb-dots"><i class="on"></i><i></i><i></i></span></div>
<p class="vz-wb-h">${L('Quiénes somos', 'About us')}</p>
<p class="vz-wb-txt">${L('Somos una empresa líder con años de experiencia, comprometida con la excelencia y la calidad en cada servicio.', 'We are a leading company with years of experience, committed to excellence and quality in every service.')}</p>
<p class="vz-wb-txt">${L('Nuestra misión es brindar soluciones integrales a nuestros clientes.', 'Our mission is to deliver comprehensive solutions to our clients.')}</p>
${pie(false, L('No dice qué hacés ni cómo escribirte', 'Doesn’t say what you do or how to reach you'))}
</div>`;
  }
  return `<div class="vz-scr vz-wb is-despues">${url(n.dominio)}
<p class="vz-wb-nav"><b>${n.nombre}</b><span class="vz-wb-mini">${L('Pedir turno', 'Book now')}</span></p>
<div class="vz-wb-hero vz-mk">${marca(1)}<p class="vz-wb-t">${L('Odontología en Caballito', 'Your dentist downtown')}</p><p>${L('Implantes, ortodoncia y limpieza. Turnos de lunes a sábado.', 'Implants, orthodontics and cleanings. Open Monday to Saturday.')}</p></div>
<p class="vz-wb-btn vz-mk">${marca(2)}${ico('whatsapp', 12)}${L('Pedir turno por WhatsApp', 'Book on WhatsApp')}</p>
<p class="vz-wb-rev vz-mk">${marca(3)}<b>${nota('4,8')}</b>${estrellas(0.96)}<span class="vz-mut">${L('126 reseñas en Google', '126 Google reviews')}</span></p>
<p class="vz-wb-serv vz-mk">${marca(4)}<span>${L('Implantes', 'Implants')}</span><span>${L('Ortodoncia', 'Orthodontics')}</span><span>${L('Limpieza', 'Cleanings')}</span><span>${L('Urgencias', 'Emergencies')}</span></p>
${pie(true, L('Se entiende en la primera pantalla', 'Clear from the first screen'))}
</div>`;
}

// A dónde llega un anuncio: antes, la portada de la web; después, una landing de esa promo.
function landing(despues) {
  const n = N();
  if (!despues) {
    const menu = EN ? ['Home', 'About', 'Services', 'Gallery', 'Blog', 'News', 'Contact'] : ['Inicio', 'Nosotros', 'Servicios', 'Galería', 'Blog', 'Novedades', 'Contacto'];
    return `<div class="vz-scr vz-wb is-antes"><p class="vz-wb-url">${ico('globo', 10)}<span>${n.dominio}</span></p>
<p class="vz-ld-menu">${menu.map((m) => `<span>${m}</span>`).join('')}</p>
<div class="vz-wb-hero is-slider"><b>${L('BIENVENIDOS', 'WELCOME')}</b><span class="vz-wb-dots"><i class="on"></i><i></i><i></i></span></div>
<p class="vz-wb-h">${L('Nuestros servicios', 'Our services')}</p>
<p class="vz-ld-grid"><i></i><i></i><i></i><i></i><i></i><i></i></p>
${pie(false, L('La promo del anuncio no aparece', 'The ad’s offer is nowhere to be seen'))}
</div>`;
  }
  return `<div class="vz-scr vz-wb vz-ld is-despues"><p class="vz-wb-url">${ico('globo', 10)}<span>${L('tuconsultorio.com.ar/blanqueamiento', 'yourclinic.com/whitening')}</span></p>
<div class="vz-wb-hero vz-mk">${marca(1)}<p class="vz-ld-tag">${L('Promo de diciembre', 'December offer')}</p><p class="vz-wb-t">${L('Blanqueamiento en una sesión', 'Teeth whitening in one session')}</p><p>${L('Evaluación incluida. Turnos esta semana en Caballito.', 'Assessment included. Appointments this week.')}</p></div>
<div class="vz-ld-li vz-mk">${marca(2)}<p>${ico('check', 10)}${L('Cuánto dura y cómo cuidarlo', 'How long it lasts and how to care for it')}</p><p>${ico('check', 10)}${L('Si tenés sensibilidad, te lo decimos antes', 'If you have sensitivity, we tell you first')}</p><p>${ico('check', 10)}${L('Pagás con tarjeta o transferencia', 'Pay by card or bank transfer')}</p></div>
<div class="vz-ld-rev vz-mk">${marca(3)}<p>${estrellas(1)}</p><p>${L('«Me explicaron todo y quedé muy contenta.» · Paula', '“They explained everything and I’m really happy.” · Paula')}</p></div>
<p class="vz-wb-btn vz-mk">${marca(4)}${ico('whatsapp', 12)}${L('Quiero mi turno', 'Book my appointment')}</p>
${pie(true, L('Un solo objetivo: que te escriban', 'One goal: get them to message you'))}
</div>`;
}

// Vender por mensaje contra una ficha de producto con todo a la vista.
function tienda(despues) {
  const msj = (dir, texto, hora) => `<p class="vz-ch-m is-${dir}">${texto}<time>${hora}</time></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-ch is-antes"><p class="vz-ch-head"><span class="vz-po-av is-gris"></span><span><b>${L('tutienda', 'yourstore')}</b><em>${L('Mensajes de Instagram', 'Instagram messages')}</em></span></p>
<div class="vz-ch-body">
${msj('in', L('Hola! precio?', 'Hi! price?'), L('14:02', '2:02 pm'))}
${msj('in', L('¿Hay en talle M?', 'Do you have it in M?'), L('14:03', '2:03 pm'))}
${msj('in', L('¿Hacen envíos a Córdoba?', 'Do you ship to Texas?'), L('14:05', '2:05 pm'))}
<p class="vz-ch-dia">${L('7 horas después', '7 hours later')}</p>
${msj('out', L('Hola! Sale $28.900. En M no nos queda, hay S y L.', 'Hi! It’s $49. We’re out of M, we have S and L.'), L('21:40', '9:40 pm'))}
${msj('in', L('Ah ok, gracias.', 'Oh ok, thanks.'), L('21:52', '9:52 pm'))}
</div>
${pie(false, L('Una venta perdida por mensaje', 'A sale lost in the DMs'))}
</div>`;
  }
  return `<div class="vz-scr vz-wb vz-td is-despues"><p class="vz-wb-url">${ico('globo', 10)}<span>${L('tutienda.com.ar/remera-de-lino', 'yourstore.com/linen-tee')}</span></p>
<div class="vz-td-img"></div>
<div class="vz-td-info vz-mk">${marca(1)}<p class="vz-wb-t">${L('Remera de lino', 'Linen tee')}</p><p class="vz-td-precio">${L('$28.900', '$49')}</p><p class="vz-mut">${L('3 cuotas sin interés', 'Or 4 interest-free payments')}</p></div>
<p class="vz-td-talles vz-mk">${marca(2)}<span>S</span><span class="is-no">M</span><span class="is-on">L</span><span>XL</span></p>
<p class="vz-td-envio vz-mk">${marca(3)}${ico('ruta', 11)}${L('Envío a Córdoba: $4.200 · llega en 3 días', 'Shipping to Texas: $6 · arrives in 3 days')}</p>
<p class="vz-td-pagar vz-mk">${marca(4)}${L('Comprar con Mercado Pago', 'Checkout')}</p>
${pie(true, L('La venta se hace sola', 'The sale happens on its own'))}
</div>`;
}

// Planillas y mensajes contra un panel propio.
function panel(despues) {
  if (!despues) {
    const filas = EN
      ? [['John P.', 'Thu 10', 'paid?', 'call'], ['Anna G.', '???', 'paid', ''], ['David R.', 'Fri 11', 'NO', 'CHECK'], ['Laura M.', 'Thu 10', 'deposit', 'wsp'], ['', '', '', ''], ['Paul', 'Mon?', '', 'moved'], ['Sofia T.', 'Fri 11', 'paid', '']]
      : [['Juan P.', 'jue 10', '¿pagó?', 'llamar'], ['Ana G.', '???', 'pagó', ''], ['Diego R.', 'vie 11', 'NO', 'VER'], ['Laura M.', 'jue 10', 'seña', 'wsp'], ['', '', '', ''], ['Pablo', 'lun?', '', 'cambió'], ['Sofía T.', 'vie 11', 'pagó', '']];
    const cab = EN ? ['Client', 'Day', 'Paid', 'Notes'] : ['Cliente', 'Día', 'Pago', 'Notas'];
    const hojas = EN ? ['Bookings', 'Payments', 'Sheet3', 'COPY'] : ['Turnos', 'Pagos', 'Hoja3', 'COPIA'];
    return `<div class="vz-scr vz-pn is-antes"><p class="vz-pn-file">${L('turnos_FINAL_v3.xlsx', 'bookings_FINAL_v3.xlsx')}</p>
<div class="vz-pn-xl"><p class="is-cab">${cab.map((c) => `<span>${c}</span>`).join('')}</p>${filas.map((f, i) => `<p class="${i % 3 === 2 ? 'is-roja' : i % 3 === 0 ? 'is-amar' : ''}">${f.map((c) => `<span>${c}</span>`).join('')}</p>`).join('')}</div>
<p class="vz-pn-hojas">${hojas.map((h, i) => `<span${i ? '' : ' class="is-on"'}>${h}</span>`).join('')}</p>
${pie(false, L('Tres planillas y el WhatsApp', 'Three spreadsheets and WhatsApp'))}
</div>`;
  }
  const turno = (h, nom, est, cls) => `<p class="vz-pn-t"><b>${h}</b><span>${nom}</span><em class="${cls}">${est}</em></p>`;
  return `<div class="vz-scr vz-pn is-despues"><p class="vz-pn-head"><b>${L('Panel', 'Dashboard')}</b><span class="vz-mut">${L('Hoy, jueves', 'Today, Thursday')}</span></p>
<div class="vz-pn-cards vz-mk">${marca(1)}<p><b>18</b><span>${L('Turnos hoy', 'Bookings today')}</span></p><p><b>3</b><span>${L('Por confirmar', 'To confirm')}</span></p><p><b>2</b><span>${L('Pagos pendientes', 'Payments due')}</span></p><p><b>5</b><span>${L('Clientes nuevos', 'New clients')}</span></p></div>
<div class="vz-pn-lista vz-mk">${marca(2)}<p class="vz-mut">${L('Próximos', 'Upcoming')}</p>${turno('10:30', 'Laura M.', L('Confirmado', 'Confirmed'), 'ok')}${turno('11:15', L('Diego R.', 'David R.'), L('Por confirmar', 'To confirm'), 'es')}${turno('12:00', L('Ana G.', 'Anna G.'), L('Pagado', 'Paid'), 'ok')}</div>
<p class="vz-pn-btn vz-mk">${marca(3)}${ico('campana', 11)}${L('Recordatorios enviados a las 9:00', 'Reminders sent at 9:00 am')}</p>
${pie(true, L('Todo en un solo lugar', 'Everything in one place'))}
</div>`;
}

const MAQUETAS = { instagram, ficha, resenas, busqueda, anuncio, posteo, reel, chat, web, landing, tienda, panel };

// maqueta: una de MAQUETAS; notas: lo que cambió, en el orden de los números de la maqueta.
function antesDespues({ maqueta, notas, aviso, desc }) {
  const m = MAQUETAS[maqueta];
  if (!m) throw new Error(`visuales.mjs no tiene la maqueta "${maqueta}".`);
  return `<div class="vz-ad">
<figure class="vz-ad-stage">
<div class="vz-ad-par" aria-hidden="true">
<div class="vz-ad-lado"><p class="vz-tag">${L('Antes', 'Before')}</p><div class="vz-phone">${m(false)}</div></div>
<div class="vz-ad-lado"><p class="vz-tag is-on">${L('Después', 'After')}</p><div class="vz-phone">${m(true)}</div></div>
</div>
<figcaption class="vz-aviso">${esc(aviso)}${desc ? `<span class="vz-sr"> ${esc(desc)}</span>` : ''}</figcaption>
</figure>
<ol class="vz-ad-notas">${notas.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${d}</span></li>`).join('')}</ol>
</div>`;
}

// ---------- Comparación: dos columnas, una resaltada ----------
// cab: ['', 'Si lo hacés vos', 'Con Maná']; filas: [[tema, izquierda, derecha]]; pie (opcional)
function compara({ cab, filas, pie: nota2 }) {
  return `<div class="vz-cmp-wrap">
<table class="vz-cmp">
<thead><tr><td></td><th scope="col">${esc(cab[1])}</th><th scope="col" class="is-on">${esc(cab[2])}</th></tr></thead>
<tbody>
${filas.map(([t, a, b]) => `<tr><th scope="row">${esc(t)}</th><td data-l="${esc(cab[1])}"><span class="vz-cmp-c">${ICO_NO}<span>${esc(a)}</span></span></td><td class="is-on" data-l="${esc(cab[2])}"><span class="vz-cmp-c">${ico('check', 18)}<span>${esc(b)}</span></span></td></tr>`).join('\n')}
</tbody>
</table>
${nota2 ? `<p class="vz-cmp-pie">${nota2}</p>` : ''}
</div>`;
}

// ---------- Informe de ejemplo ----------
// titulo, aviso, pasos: [[etiqueta, número]] (el embudo del mes, o una lista con embudo: false), pasosTitulo,
// semanas: { titulo, datos: [[etiqueta, número]] }, nota: { titulo, texto } (qué cambia el mes que viene)
function informe({ titulo, aviso, pasos, pasosTitulo, embudo = true, semanas, nota: n }) {
  const num = (x) => x.toLocaleString(EN ? 'en-US' : 'es-AR');
  const pct = (a, b) => `${Math.round((b / a) * 100)}${EN ? '%' : ' %'}`;
  const max = Math.max(...semanas.datos.map(([, v]) => v));
  return `<figure class="vz-inf">
<div class="vz-inf-head"><p class="d">${esc(titulo)}</p><p class="vz-tag">${esc(aviso)}</p></div>
<div class="vz-inf-body">
<div class="vz-inf-col">
<p class="vz-inf-k">${esc(pasosTitulo || L('Del alcance a la consulta', 'From reach to inquiry'))}</p>
<ol class="vz-funnel${embudo ? '' : ' is-lista'}">${pasos.map(([t, v], i) => `${i && embudo ? `<li class="vz-funnel-paso" aria-hidden="true">${FLECHA_ABAJO}<span>${pct(pasos[i - 1][1], v)}</span></li>` : ''}<li class="vz-funnel-fila"><span>${esc(t)}</span><b>${num(v)}</b></li>`).join('')}</ol>
</div>
<div class="vz-inf-col">
<p class="vz-inf-k" id="vz-sem-t">${esc(semanas.titulo)}</p>
<div class="vz-bars" role="img" aria-labelledby="vz-sem-t" aria-describedby="vz-sem-d">
${semanas.datos.map(([, v]) => `<div class="vz-bar"><b>${num(v)}</b><i style="--v:${(v / max).toFixed(3)}"></i></div>`).join('')}
</div>
<p class="vz-bars-x" aria-hidden="true">${semanas.datos.map(([t]) => `<span>${esc(t)}</span>`).join('')}</p>
<p class="vz-sr" id="vz-sem-d">${semanas.datos.map(([t, v]) => `${esc(t)}: ${num(v)}`).join('; ')}.</p>
</div>
</div>
<figcaption class="vz-inf-nota"><b>${esc(n.titulo)}</b><span>${esc(n.texto)}</span></figcaption>
</figure>`;
}

// ---------- Veces más: un dato comparado contra la base (1) ----------
// base: 'Ficha incompleta'; con: 'Ficha completa'; filas: [[texto, veces, etiqueta]]; fuentes: [[texto, url]]
function veces({ base, con, filas, fuentes }) {
  const max = Math.max(...filas.map(([, x]) => x));
  return `<div class="vz-vc">
<p class="vz-vc-ley"><span><i class="is-base"></i>${esc(base)}</span><span><i></i>${esc(con)}</span></p>
<ul class="vz-vc-filas">
${filas.map(([t, x, et]) => `<li><p class="vz-vc-t">${esc(t)}</p><div class="vz-vc-barras"><p class="is-base"><i style="--f:${(1 / max).toFixed(3)}"></i><span>${esc(base)}</span></p><p><i style="--f:${(x / max).toFixed(3)}"></i><span><b>${esc(et)}</b></span></p></div></li>`).join('\n')}
</ul>
${fuentesDe(fuentes)}
</div>`;
}

// ---------- La semana en horas: cuándo atiende una persona y cuándo nadie ----------
// abre/cierra: horario de una persona de lunes a viernes; fuentes (opcional) para el dato del texto.
function horas({ abre = 9, cierra = 18, fuentes = [] }) {
  const dias = EN ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const h12 = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
  const hora = (h) => (EN ? h12(h) : `${h} h`);
  const tuyas = 5 * (cierra - abre);
  const de = L('de', 'of');
  const grilla = (agente) => dias.map((d, di) => `<p><span>${d}</span>${Array.from({ length: 24 }, (_, h) => {
    const vos = di < 5 && h >= abre && h < cierra;
    return `<i class="${vos ? 'is-vos' : agente ? 'is-ag' : ''}"></i>`;
  }).join('')}</p>`).join('');
  const lado = (agente, titulo, valor, aria) => `<figure class="vz-hs-lado"><p class="vz-tag${agente ? ' is-on' : ''}">${titulo}</p><div class="vz-hs-grid" role="img" aria-label="${esc(aria)}">${grilla(agente)}<p class="vz-hs-x" aria-hidden="true"><span></span>${[0, 6, 12, 18].map((h) => `<span>${hora(h)}</span>`).join('')}</p></div><figcaption><b class="d">${valor}</b><span>${L('horas de la semana con alguien que contesta', 'hours a week with someone replying')}</span></figcaption></figure>`;
  return `<div class="vz-hs">
<div class="vz-hs-par">
${lado(false, L('Sin agente', 'Without an agent'), `${tuyas} ${de} 168`, L(`Sin agente: se contesta ${tuyas} de las 168 horas de la semana, de lunes a viernes de ${abre} a ${cierra}`, `Without an agent: someone replies ${tuyas} of the 168 hours in a week, Monday to Friday, ${h12(abre)} to ${h12(cierra)}`))}
${lado(true, L('Con agente', 'With an agent'), `168 ${de} 168`, L('Con agente: se contesta las 168 horas de la semana', 'With an agent: someone replies all 168 hours of the week'))}
</div>
<p class="vz-vc-ley"><span><i class="is-vos"></i>${L('Atendés vos', 'You reply')}</span><span><i class="is-ag"></i>${L('Contesta el agente', 'The agent replies')}</span><span><i class="is-nadie"></i>${L('Nadie contesta', 'Nobody replies')}</span></p>
<p class="vz-aviso vz-hs-nota">${L(`Ejemplo: un negocio abierto de lunes a viernes de ${abre} a ${cierra} h.`, `Example: a business open Monday to Friday, ${h12(abre)} to ${h12(cierra)}.`)}</p>
${fuentes.length ? fuentesDe(fuentes) : ''}
</div>`;
}

// ---------- Antes y después reales: la web que tenían y la propuesta de Maná ----------
// slugs: proyectos de proyectos/proyectos.json con `antes.home` y `capturas.home`. Un comparador que se arrastra (main.js,
// [data-sl]); sin JS queda partido al medio. Ninguno está marcado como contratado: se rotulan como propuesta.
const PROYECTOS = (() => {
  const p = JSON.parse(readFileSync(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
  return new Map((Array.isArray(p) ? p : p.proyectos).map((x) => [x.slug, x]));
})();
function antesReal({ slugs, nota: n }) {
  const item = (slug) => {
    const base = PROYECTOS.get(slug);
    if (!base || !base.antes || !base.antes.home || !base.capturas || !base.capturas.home) throw new Error(`visuales.mjs: "${slug}" no tiene captura de antes y después en proyectos.json.`);
    const p = EN && base.en ? { ...base, rubro: base.en.rubro || base.rubro, lugar: base.en.lugar || base.lugar } : base;
    return `<figure class="vz-ar">
<div class="vz-ar-sl" data-sl style="--p:50%">
<img class="vz-ar-a" src="${esc(base.antes.home)}" alt="${L('La web que tenía', 'The website that')} ${esc(p.nombre)}${L('', ' had')}" width="1440" height="900" loading="lazy" decoding="async">
<img class="vz-ar-d" src="${esc(base.capturas.home)}" alt="${L('La propuesta de Maná para', 'Maná’s proposal for')} ${esc(p.nombre)}" width="1440" height="900" loading="lazy" decoding="async">
<span class="vz-ar-tag is-a">${L('Antes', 'Before')}</span><span class="vz-ar-tag is-d">${L('Propuesta de Maná', 'Maná’s proposal')}</span>
<span class="vz-ar-h" aria-hidden="true"><i></i></span>
<input type="range" min="0" max="100" value="50" aria-label="${L(`Comparar la web anterior de ${esc(p.nombre)} con la propuesta de Maná`, `Compare ${esc(p.nombre)}’s previous website with Maná’s proposal`)}">
</div>
<figcaption><span><b>${esc(p.nombre)}</b><span class="vz-mut">${esc([p.rubro, p.lugar].filter(Boolean).join(' · '))}</span></span><a class="ulink" href="${EN ? '/en' : ''}/proyectos/${esc(p.slug)}/">${L('Ver la ficha', 'View the project')}</a></figcaption>
</figure>`;
  };
  return `<div class="vz-ars">
<div class="vz-ars-grid">${slugs.map(item).join('\n')}</div>
${n ? `<p class="vz-aviso vz-ars-nota">${n}</p>` : ''}
</div>`;
}

// ---------- Motivos: por qué se pierde algo, cuánto pesa cada uno y cómo lo resolvemos ----------
// filas: [[motivo, porcentaje, cómo lo resolvemos]]; fuentes: [[texto, url]]
function motivos({ filas, fuentes }) {
  const max = Math.max(...filas.map(([, x]) => x));
  return `<div class="vz-mo">
<ul class="vz-mo-filas">
${filas.map(([t, x, s]) => `<li><p class="vz-mo-t">${esc(t)}</p><p class="vz-mo-bar"><i style="--f:${(x / max).toFixed(3)}"></i><b>${x}${EN ? '%' : ' %'}</b></p><p class="vz-mo-s">${ico('check', 14)}<span>${esc(s)}</span></p></li>`).join('\n')}
</ul>
${fuentesDe(fuentes)}
</div>`;
}

// ---------- Piezas reales ----------
// imagenes: [[src, alt]]; pie (HTML)
function piezas({ imagenes, pie: n }) {
  return `<div class="vz-piezas">
<ul class="vz-piezas-grid">${imagenes.map(([src, alt]) => `<li><img src="${esc(src)}" alt="${esc(alt)}" width="720" height="900" loading="lazy" decoding="async"></li>`).join('')}</ul>
${n ? `<p class="vz-piezas-pie">${n}</p>` : ''}
</div>`;
}

// ---------- Garantías: columnas de lo que te llevás sin riesgo ----------
// columnas: [{ titulo, items, oscuro }] (la oscura va primero y es la que más pesa)
function garantias({ columnas }) {
  return `<div class="vz-prom">
${columnas.map((c) => `<div class="vz-prom-col ${c.oscuro ? 'is-si' : 'is-no'}"><p class="vz-prom-t d">${esc(c.titulo)}</p><ul>${c.items.map((t) => `<li>${ico('check', 18)}<span>${t}</span></li>`).join('')}</ul></div>`).join('\n')}
</div>`;
}

const TIPOS = { cifras, 'antes-despues': antesDespues, compara, informe, piezas, garantias, veces, horas, 'antes-real': antesReal, motivos };

export function visual(v, en = false) {
  const f = TIPOS[v.tipo];
  if (!f) throw new Error(`visuales.mjs no conoce el tipo "${v.tipo}".`);
  EN = en;
  try {
    return f(v);
  } finally {
    EN = false;
  }
}
