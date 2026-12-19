// Las piezas visuales de las páginas de servicio: cifras públicas con su fuente, antes y después, comparaciones, el
// informe de ejemplo, piezas reales y garantías. Se usan desde un bloque de servicios.mjs con `visual`:
//   { h, p, visual: { tipo: 'cifras' | 'antes-despues' | 'compara' | 'informe' | 'piezas' | 'garantias', ... } }
// Un bloque con visual ocupa todo el ancho: el título y el texto arriba, como los demás, y la pieza debajo.
//
// Reglas (cerebro, «Esencial»): nada inventado. Las cifras son públicas y llevan la fuente enlazada; los antes y
// después y los informes son ejemplos y lo dicen en la misma pieza, no en una nota aparte. Sin JS se ve todo: la
// animación (micro.js, [data-viz]) solo arranca desde el estado final ya dibujado.
// Clases .vz- en styles.css. Todo se mide en em, así cada maqueta escala con su contenedor.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { esc, RAIZ } from './marco.mjs';
import { ico } from './alrededor.mjs';

const FLECHA_ABAJO = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';
const ICO_NO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 12h10"/></svg>';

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
<p class="vz-src">Fuente${fuentes.length > 1 ? 's' : ''}: ${fuentes.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</p>
</div>`;
}

// ---------- Antes y después: maquetas por servicio ----------
const marca = (n) => `<span class="vz-n" aria-hidden="true">${n}</span>`;

function instagram(despues) {
  const cel = (clase, txt = '') => `<span class="vz-ig-t ${clase}">${txt ? `<em>${txt}</em>` : ''}</span>`;
  const antes = [cel('t-gris'), cel('t-amar', 'FELIZ DÍA'), cel('t-vacia'), cel('t-foto'), cel('t-rosa', 'PROMO'), cel('t-foto2')];
  const nuevo = [cel('t-a', '¿Duele un implante?'), cel('t-f'), cel('t-b', 'Turnos de sábado'), cel('t-f2'), cel('t-c', 'El equipo'), cel('t-a2', '3 dudas antes de la ortodoncia')];
  if (!despues) {
    return `<div class="vz-ig is-antes">
<p class="vz-ig-bar"><b>tuconsultorio</b></p>
<div class="vz-ig-top"><span class="vz-ig-av is-gris"></span><p class="vz-ig-st"><span><b>38</b>publicaciones</span><span><b>212</b>seguidores</span><span><b>180</b>seguidos</span></p></div>
<div class="vz-ig-bio"><p><b>Tu Consultorio</b></p><p>Bienvenidos!! Consultas x privado</p></div>
<p class="vz-ig-btns"><span>Seguir</span><span>Mensaje</span></p>
<p class="vz-ig-hl is-vacio"><span><i></i>Fotos</span></p>
<p class="vz-ig-grid">${antes.join('')}</p>
<p class="vz-ig-pie">Última publicación: hace 7 semanas</p>
</div>`;
  }
  return `<div class="vz-ig is-despues">
<p class="vz-ig-bar"><b>tuconsultorio</b></p>
<div class="vz-ig-top"><span class="vz-ig-av"><b>TC</b></span><p class="vz-ig-st"><span><b>61</b>publicaciones</span><span><b>864</b>seguidores</span><span><b>190</b>seguidos</span></p></div>
<div class="vz-ig-bio vz-mk">${marca(1)}<p><b>Tu Consultorio</b> <span class="vz-ig-cat">Odontología</span></p><p>Odontología general, ortodoncia e implantes.</p><p>Av. Rivadavia 5200, Caballito.</p><p>Turnos por WhatsApp, de lunes a sábado.</p></div>
<p class="vz-ig-btns vz-mk">${marca(2)}<span class="is-on">${ico('whatsapp', 11)}WhatsApp</span><span>${ico('globo', 11)}Sitio web</span><span>${ico('ruta', 11)}Cómo llegar</span></p>
<p class="vz-ig-hl vz-mk">${marca(3)}<span><i></i>Turnos</span><span><i></i>Obras sociales</span><span><i></i>Equipo</span><span><i></i>Preguntas</span></p>
<p class="vz-ig-grid vz-mk">${marca(4)}${nuevo.join('')}</p>
<p class="vz-ig-pie is-ok">Última publicación: hace 2 días</p>
</div>`;
}

// Estrellas: s es la parte llena (1 = cinco estrellas).
const estrellas = (s = 1) => `<span class="vz-stars" style="--s:${s}"></span>`;
// El pie de cada pantalla: lo que cambió, en rojo antes y en verde después.
const pie = (despues, texto) => `<p class="vz-pie${despues ? ' is-ok' : ''}">${texto}</p>`;

// Ficha de negocio en Google Maps.
function ficha(despues) {
  const busca = `<p class="vz-gm-q">${ico('lupa', 12)}<span>Tu Consultorio</span></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-gm is-antes">${busca}
<div class="vz-gm-fotos is-vacio"><span>Sin fotos</span></div>
<div class="vz-gm-info"><p class="vz-gm-name">Tu Consultorio</p>
<p class="vz-gm-rate"><b>4,1</b>${estrellas(0.8)}<span class="vz-mut">(9) · Dentista</span></p>
<p class="vz-mut">Horario sin confirmar</p></div>
<p class="vz-gm-btns"><span>${ico('tel', 11)}Llamar</span><span>${ico('ruta', 11)}Cómo llegar</span></p>
<div class="vz-gm-nov is-vacio"><p class="vz-mut">Novedades</p><p>Este negocio todavía no publicó novedades.</p></div>
<div class="vz-gm-nov is-vacio"><p class="vz-mut">Reseñas</p><p>La última, de hace un año.</p></div>
${pie(false, 'Datos de cuando se creó la ficha')}
</div>`;
  }
  return `<div class="vz-scr vz-gm is-despues">${busca}
<div class="vz-gm-fotos vz-mk">${marca(1)}<i class="f1"></i><i class="f2"></i><i class="f3"></i></div>
<div class="vz-gm-info vz-mk">${marca(2)}<p class="vz-gm-name">Tu Consultorio</p>
<p class="vz-gm-rate"><b>4,8</b>${estrellas(0.96)}<span class="vz-mut">(64) · Odontólogo</span></p>
<p><span class="vz-ok">Abierto</span> · Cierra a las 19 h</p></div>
<p class="vz-gm-btns vz-mk">${marca(3)}<span>${ico('tel', 11)}Llamar</span><span>${ico('ruta', 11)}Cómo llegar</span><span class="is-on">${ico('globo', 11)}Sitio web</span><span>${ico('agenda', 11)}Turno</span></p>
<div class="vz-gm-nov vz-mk">${marca(4)}<p class="vz-mut">Novedad · hace 3 días</p><p><b>Turnos de sábado, de 9 a 13 h.</b> Pedilo por WhatsApp.</p></div>
<div class="vz-gm-nov"><p class="vz-mut">Reseñas · hace 1 semana</p><p>${estrellas(1)}</p><p>«Me atendieron enseguida y me explicaron todo.»</p></div>
${pie(true, 'Al día: fotos, horarios y novedades')}
</div>`;
}

// Reseñas de Google: la nota, la distribución y las últimas.
function resenas(despues) {
  const barras = (vs) => `<div class="vz-rv-dist">${vs.map((v, i) => `<p><span>${5 - i}</span><i style="--v:${v}"></i></p>`).join('')}</div>`;
  const resena = (ini, cuando, s, texto, resp) => `<div class="vz-rv-item"><p class="vz-rv-who"><span class="vz-rv-av">${ini}</span><span class="vz-mut">${cuando}</span></p><p>${estrellas(s)}</p><p>${texto}</p>${resp ? `<p class="vz-rv-resp"><b>Respuesta del propietario</b>${resp}</p>` : ''}</div>`;
  if (!despues) {
    return `<div class="vz-scr vz-rv is-antes">
<div class="vz-rv-head"><div><p class="vz-rv-nota">3,9</p>${estrellas(0.78)}<p class="vz-mut">7 reseñas</p></div>${barras([0.5, 0.15, 0.1, 0.15, 0.3])}</div>
${resena('M', 'Hace 8 meses', 0.4, 'Me tuvieron esperando 40 minutos.')}
${resena('J', 'Hace 1 año', 1, 'Excelente.')}
${pie(false, '2 reseñas sin responder')}
</div>`;
  }
  return `<div class="vz-scr vz-rv is-despues">
<div class="vz-rv-head vz-mk">${marca(1)}<div><p class="vz-rv-nota">4,8</p>${estrellas(0.96)}<p class="vz-mut">126 reseñas</p></div>${barras([1, 0.2, 0.06, 0.03, 0.04])}</div>
<div class="vz-mk">${marca(2)}${resena('L', 'Hace 2 días', 1, 'Me atendieron enseguida y me explicaron todo.', '¡Gracias, Laura! Te esperamos en el control.')}</div>
<div class="vz-mk">${marca(3)}${resena('D', 'Hace 5 días', 0.8, 'Muy buena atención. El turno se demoró un poco.', 'Gracias por avisarnos: ya sumamos turnos de sábado.')}</div>
${pie(true, 'Todas respondidas')}
</div>`;
}

// Búsqueda en Google desde el celular: el mapa y los resultados.
function busqueda(despues) {
  const q = `<p class="vz-gm-q">${ico('lupa', 12)}<span>ortodoncia en Caballito</span></p>`;
  const lugar = (n, s, yo) => `<p class="vz-bq-lugar${yo ? ' is-yo' : ''}"><b>${n}</b><span><b>${s}</b>${estrellas(s === '4,8' ? 0.96 : 0.9)}</span></p>`;
  const res = (url, t, d, yo) => `<div class="vz-bq-res${yo ? ' is-yo' : ''}"><p class="vz-mut">${url}</p><p class="vz-bq-t">${t}</p>${d ? `<p>${d}</p>` : ''}</div>`;
  const mapa = (yo) => `<div class="vz-bq-mapa"><i style="left:22%;top:60%"></i><i style="left:70%;top:30%"></i><i style="left:84%;top:72%"></i>${yo ? '<b style="left:46%;top:44%"></b>' : ''}</div>`;
  if (!despues) {
    return `<div class="vz-scr vz-bq is-antes">${q}
<div class="vz-bq-pack">${mapa(false)}${lugar('Otro consultorio', '4,7')}${lugar('Otra clínica dental', '4,5')}${lugar('Centro odontológico', '4,6')}</div>
${res('guiadedentistas.com.ar', 'Dentistas en Caballito: los 10 mejores')}
${res('otraclinica.com.ar › ortodoncia', 'Ortodoncia en CABA | Otra clínica')}
${pie(false, 'Tu consultorio no aparece')}
</div>`;
  }
  return `<div class="vz-scr vz-bq is-despues">${q}
<div class="vz-bq-pack vz-mk">${marca(1)}${mapa(true)}${lugar('Tu Consultorio', '4,8', true)}${lugar('Otro consultorio', '4,7')}</div>
<div class="vz-mk">${marca(2)}${res('tuconsultorio.com.ar › ortodoncia', 'Ortodoncia en Caballito | Tu Consultorio', 'Brackets y alineadores en Av. Rivadavia 5200. Turnos por WhatsApp.', true)}</div>
<p class="vz-bq-links vz-mk">${marca(3)}<span>Alineadores</span><span>Obras sociales</span><span>Turnos</span></p>
${pie(true, 'En el mapa y en los resultados')}
</div>`;
}

// Anuncio: antes, «Promocionar» en Instagram; después, anuncio de Google que lleva a su página.
function anuncio(despues) {
  if (!despues) {
    return `<div class="vz-scr vz-ad-m is-antes">
<p class="vz-po-head"><span class="vz-po-av is-gris"></span><span><b>tuconsultorio</b><em>Publicidad</em></span></p>
<div class="vz-ad-img"><b>PROMO</b><span>¡Consultanos!</span></div>
<p class="vz-ad-cta"><span>Más información</span>${ico('ruta', 11)}</p>
<p class="vz-mut">312 me gusta</p>
<div class="vz-ad-dest"><p class="vz-mut">Te lleva a</p><p><b>La portada de la web</b></p><p class="vz-mut">«Bienvenidos a Tu Consultorio»</p></div>
${pie(false, 'Consultas que trajo: no se sabe')}
</div>`;
  }
  return `<div class="vz-scr vz-ad-m is-despues">
<div class="vz-ad-g vz-mk">${marca(1)}<p class="vz-mut"><b>Patrocinado</b> · tuconsultorio.com.ar/implantes</p><p class="vz-bq-t">Implantes en Caballito · Turnos esta semana</p><p>Evaluación con radiografía incluida. Te respondemos por WhatsApp.</p></div>
<div class="vz-ad-land vz-mk">${marca(2)}<p class="vz-ad-land-t">Implantes dentales en Caballito</p><p class="vz-ad-li">${ico('check', 10)}Evaluación y presupuesto en la primera visita</p><p class="vz-ad-li">${ico('check', 10)}Turnos de lunes a sábado</p><p class="vz-ad-li">${ico('check', 10)}A dos cuadras del subte A</p></div>
<p class="vz-ad-wa vz-mk">${marca(3)}${ico('whatsapp', 12)}Pedir turno por WhatsApp</p>
<div class="vz-ad-met vz-mk">${marca(4)}<p><b>23</b><span>consultas esta semana</span></p></div>
${pie(true, 'Cada consulta, medida')}
</div>`;
}

// Un posteo de Instagram: antes, un flyer cargado; después, la portada de un carrusel.
function posteo(despues) {
  if (!despues) {
    return `<div class="vz-scr vz-po is-antes">
<p class="vz-po-head"><span class="vz-po-av is-gris"></span><span><b>tuconsultorio</b></span></p>
<div class="vz-po-img"><b class="vz-po-of">¡¡OFERTA!!</b><span class="vz-po-sub">BLANQUEAMIENTO + LIMPIEZA</span><i></i><i></i><i></i><i></i><em>CONSULTAR X PRIVADO</em></div>
<p class="vz-po-act"><i></i><i></i><i></i></p>
<p class="vz-po-cap"><b>tuconsultorio</b> Promo!!! consultar x privado</p>
${pie(false, 'Mucho texto, nada se lee')}
</div>`;
  }
  return `<div class="vz-scr vz-po is-despues">
<p class="vz-po-head vz-mk">${marca(1)}<span class="vz-po-av"><b>TC</b></span><span><b>tuconsultorio</b></span></p>
<div class="vz-po-img vz-mk">${marca(2)}<p class="vz-po-t">3 señales de que necesitás ortodoncia</p><p class="vz-po-desl">Deslizá ${ico('ruta', 10)}</p></div>
<p class="vz-po-act vz-mk">${marca(3)}<i></i><i></i><i></i><span class="vz-po-dots"><i class="on"></i><i></i><i></i><i></i><i></i></span></p>
<p class="vz-po-cap vz-mk">${marca(4)}<b>tuconsultorio</b> La tercera es la que más se pasa por alto. Turnos por WhatsApp: link en la bio.</p>
${pie(true, 'Se entiende en dos segundos')}
</div>`;
}

// Un reel: antes, grabado y subido; después, editado.
function reel(despues) {
  if (!despues) {
    return `<div class="vz-scr vz-rl is-antes">
<div class="vz-rl-vid"><i class="vz-rl-toma"></i></div>
<p class="vz-rl-dur">0:47</p>
<p class="vz-rl-cap"><b>tuconsultorio</b> video del consultorio</p>
${pie(false, 'Sin subtítulos, 47 segundos')}
</div>`;
  }
  return `<div class="vz-scr vz-rl is-despues">
<div class="vz-rl-vid"><i class="vz-rl-toma"></i>
<p class="vz-rl-hook vz-mk">${marca(1)}3 cosas que nadie te cuenta de la ortodoncia</p>
<p class="vz-rl-sub vz-mk">${marca(2)}Y la primera es que no duele como pensás</p>
<p class="vz-rl-bar"><i></i></p></div>
<p class="vz-rl-dur vz-mk">${marca(3)}0:18</p>
<p class="vz-rl-cap vz-mk">${marca(4)}<b>tuconsultorio</b> Guardalo para tu próxima consulta</p>
${pie(true, 'Subtitulado, 18 segundos')}
</div>`;
}

// Una conversación de WhatsApp a la noche.
function chat(despues) {
  const msj = (dir, texto, hora) => `<p class="vz-ch-m is-${dir}">${texto}<time>${hora}</time></p>`;
  const head = (estado) => `<p class="vz-ch-head"><span class="vz-po-av"><b>TC</b></span><span><b>Tu Consultorio</b><em>${estado}</em></span></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-ch is-antes">${head('últ. vez hoy a las 18:02')}
<div class="vz-ch-body">
${msj('in', 'Hola, ¿tienen turno para mañana?', '23:14')}
<p class="vz-ch-dia">Al otro día</p>
${msj('out', '¡Hola! Sí, ¿te queda a las 11?', '10:32')}
${msj('in', 'Ya conseguí en otro lado, gracias.', '10:40')}
</div>
${pie(false, 'Respondido 11 horas después')}
</div>`;
  }
  return `<div class="vz-scr vz-ch is-despues"><div class="vz-mk">${marca(1)}${head('en línea')}</div>
<div class="vz-ch-body">
${msj('in', 'Hola, ¿tienen turno para mañana?', '23:14')}
<div class="vz-mk">${marca(2)}${msj('out', '¡Hola! Soy el asistente automático de Tu Consultorio. Mañana tenés <b>10:30</b>, <b>12:00</b> o <b>17:15</b>. ¿Cuál te queda mejor?', '23:14')}</div>
${msj('in', 'A las 12', '23:15')}
<div class="vz-mk">${marca(3)}${msj('out', 'Listo, te reservé mañana a las 12:00. Te mando un recordatorio a la mañana.', '23:15')}</div>
</div>
${pie(true, 'Turno tomado a las 23:15')}
</div>`;
}

// Una web en el celular: antes, una plantilla genérica; después, una que dice qué hace y cómo escribirle.
function web(despues) {
  const url = (u) => `<p class="vz-wb-url">${ico('globo', 10)}<span>${u}</span></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-wb is-antes">${url('tuconsultorio.com.ar')}
<p class="vz-wb-nav"><b>TU CONSULTORIO</b><span class="vz-wb-burg"><i></i><i></i><i></i></span></p>
<div class="vz-wb-hero is-slider"><b>BIENVENIDOS</b><span>A NUESTRA WEB</span><span class="vz-wb-dots"><i class="on"></i><i></i><i></i></span></div>
<p class="vz-wb-h">Quiénes somos</p>
<p class="vz-wb-txt">Somos una empresa líder con años de experiencia, comprometida con la excelencia y la calidad en cada servicio.</p>
<p class="vz-wb-txt">Nuestra misión es brindar soluciones integrales a nuestros clientes.</p>
${pie(false, 'No dice qué hacés ni cómo escribirte')}
</div>`;
  }
  return `<div class="vz-scr vz-wb is-despues">${url('tuconsultorio.com.ar')}
<p class="vz-wb-nav"><b>Tu Consultorio</b><span class="vz-wb-mini">Pedir turno</span></p>
<div class="vz-wb-hero vz-mk">${marca(1)}<p class="vz-wb-t">Odontología en Caballito</p><p>Implantes, ortodoncia y limpieza. Turnos de lunes a sábado.</p></div>
<p class="vz-wb-btn vz-mk">${marca(2)}${ico('whatsapp', 12)}Pedir turno por WhatsApp</p>
<p class="vz-wb-rev vz-mk">${marca(3)}<b>4,8</b>${estrellas(0.96)}<span class="vz-mut">126 reseñas en Google</span></p>
<p class="vz-wb-serv vz-mk">${marca(4)}<span>Implantes</span><span>Ortodoncia</span><span>Limpieza</span><span>Urgencias</span></p>
${pie(true, 'Se entiende en la primera pantalla')}
</div>`;
}

// A dónde llega un anuncio: antes, la portada de la web; después, una landing de esa promo.
function landing(despues) {
  if (!despues) {
    return `<div class="vz-scr vz-wb is-antes"><p class="vz-wb-url">${ico('globo', 10)}<span>tuconsultorio.com.ar</span></p>
<p class="vz-ld-menu"><span>Inicio</span><span>Nosotros</span><span>Servicios</span><span>Galería</span><span>Blog</span><span>Novedades</span><span>Contacto</span></p>
<div class="vz-wb-hero is-slider"><b>BIENVENIDOS</b><span class="vz-wb-dots"><i class="on"></i><i></i><i></i></span></div>
<p class="vz-wb-h">Nuestros servicios</p>
<p class="vz-ld-grid"><i></i><i></i><i></i><i></i><i></i><i></i></p>
${pie(false, 'La promo del anuncio no aparece')}
</div>`;
  }
  return `<div class="vz-scr vz-wb vz-ld is-despues"><p class="vz-wb-url">${ico('globo', 10)}<span>tuconsultorio.com.ar/blanqueamiento</span></p>
<div class="vz-wb-hero vz-mk">${marca(1)}<p class="vz-ld-tag">Promo de diciembre</p><p class="vz-wb-t">Blanqueamiento en una sesión</p><p>Evaluación incluida. Turnos esta semana en Caballito.</p></div>
<div class="vz-ld-li vz-mk">${marca(2)}<p>${ico('check', 10)}Cuánto dura y cómo cuidarlo</p><p>${ico('check', 10)}Si tenés sensibilidad, te lo decimos antes</p><p>${ico('check', 10)}Pagás con tarjeta o transferencia</p></div>
<div class="vz-ld-rev vz-mk">${marca(3)}<p>${estrellas(1)}</p><p>«Me explicaron todo y quedé muy contenta.» · Paula</p></div>
<p class="vz-wb-btn vz-mk">${marca(4)}${ico('whatsapp', 12)}Quiero mi turno</p>
${pie(true, 'Un solo objetivo: que te escriban')}
</div>`;
}

// Vender por mensaje contra una ficha de producto con todo a la vista.
function tienda(despues) {
  const msj = (dir, texto, hora) => `<p class="vz-ch-m is-${dir}">${texto}<time>${hora}</time></p>`;
  if (!despues) {
    return `<div class="vz-scr vz-ch is-antes"><p class="vz-ch-head"><span class="vz-po-av is-gris"></span><span><b>tutienda</b><em>Mensajes de Instagram</em></span></p>
<div class="vz-ch-body">
${msj('in', 'Hola! precio?', '14:02')}
${msj('in', '¿Hay en talle M?', '14:03')}
${msj('in', '¿Hacen envíos a Córdoba?', '14:05')}
<p class="vz-ch-dia">7 horas después</p>
${msj('out', 'Hola! Sale $28.900. En M no nos queda, hay S y L.', '21:40')}
${msj('in', 'Ah ok, gracias.', '21:52')}
</div>
${pie(false, 'Una venta perdida por mensaje')}
</div>`;
  }
  return `<div class="vz-scr vz-wb vz-td is-despues"><p class="vz-wb-url">${ico('globo', 10)}<span>tutienda.com.ar/remera-de-lino</span></p>
<div class="vz-td-img"></div>
<div class="vz-td-info vz-mk">${marca(1)}<p class="vz-wb-t">Remera de lino</p><p class="vz-td-precio">$28.900</p><p class="vz-mut">3 cuotas sin interés</p></div>
<p class="vz-td-talles vz-mk">${marca(2)}<span>S</span><span class="is-no">M</span><span class="is-on">L</span><span>XL</span></p>
<p class="vz-td-envio vz-mk">${marca(3)}${ico('ruta', 11)}Envío a Córdoba: $4.200 · llega en 3 días</p>
<p class="vz-td-pagar vz-mk">${marca(4)}Comprar con Mercado Pago</p>
${pie(true, 'La venta se hace sola')}
</div>`;
}

// Planillas y mensajes contra un panel propio.
function panel(despues) {
  if (!despues) {
    const filas = [
      ['Juan P.', 'jue 10', '¿pagó?', 'llamar'], ['Ana G.', '???', 'pagó', ''], ['Diego R.', 'vie 11', 'NO', 'VER'],
      ['Laura M.', 'jue 10', 'seña', 'wsp'], ['', '', '', ''], ['Pablo', 'lun?', '', 'cambió'], ['Sofía T.', 'vie 11', 'pagó', ''],
    ];
    return `<div class="vz-scr vz-pn is-antes"><p class="vz-pn-file">turnos_FINAL_v3.xlsx</p>
<div class="vz-pn-xl"><p class="is-cab"><span>Cliente</span><span>Día</span><span>Pago</span><span>Notas</span></p>${filas.map((f, i) => `<p class="${i % 3 === 2 ? 'is-roja' : i % 3 === 0 ? 'is-amar' : ''}">${f.map((c) => `<span>${c}</span>`).join('')}</p>`).join('')}</div>
<p class="vz-pn-hojas"><span class="is-on">Turnos</span><span>Pagos</span><span>Hoja3</span><span>COPIA</span></p>
${pie(false, 'Tres planillas y el WhatsApp')}
</div>`;
  }
  const turno = (h, n, est, cls) => `<p class="vz-pn-t"><b>${h}</b><span>${n}</span><em class="${cls}">${est}</em></p>`;
  return `<div class="vz-scr vz-pn is-despues"><p class="vz-pn-head"><b>Panel</b><span class="vz-mut">Hoy, jueves</span></p>
<div class="vz-pn-cards vz-mk">${marca(1)}<p><b>18</b><span>Turnos hoy</span></p><p><b>3</b><span>Por confirmar</span></p><p><b>2</b><span>Pagos pendientes</span></p><p><b>5</b><span>Clientes nuevos</span></p></div>
<div class="vz-pn-lista vz-mk">${marca(2)}<p class="vz-mut">Próximos</p>${turno('10:30', 'Laura M.', 'Confirmado', 'ok')}${turno('11:15', 'Diego R.', 'Por confirmar', 'es')}${turno('12:00', 'Ana G.', 'Pagado', 'ok')}</div>
<p class="vz-pn-btn vz-mk">${marca(3)}${ico('campana', 11)}Recordatorios enviados a las 9:00</p>
${pie(true, 'Todo en un solo lugar')}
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
<div class="vz-ad-lado"><p class="vz-tag">Antes</p><div class="vz-phone">${m(false)}</div></div>
<div class="vz-ad-lado"><p class="vz-tag is-on">Después</p><div class="vz-phone">${m(true)}</div></div>
</div>
<figcaption class="vz-aviso">${esc(aviso)}${desc ? `<span class="vz-sr"> ${esc(desc)}</span>` : ''}</figcaption>
</figure>
<ol class="vz-ad-notas">${notas.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${d}</span></li>`).join('')}</ol>
</div>`;
}

// ---------- Comparación: dos columnas, una resaltada ----------
// cab: ['', 'Si lo hacés vos', 'Con Maná']; filas: [[tema, izquierda, derecha]]; pie (opcional)
function compara({ cab, filas, pie }) {
  return `<div class="vz-cmp-wrap">
<table class="vz-cmp">
<thead><tr><td></td><th scope="col">${esc(cab[1])}</th><th scope="col" class="is-on">${esc(cab[2])}</th></tr></thead>
<tbody>
${filas.map(([t, a, b]) => `<tr><th scope="row">${esc(t)}</th><td data-l="${esc(cab[1])}"><span class="vz-cmp-c">${ICO_NO}<span>${esc(a)}</span></span></td><td class="is-on" data-l="${esc(cab[2])}"><span class="vz-cmp-c">${ico('check', 18)}<span>${esc(b)}</span></span></td></tr>`).join('\n')}
</tbody>
</table>
${pie ? `<p class="vz-cmp-pie">${pie}</p>` : ''}
</div>`;
}

// ---------- Informe de ejemplo ----------
// titulo, aviso, pasos: [[etiqueta, número]] (el embudo del mes), semanas: { titulo, datos: [[etiqueta, número]] },
// nota: { titulo, texto } (qué cambia el mes que viene)
function informe({ titulo, aviso, pasos, pasosTitulo = 'Del alcance a la consulta', embudo = true, semanas, nota }) {
  const num = (n) => n.toLocaleString('es-AR');
  const pct = (a, b) => `${Math.round((b / a) * 100)} %`;
  const max = Math.max(...semanas.datos.map(([, v]) => v));
  return `<figure class="vz-inf">
<div class="vz-inf-head"><p class="d">${esc(titulo)}</p><p class="vz-tag">${esc(aviso)}</p></div>
<div class="vz-inf-body">
<div class="vz-inf-col">
<p class="vz-inf-k">${esc(pasosTitulo)}</p>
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
<figcaption class="vz-inf-nota"><b>${esc(nota.titulo)}</b><span>${esc(nota.texto)}</span></figcaption>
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
<p class="vz-src">Fuente${fuentes.length > 1 ? 's' : ''}: ${fuentes.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</p>
</div>`;
}

// ---------- La semana en horas: cuándo atiende una persona y cuándo nadie ----------
// abre/cierra: horario de una persona de lunes a viernes; fuentes (opcional) para el dato del texto.
function horas({ abre = 9, cierra = 18, fuentes = [] }) {
  const dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const tuyas = 5 * (cierra - abre);
  const grilla = (agente) => dias.map((d, di) => `<p><span>${d}</span>${Array.from({ length: 24 }, (_, h) => {
    const vos = di < 5 && h >= abre && h < cierra;
    return `<i class="${vos ? 'is-vos' : agente ? 'is-ag' : ''}"></i>`;
  }).join('')}</p>`).join('');
  const lado = (agente, titulo, valor, aria) => `<figure class="vz-hs-lado"><p class="vz-tag${agente ? ' is-on' : ''}">${titulo}</p><div class="vz-hs-grid" role="img" aria-label="${esc(aria)}">${grilla(agente)}<p class="vz-hs-x" aria-hidden="true"><span></span><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span></p></div><figcaption><b class="d">${valor}</b><span>horas de la semana con alguien que contesta</span></figcaption></figure>`;
  return `<div class="vz-hs">
<div class="vz-hs-par">
${lado(false, 'Sin agente', `${tuyas} de 168`, `Sin agente: se contesta ${tuyas} de las 168 horas de la semana, de lunes a viernes de ${abre} a ${cierra}`)}
${lado(true, 'Con agente', '168 de 168', 'Con agente: se contesta las 168 horas de la semana')}
</div>
<p class="vz-vc-ley"><span><i class="is-vos"></i>Atendés vos</span><span><i class="is-ag"></i>Contesta el agente</span><span><i class="is-nadie"></i>Nadie contesta</span></p>
<p class="vz-aviso vz-hs-nota">Ejemplo: un negocio abierto de lunes a viernes de ${abre} a ${cierra} h.</p>
${fuentes.length ? `<p class="vz-src">Fuente: ${fuentes.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</p>` : ''}
</div>`;
}

// ---------- Antes y después reales: la web que tenían y la propuesta de Maná ----------
// slugs: proyectos de proyectos/proyectos.json con `antes.home` y `capturas.home`. Un comparador que se arrastra (main.js,
// [data-sl]); sin JS queda partido al medio. Ninguno está marcado como contratado: se rotulan como propuesta.
const PROYECTOS = (() => {
  const p = JSON.parse(readFileSync(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
  return new Map((Array.isArray(p) ? p : p.proyectos).map((x) => [x.slug, x]));
})();
function antesReal({ slugs, nota }) {
  const item = (slug) => {
    const p = PROYECTOS.get(slug);
    if (!p || !p.antes || !p.antes.home || !p.capturas || !p.capturas.home) throw new Error(`visuales.mjs: "${slug}" no tiene captura de antes y después en proyectos.json.`);
    return `<figure class="vz-ar">
<div class="vz-ar-sl" data-sl style="--p:50%">
<img class="vz-ar-a" src="${esc(p.antes.home)}" alt="La web que tenía ${esc(p.nombre)}" width="1440" height="900" loading="lazy" decoding="async">
<img class="vz-ar-d" src="${esc(p.capturas.home)}" alt="La propuesta de Maná para ${esc(p.nombre)}" width="1440" height="900" loading="lazy" decoding="async">
<span class="vz-ar-tag is-a">Antes</span><span class="vz-ar-tag is-d">Propuesta de Maná</span>
<span class="vz-ar-h" aria-hidden="true"><i></i></span>
<input type="range" min="0" max="100" value="50" aria-label="Comparar la web anterior de ${esc(p.nombre)} con la propuesta de Maná">
</div>
<figcaption><span><b>${esc(p.nombre)}</b><span class="vz-mut">${esc([p.rubro, p.lugar].filter(Boolean).join(' · '))}</span></span><a class="ulink" href="/proyectos/${esc(p.slug)}/">Ver la ficha</a></figcaption>
</figure>`;
  };
  return `<div class="vz-ars">
<div class="vz-ars-grid">${slugs.map(item).join('\n')}</div>
${nota ? `<p class="vz-aviso vz-ars-nota">${nota}</p>` : ''}
</div>`;
}

// ---------- Motivos: por qué se pierde algo, cuánto pesa cada uno y cómo lo resolvemos ----------
// filas: [[motivo, porcentaje, cómo lo resolvemos]]; fuentes: [[texto, url]]
function motivos({ filas, fuentes }) {
  const max = Math.max(...filas.map(([, x]) => x));
  return `<div class="vz-mo">
<ul class="vz-mo-filas">
${filas.map(([t, x, s]) => `<li><p class="vz-mo-t">${esc(t)}</p><p class="vz-mo-bar"><i style="--f:${(x / max).toFixed(3)}"></i><b>${x} %</b></p><p class="vz-mo-s">${ico('check', 14)}<span>${esc(s)}</span></p></li>`).join('\n')}
</ul>
<p class="vz-src">Fuente${fuentes.length > 1 ? 's' : ''}: ${fuentes.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</p>
</div>`;
}

// ---------- Piezas reales ----------
// imagenes: [[src, alt]]; pie (HTML)
function piezas({ imagenes, pie }) {
  return `<div class="vz-piezas">
<ul class="vz-piezas-grid">${imagenes.map(([src, alt]) => `<li><img src="${esc(src)}" alt="${esc(alt)}" width="720" height="900" loading="lazy" decoding="async"></li>`).join('')}</ul>
${pie ? `<p class="vz-piezas-pie">${pie}</p>` : ''}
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

export function visual(v) {
  const f = TIPOS[v.tipo];
  if (!f) throw new Error(`visuales.mjs no conoce el tipo "${v.tipo}".`);
  return f(v);
}
