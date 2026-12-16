// Arma las imágenes de redes del plan mensual: ocho series, una por servicio, con 5 posteos (1080×1350) y 5 historias
// (1080×1920) cada una, más el texto para publicar cada pieza. Las historias del plan completo son distintas: diez,
// informativas, para dejar fijas en una destacada del perfil, con su portada.
//
//   node herramientas/proyectos/plan-mensual.mjs                      todas
//   node herramientas/proyectos/plan-mensual.mjs plan-google plan-redes   solo esas series
//
// Deja en redes/servicios/<serie>/ las carpetas posteos/ e historias/, los posteos.json e historias.json que lee el banco
// del admin (npm run banco) y historias.md con los textos de la serie; y en redes/servicios/textos-plan-mensual.md, los
// textos de las ocho juntos.
//
// Lo que incluye el plan sale de src/plan-venta.js del repo del admin (pestaña «Plan de venta»): si allá cambia una
// cantidad, se cambia acá y se vuelve a correr. Los precios no van en las imágenes a propósito: se dicen en la reunión.

import { chromium } from 'playwright-core';
import { mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  TAMANO, pieza, documento, ico, estrellas, chat, noti, buscador, mapa, ficha, resena, agenda, notas, lista, dias, resultados,
  calendario, instagram, celular, foto, ventana, globo, columnas, acento, anillos, qr, datos, indice, pasos, pildora, portada,
} from './plan-mensual-maquetas.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SALIDA = path.join(RAIZ, 'redes', 'servicios');

// La historia 3 de cada serie deja libre la mitad de abajo: ahí se pone el sticker desde Instagram.
const pregunta = (titulo, t = 150) => ({ fondo: 'papel', titulo, t, pie: false, atras: acento(760, 1080, 300, 1150) });
// La historia 5 pide una sola cosa: que respondan con una palabra.
const cierre = (titulo, palabra, sub, t = 116) => ({
  fondo: 'azul', titulo, t, alinear: 'abajo', pie: false, atras: anillos(880, 330),
  medio: `<span class="resp" style="font-size:${palabra.length > 8 ? 120 : 160}px">${palabra}</span><p class="lead" style="margin-top:48px"><b>Respondé esta historia con esa palabra.</b> ${sub}</p>`,
});

// El mismo aviso que WHATSAPP_PENDIENTE en src/plan-venta.js del admin. Cuando Meta apruebe la cuenta, pasarlo a false y
// volver a correr plan-mensual: saca los «Próximamente» de la destacada.
const WHATSAPP_PENDIENTE = true;
const PRONTO = WHATSAPP_PENDIENTE ? 'Próximamente' : '';
// Una historia informativa por servicio: qué es, un ejemplo y qué incluye, siempre en el mismo lugar.
const servicio = (n, nombre, { ejemplo, incluye, ...resto }) => ({
  tipo: nombre, etiqueta: `(0${n}) Servicio`, titulo: `${nombre}.`, t: 112, hueco: 52, pie: false, medio: `<div class="ej">${ejemplo}</div>${datos(incluye)}`, ...resto,
});

const SERIES = [
  // ---------------------------------------------------------------- 1. El plan completo
  {
    slug: 'plan-mensual', nombre: 'El plan mensual', etiqueta: 'Plan mensual', pie: 'Plan mensual de Maná',
    aviso: 'Tener en cuenta: los posteos nombran el agente en WhatsApp y los recordatorios, que arrancan cuando Meta apruebe la cuenta de Maná. Si alguien pregunta, decírselo. Las historias ya lo aclaran.',
    posteos: [
      {
        tipo: 'Todo en una cuota', fondo: 'noche', t: 116, pie: false,
        titulo: 'Tu web, Google, WhatsApp y redes. Una sola cuota.',
        medio: `<div class="abs" style="left:-30px;top:20px">${celular(foto('oyrsa/movil.webp'), { w: 380, h: 800 })}</div>
<div class="abs" style="left:330px;top:0;width:574px">${noti({ t: 'Turno confirmado', h: '22:48', p: 'Laura, jueves a las 16:00.', i: 'agenda' })}</div>
<div class="abs" style="left:330px;top:196px;width:574px">${ficha({ botones: false })}</div>
<div class="abs" style="left:330px;top:496px;width:574px">${calendario('padding:30px 30px 28px')}</div>`,
        txt: `La web por un lado, las redes por otro, el WhatsApp cuando podés y Google nunca.\n\nArmamos un plan mensual que junta todo eso: web, perfil de Google, reseñas, un agente que contesta a cualquier hora, recordatorio de turnos y redes. Una cuota por mes, y hablás siempre con las mismas personas.\n\n¿Cuál de esas cosas te está faltando hoy? Contanos en los comentarios.`,
      },
      {
        tipo: 'Cinco contactos', titulo: 'Cinco contactos para <u>una sola cosa</u>.', t: 112,
        medio: `<div class="card" style="padding:8px 40px">${[
          ['El que hizo la web', 'Último mensaje: hace 8 meses', '#D5DBE2'], ['El del hosting', 'Factura vencida', '#F2C9A7'], ['La chica de las redes', '«Esta semana te paso algo»', '#BDB4F0'],
          ['Mi sobrino (Google)', '«¿Cuál era la clave?»', '#9FD8C4'], ['WhatsApp del negocio', '14 mensajes sin leer', '#56B3F2'],
        ].map(([n, d, c], i) => `<div style="display:flex;align-items:center;gap:28px;padding:24px 0;${i ? 'border-top:2px solid #E3E7EC' : ''}"><span class="av" style="background:${c}">${ico('persona', 42)}</span><span><b style="display:block;font-size:38px;font-weight:600;line-height:1.2">${n}</b><em style="font-size:31px;color:#5A6472">${d}</em></span></div>`).join('')}</div>`,
        txt: `Para cambiar un horario, tres mensajes a tres personas distintas.\n\nCuando cada cosa la hace alguien diferente, nadie mira el conjunto: la web dice una cosa, Google otra e Instagram otra.\n\nCon el plan mensual hablás con un solo equipo, que se ocupa de todo.\n\nMandáselo a quien tenga esta agenda de contactos.`,
      },
      {
        tipo: 'Qué incluye', fondo: 'papel', titulo: 'Todo lo que incluye.', t: 92, hueco: 46,
        medio: lista([
          ['Tu web', 'Con hosting y hasta 3 cambios chicos por mes.'],
          ['Google', 'Perfil al día, 2 novedades por mes y reseñas respondidas.'],
          ['Agente 24/7', 'Contesta en WhatsApp y en la web.'],
          ['Turnos', 'Recordatorio el día antes y pedido de reseña después.'],
          ['Redes', '8 posteos y 2 reels, con calendario aprobado por vos.'],
          ['Informe', 'Qué hicimos y cuántas consultas entraron.'],
        ], 'ap'),
        txt: `Guardalo: esto es todo lo que incluye el plan mensual.\n\nNo dice "marketing integral": es una lista, con cantidades, y cada mes un informe de una página donde ves qué se hizo.\n\nLa permanencia es de 6 meses, porque la web va incluida.\n\nLa inversión en publicidad, si querés hacerla, va aparte y la pagás directo a Google o a Meta.\n\n¿Querés ver cómo quedaría para tu negocio? Escribinos por mensaje.`,
      },
      {
        tipo: 'Los primeros días', fondo: 'azul', titulo: 'Los primeros 15 días.', t: 116,
        medio: dias([['Día 1', 'Anotamos cómo estás hoy, para comparar después.'], ['Días 2 y 3', 'Ordenamos tu perfil de Google.'], ['Días 3 a 5', 'Vamos a tu negocio: fotos, videos y charla con vos.'], ['Días 5 a 12', 'Armamos la web y cargamos el agente.'], ['Día 15', 'Web publicada y agente prendido.']]),
        pie: 'Días hábiles, con tu material',
        txt: `¿Qué pasa después de decir que sí?\n\nEl primer día no tocamos nada: anotamos cómo estás. Cuántas reseñas tenés, cuánto tardás en contestar, cuántas llamadas llegan desde Google. Sin ese dato no hay forma de saber si algo mejoró.\n\nDespués arranca todo lo demás. Los días son hábiles y corren desde que nos pasás el material.\n\nEscribinos por mensaje y te contamos el resto.`,
      },
      {
        tipo: 'El informe', fondo: 'tinta', titulo: 'No prometemos clientes.<br>Mostramos qué pasó.', t: 84,
        medio: `<div class="card" style="padding:44px 48px;width:904px"><p class="mono gris" style="font-size:25px;text-transform:uppercase">Informe del mes · una página</p>${[['Consultas por WhatsApp', 'y cuántas fuera de hora'], ['Llamadas desde Google', 'y pedidos de cómo llegar'], ['Reseñas nuevas', 'y tu nota actual'], ['Qué hicimos', 'y qué sigue el mes que viene']].map(([a, b]) => `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:25px 0;border-top:2px solid #E3E7EC;margin-top:${a[0] === 'C' ? 24 : 0}px"><b style="font-weight:600;font-size:37px;white-space:nowrap">${a}</b><span class="gris" style="font-size:29px;white-space:nowrap">${b}</span></div>`).join('')}</div>`,
        bajada: 'Cada número va al lado de cómo estaba el primer día.',
        txt: `Si alguien te garantiza una cantidad de clientes, desconfiá: eso no depende solo de quien te hace el marketing.\n\nLo que sí podemos hacer es trabajar todos los meses y mostrarte qué pasó, en una página que se lee en dos minutos desde el celular. Con el número de hoy al lado del número del primer día.\n\n¿Alguna vez te mostraron un informe que se entienda? Contanos.`,
      },
    ],
    // Para dejar fijas en la destacada «Plan mensual»: las lee alguien que entra al perfil y no conoce Maná. Informan:
    // una historia por servicio, con qué es, un ejemplo y qué incluye. Sin preguntas, sin stickers y sin vencimiento.
    destacada: 'Plan mensual',
    historias: [
      {
        tipo: 'Qué incluye', fondo: 'noche', titulo: 'Qué incluye el plan mensual.', t: 124,
        bajada: 'Una cuota por mes para que a un negocio lo encuentren, lo elijan y le escriban.',
        alinear: 'abajo', pie: false, medio: indice([['Página web'], ['Perfil de Google'], ['Aparecer en Google'], ['Reseñas'], ['Redes'], ['Agente 24/7'], ['Recordatorio de turnos', PRONTO]]),
      },
      servicio(1, 'Página web', {
        bajada: 'Hecha a medida, con la marca y las fotos del negocio.',
        ejemplo: `<div style="display:flex;justify-content:space-between;padding:0 14px">${['bramanti-m1.webp', 'florpassini-m1.webp', 'oyrsa/movil.webp'].map((f) => celular(foto(f), { w: 264, h: 566, s: 'border-radius:48px' })).join('')}</div>`,
        incluye: ['5 páginas, con los textos escritos', 'Hosting y mantenimiento', 'Hasta 3 cambios chicos por mes'],
      }),
      servicio(2, 'Perfil de Google', {
        bajada: 'La ficha que se ve al buscar un negocio en Google o en Maps.',
        ejemplo: ficha({ arriba: mapa(904, 220, { yo: [44, 80], pines: [[14, 30], [86, 40]] }) }),
        incluye: ['Datos, servicios y fotos en orden', 'Horarios al día, también en feriados', '2 novedades publicadas por mes'],
      }),
      servicio(3, 'Aparecer en Google', {
        fondo: 'azul', bajada: 'Trabajamos la web para que aparezca cuando buscan ese servicio en la zona.',
        ejemplo: `<div class="pila" style="gap:28px">${buscador('veterinaria en caballito')}<div class="card" style="padding:38px 44px 42px"><p class="gris" style="font-size:30px">tunegocio.com.ar</p><b style="display:block;margin-top:10px;font-size:44px;font-weight:600;line-height:1.2;color:#1E5FA8">Veterinaria en Caballito</b><p style="margin-top:12px;font-size:34px;line-height:1.38;color:#3D4550">Consultas, vacunas y cirugías. Horarios, dirección y turnos por WhatsApp.</p></div></div>`,
        incluye: ['Textos según lo que la gente busca', '1 página o nota nueva por mes', 'Los resultados llevan meses'],
      }),
      servicio(4, 'Reseñas', {
        bajada: 'Las opiniones de Google, que se leen antes de elegir.',
        ejemplo: resena({ quien: 'Laura', ini: 'L', t: 'Me atendieron en horario y me explicaron todo.', r: 'Gracias por contarlo, Laura. Te esperamos.' }),
        incluye: ['Cartel con QR para el mostrador', 'Mensaje listo para pedirlas', 'Respuesta a todas, buenas y malas'],
      }),
      servicio(5, 'Redes', {
        bajada: 'Instagram y Facebook, con fotos y videos hechos en el negocio.',
        ejemplo: calendario('padding:30px 34px 32px;width:760px;align-self:center'),
        incluye: ['8 posteos y 2 reels por mes', 'Vamos a grabar: una visita de 2 horas', 'Nada se publica sin aprobación'],
      }),
      servicio(6, 'Agente 24/7', {
        fondo: 'noche', bajada: 'Un asistente automático que contesta consultas a cualquier hora.',
        ejemplo: chat([['c', '¿Atienden los sábados?', '23:14'], ['n', 'Sí, de 9 a 13. Soy el asistente automático. ¿Te tomo el pedido de turno?', '23:14']], { sub: 'asistente automático' }),
        incluye: ['Usa solo los datos del negocio', 'Si no sabe algo, avisa a una persona', WHATSAPP_PENDIENTE ? 'En la web. Pronto, también en WhatsApp' : 'En la web y en WhatsApp'],
      }),
      servicio(7, 'Recordatorio de turnos', {
        ...(PRONTO && { titulo: `Recordatorio<br>de turnos.<span class="tag b">${PRONTO}</span>` }), bajada: 'Un WhatsApp 24 horas antes, para confirmar o cambiar.',
        ejemplo: chat([['n', 'Hola, Marcos. Te recordamos tu turno de mañana, jueves, a las 16:00.', '16:00'], ['b', ['Confirmo', 'Lo cambio'], 0]]),
        incluye: ['Sale solo, sin llamar uno por uno', 'Funciona con Google Calendar', 'Después de la visita, pide la reseña'],
      }),
      {
        tipo: 'Cómo funciona', etiqueta: 'Condiciones', fondo: 'papel', titulo: 'Cómo funciona.', t: 124, pie: false,
        medio: lista([
          ['Una cuota por mes', 'La web va incluida, no se paga aparte.'],
          ['6 meses de permanencia', 'Después se sigue mes a mes.'],
          ['Todo a nombre del cliente', 'Dominio, Google y redes, desde el primer día. La web, al completar los 6 meses.'],
          ['Un informe por mes', 'Una página: qué se hizo y cuántas consultas entraron.'],
        ], 'am'),
      },
      {
        tipo: 'Cómo empezar', etiqueta: 'Contacto', fondo: 'azul', titulo: 'Cómo empezar.', t: 124, pie: false, atras: anillos(980, 1800),
        medio: `<div class="ej">${pasos([
          ['Un mensaje', 'Contanos de qué es tu negocio. Respondemos en menos de 24 h hábiles.'],
          ['Una reunión de 20 minutos', 'Por videollamada, con una muestra de cómo quedaría tu web. No tiene costo.'],
          ['Arrancamos', 'La web se publica en 15 días hábiles desde que nos pasás el material.'],
        ])}</div>${pildora('Escribinos por mensaje')}`,
      },
    ],
  },

  // ---------------------------------------------------------------- 2. La web
  {
    slug: 'plan-web-incluida', nombre: 'Web incluida', etiqueta: 'Tu web',
    posteos: [
      {
        tipo: 'Web incluida', titulo: 'Tu web viene <u>con el plan</u>.', t: 124, pie: false,
        medio: `<div class="abs" style="left:0;top:20px;width:1060px">${ventana('bramantiarquitectos.manaestudio.ar', foto('bramanti-1.webp'))}</div><div class="abs" style="left:-20px;top:300px">${celular(foto('bramanti-m1.webp'), { w: 330, h: 690 })}</div>`,
        txt: `La web es el lugar donde te eligen. Por eso está adentro del plan mensual y no se cobra por separado.\n\nLa diseñamos para tu negocio, escribimos los textos, la publicamos y la mantenemos. La de la foto es la de Bramanti Arquitectos.\n\n¿Tu negocio ya tiene web? Contanos cómo te va con ella.`,
      },
      {
        tipo: 'No es gratis', fondo: 'azul', titulo: 'No es gratis. Está incluida.', t: 164, alinear: 'abajo', pie: 'Incluida en el plan mensual', atras: acento(930, 380, 220, 620, 'background:#fff'),
        medio: '<p class="lead" style="font-size:42px;max-width:800px">La pagás dentro de la cuota durante los primeros 6 meses. <b>Después es tuya.</b> El dominio está a tu nombre desde el primer día.</p>',
        txt: `"Web gratis" suena bien hasta que preguntás de quién es.\n\nLa nuestra no es gratis: está incluida. La pagás con la cuota del plan, que tiene una permanencia de 6 meses, y cuando los completás la web es tuya. El dominio, el perfil de Google y el Instagram están a tu nombre siempre.\n\nAntes de firmar con cualquiera, preguntá eso: ¿de quién es si me voy?\n\nGuardalo para cuando lo necesites.`,
      },
      {
        tipo: 'Primero el celular', fondo: 'noche', titulo: 'Primero, el celular.', t: 128, pie: false, bajada: 'Tres webs que hicimos, como se ven en el teléfono.',
        medio: `<div class="abs" style="left:-48px;top:70px">${celular(foto('florpassini-m1.webp'), { w: 330, h: 714 })}</div><div class="abs" style="left:287px;top:0">${celular(foto('oyrsa/movil.webp'), { w: 330, h: 714 })}</div><div class="abs" style="left:622px;top:70px">${celular(foto('bramanti-m2.webp'), { w: 330, h: 714 })}</div>`,
        txt: `Tu cliente no está sentado frente a una computadora. Está en el colectivo, con el celular en una mano.\n\nPor eso diseñamos primero esa pantalla y después la llevamos a la computadora. WhatsApp, llamar y cómo llegar quedan a un toque.\n\nAbrí tu web en el celular ahora: ¿en cuántos toques te pueden escribir?`,
      },
      {
        tipo: 'Qué trae', fondo: 'papel', titulo: 'Qué trae la web del plan.', t: 100,
        medio: lista([['5 páginas hechas para tu negocio', 'Con tus servicios, tu zona y tus fotos.'], ['Los textos, escritos', 'Nos contás qué hacés y lo escribimos nosotros.'], ['Consultas a tu WhatsApp', 'Con los datos que necesitás para contestar.'], ['Hosting y mantenimiento', 'No tenés que acordarte de ninguna factura más.'], ['Hasta 3 cambios chicos por mes', 'Un horario, un servicio, una foto.']]),
        txt: `Cinco páginas, los textos, el hosting y los cambios de todos los meses.\n\nLo que más cuesta de una web nueva no es el diseño: es sentarse a escribir qué hacés. De eso también nos ocupamos. Nos contás en una charla y lo escribimos.\n\nGuardalo para comparar cuando pidas un presupuesto.`,
      },
      {
        tipo: 'Cambios', titulo: 'Cambiar un horario no puede tardar <u>tres meses</u>.', t: 96,
        medio: chat([['c', 'Hola, desde enero cerramos los sábados. ¿Lo cambian en la web?', '10:12'], ['n', 'Sí. Lo cambiamos también en Google.', '10:20'], ['n', 'Listo, ya está en los dos lados.', '11:05']], { nombre: 'Maná', sub: 'tu web y tu Google', ini: 'M' }),
        txt: `La web se termina el día que se publica. Tu negocio, no.\n\nCambian los horarios, los servicios, el teléfono. Con el plan tenés hasta 3 cambios chicos por mes: mandás un mensaje y lo hacemos. Y si el dato también está en Google, lo cambiamos en los dos lados.\n\n¿Hay algo en tu web que hoy ya no es así?`,
      },
    ],
    historias: [
      { tipo: 'Gancho', titulo: 'Te recomiendan.<br>Te buscan.<br><u>¿Y qué encuentran?</u>', t: 120, medio: ficha({ web: false, estado: '<span class="gris">Horario no disponible</span>', nota: '4,8', n: 37 }) },
      { tipo: 'No se puede acceder', fondo: 'tinta', orden: 'maqueta', titulo: 'Si tu web no abre, para tu cliente estás cerrado.', t: 112, medio: ventana('tunegocio.com.ar', `<div style="padding:90px 60px 100px;color:#3D4550">${ico('aviso', 110, 1.4)}<b style="display:block;margin-top:34px;font-size:50px;font-weight:600;color:#0D1117;line-height:1.15">No se puede acceder a este sitio</b><p style="margin-top:20px;font-size:36px;line-height:1.4">El dominio venció o la página ya no existe.</p></div>`) },
      { tipo: 'Pregunta', ...pregunta('¿Cuándo actualizaste tu web por última vez?', 144), nota: 'Sticker de encuesta: «Este mes» / «Este año» / «Ni me acuerdo» / «No tengo web».' },
      { tipo: 'Web con el plan', fondo: 'noche', titulo: 'Web nueva, incluida en el plan.', t: 124, bajada: '5 páginas, textos, hosting y cambios todos los meses.', pie: false, medio: `<div class="abs" style="left:0;top:10px">${celular(foto('florpassini-m1.webp'), { w: 430, h: 930 })}</div><div class="abs" style="left:474px;top:150px">${celular(foto('oyrsa/movil.webp'), { w: 430, h: 930 })}</div>` },
      { tipo: 'Cierre', ...cierre('¿Te mostramos cómo sería la tuya?', 'WEB', 'Contanos de qué es tu negocio y seguimos por acá.', 152), nota: 'Contestar a mano a cada persona que responda «WEB».' },
    ],
  },

  // ---------------------------------------------------------------- 3. Perfil de Google
  {
    slug: 'plan-google', nombre: 'Perfil de Google', etiqueta: 'Google',
    posteos: [
      {
        tipo: 'Los que están cerca', titulo: 'Que te encuentren los que están cerca.', t: 116, pie: false,
        medio: `<div class="abs" style="left:-88px;top:10px">${mapa(1080, 900, { pines: [[14, 22], [84, 16]], yo: [44, 36] })}</div><div class="abs" style="left:40px;top:390px;width:824px">${ficha()}</div>`,
        txt: `"Cerca de mí" es algo que todos escribimos alguna vez. Y la respuesta no sale de tu Instagram: sale de tu perfil de Google.\n\nSi el horario está bien, hay fotos actuales y las reseñas tienen respuesta, es más fácil que te elijan.\n\nEn el plan mensual nos ocupamos de tenerlo al día.\n\nBuscá tu negocio ahora y contanos qué aparece.`,
      },
      {
        tipo: 'Antes y después', fondo: 'papel', titulo: 'El mismo negocio. <u>Otra ficha.</u>', t: 104, hueco: 44,
        medio: `<div style="display:flex;flex-direction:column;gap:30px"><div style="position:relative">${ficha({ nota: '4,8', n: 37, estado: '<span class="mal">Horario sin confirmar</span>', linea: 'Última foto: hace 4 años', botones: false, s: 'background:#EEF1F4;box-shadow:none' })}<span class="tag m abs" style="right:34px;top:34px">Hoy</span></div><div style="position:relative">${ficha({ n: 52, linea: 'Fotos de este mes · 12 servicios cargados' })}<span class="tag b abs" style="right:34px;top:34px">Al día</span></div></div>`,
        txt: `Tu perfil de Google trabaja aunque no lo mires. A favor o en contra.\n\nHorario sin confirmar, fotos de hace años, ningún servicio cargado: todo eso lo ve alguien que está decidiendo entre vos y otro.\n\nOrdenarlo es lo primero que hacemos cuando arranca el plan. El ejemplo de la imagen es inventado; el problema, no.\n\n¿El tuyo se parece más al de arriba o al de abajo?`,
      },
      {
        tipo: 'Cinco cosas para mirar', fondo: 'azul', titulo: 'Cinco cosas para mirar hoy en tu ficha.', t: 100,
        medio: lista([['¿El horario es el de ahora?', 'También el de los feriados.'], ['¿El teléfono lo atiende alguien?', 'Llamá y fijate.'], ['¿La última foto es de este año?', ''], ['¿Están cargados todos tus servicios?', ''], ['¿Las reseñas tienen respuesta?', 'Las malas, sobre todo.']]),
        txt: `Cinco minutos, el celular y tu propio nombre en el buscador.\n\nNo hace falta saber de marketing para revisar esto. Si en alguna la respuesta es "no", ya sabés por dónde empezar.\n\nGuardalo y hacelo hoy. Y si preferís que lo hagamos nosotros, escribinos.`,
      },
      {
        tipo: 'Feriados', fondo: 'noche', titulo: '¿Abrís el feriado? Que Google lo diga.', t: 112,
        medio: `<div class="pila">${noti({ i: 'agenda', t: 'Horario especial', h: 'Feriado', p: 'Abrimos de 9 a 13.' })}${noti({ i: 'globo', t: 'Novedad', h: 'Nuevo', p: 'Sumamos turnos los martes a la tarde.', color: '#9FD8C4' })}${noti({ i: 'tel', t: 'Cambio de teléfono', h: 'Al día', p: 'El mismo en Google, en la web y en Instagram.', color: '#F2C9A7' })}</div>`,
        txt: `Ir hasta un negocio que "estaba abierto" según Google y encontrarlo cerrado. A todos nos pasó, y nadie vuelve contento.\n\nCon el plan cargamos tus horarios especiales y publicamos 2 novedades por mes en tu perfil, para que lo que ve la gente sea lo que pasa.\n\n¿Ya cargaste el horario del próximo feriado?`,
      },
      {
        tipo: 'Qué hacemos', fondo: 'tinta', titulo: 'Lo que hacemos en tu perfil de Google.', t: 92,
        medio: lista([['La primera semana', 'Datos, categorías, servicios y fotos. Todo en orden.'], ['Todos los meses', '2 novedades publicadas y horarios especiales.'], ['Cada reseña', 'Respondida, sea buena o mala.'], ['En el informe', 'Cuántas llamadas y pedidos de «cómo llegar» salieron de ahí.']]),
        txt: `El perfil es tuyo y sigue a tu nombre. Nosotros lo trabajamos.\n\nLa primera semana lo ordenamos completo. Después, todos los meses: novedades, horarios, reseñas respondidas y un informe con las llamadas y los pedidos de "cómo llegar".\n\n¿Querés que miremos el tuyo? Escribinos por mensaje con el nombre de tu negocio.`,
      },
    ],
    historias: [
      { tipo: 'Gancho', fondo: 'azul', titulo: 'Buscá tu negocio en Google. Ahora.', t: 164, medio: buscador('tu negocio', { s: 'height:150px;font-size:56px' }), bajada: 'Te esperamos.' },
      { tipo: 'Qué ves', titulo: '¿Ves algo de esto?', t: 176, medio: `<div style="position:relative;padding-top:60px">${ficha({ nota: '4,8', n: 21, web: false, estado: '<span class="mal">Cerrado</span> · horario sin confirmar', linea: 'Última foto: hace 4 años' })}<span class="tag m abs" style="right:-30px;top:20px;transform:rotate(3deg);font-size:36px">Horario viejo</span><span class="tag m abs" style="left:-24px;bottom:-46px;transform:rotate(-3deg);font-size:36px">Sin web</span><span class="tag m abs" style="right:10px;bottom:-96px;transform:rotate(2deg);font-size:36px">Fotos de otra época</span></div>` },
      { tipo: 'Pregunta', ...pregunta('¿Tu horario en Google es el de verdad?'), nota: 'Sticker de encuesta: «Sí» / «No» / «Voy a mirar».' },
      { tipo: 'La primera semana', fondo: 'noche', titulo: 'Lo ordenamos la primera semana.', t: 124, bajada: 'Datos, fotos, servicios y reseñas. Después, todos los meses.', medio: ficha({ n: 52, linea: 'Fotos de este mes', arriba: mapa(904, 300, { yo: [46, 78], pines: [[14, 30], [86, 40]] }) }) },
      { tipo: 'Cierre', ...cierre('¿Miramos tu ficha?', 'GOOGLE', 'Agregá el nombre de tu negocio y te decimos qué le falta.', 196), nota: 'Mirar la ficha de cada uno y contestar con dos o tres cosas concretas.' },
    ],
  },

  // ---------------------------------------------------------------- 4. Reseñas
  {
    slug: 'plan-resenas', nombre: 'Reseñas', etiqueta: 'Reseñas',
    posteos: [
      {
        tipo: 'Google no lo sabe', fondo: 'noche', titulo: 'Tus clientes están contentos. Google no lo sabe.', t: 112,
        medio: `<div class="pila"><div class="card rs" style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:38px;font-weight:600">Lo que te dicen en persona</span><span style="font-size:52px">${estrellas(5)}</span></div><div class="card rs" style="display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,.1);color:#fff;box-shadow:inset 0 0 0 3px rgba(255,255,255,.2)"><span style="font-size:38px;font-weight:600">Lo que escriben en Google</span><span style="font-size:52px;opacity:.45">${estrellas(0)}</span></div></div>`,
        txt: `"Divino todo, muchas gracias." Y se va. Y no lo escribe en ningún lado.\n\nEl que está contento no deja una reseña porque nadie se lo pide, o porque se olvida antes de llegar a su casa. Y el próximo cliente, que no lo conoce, no se entera.\n\nEn el plan armamos el pedido para que salga siempre.\n\n¿Cuántas reseñas tenés hoy?`,
      },
      {
        tipo: 'El QR', titulo: 'Un cartel en el mostrador. <u>Y listo.</u>', t: 112, pie: false,
        medio: `<div class="abs card" style="left:172px;top:0;width:560px;padding:52px 56px 70px;text-align:center;border-radius:40px"><span style="font-size:48px">${estrellas(5)}</span><p style="margin:20px 0 34px;font-family:'Bricolage Grotesque';font-weight:500;font-size:52px;letter-spacing:-.035em;line-height:1.02">¿Cómo te atendimos?</p>${qr(380)}<p style="margin-top:30px;font-size:32px;color:#3D4550">Contalo en Google.</p></div><div class="abs" style="left:-88px;top:770px;width:1080px;height:300px;background:#0D1117"></div>`,
        txt: `Un QR en el mostrador, un link corto y un mensaje listo para mandar.\n\nEs lo primero que dejamos funcionando: la persona escanea, se abre la ventana para escribir y en medio minuto está. Sin buscarte, sin registrarse en ningún lado raro.\n\n(El QR de la imagen funciona: lleva a nuestra web. Probalo con otro celular.)`,
      },
      {
        tipo: 'Se piden', fondo: 'azul', titulo: 'No se compran. No se filtran. Se piden.', t: 138, alinear: 'abajo',
        medio: '<p class="lead" style="font-size:41px">Google puede borrar las reseñas hechas a cambio de un descuento, y también las que se piden solo a los clientes contentos. <b>El pedido sale igual para todos.</b></p>',
        txt: `"Dejanos 5 estrellas y te hacemos un descuento." No lo hagas.\n\nGoogle prohíbe dar algo a cambio de una reseña. También prohíbe pedirla solo a quienes sabés que están contentos. Si lo detecta, las borra.\n\nLo que sí se puede: pedírsela a todos, de la misma forma y sin premio. Es lo que hacemos en el plan.\n\nMandáselo a alguien que esté por imprimir ese cartel.`,
      },
      {
        tipo: 'Contestar una mala', fondo: 'papel', titulo: 'La mala también se contesta.', t: 112,
        medio: resena({ quien: 'Marcos', ini: 'M', n: 2, t: 'Me atendieron bien, pero esperé 40 minutos.', r: 'Hola, Marcos. Tenés razón: ese día nos atrasamos y tendríamos que haberte avisado. ¿Nos escribís y lo vemos? Gracias por contarlo.' }),
        bajada: 'La respuesta la va a leer el próximo cliente.',
        txt: `Tres cosas que tiene una buena respuesta a una mala reseña:\n\n1. Le da la razón en lo que la tiene.\n2. No discute ni da excusas largas.\n3. Ofrece seguir por privado.\n\nNo le contestás solo a quien la escribió: le contestás a todos los que la van a leer antes de elegirte.\n\nGuardalo. Algún día te va a servir.`,
      },
      {
        tipo: 'El mejor momento', titulo: 'El momento de pedirla es <u>al día siguiente</u>.', t: 104,
        medio: chat([['n', 'Hola, Laura. Gracias por venir ayer.', '10:00'], ['n', 'Si querés contar cómo fue tu experiencia, podés dejar tu opinión en Google. Nos ayuda a mejorar y a otras personas a elegir.', '10:00'], ['c', '¡Listo! Ya la dejé.', '10:14']]),
        txt: `Ni en la caja, con apuro, ni tres semanas después.\n\nAl día siguiente la persona todavía se acuerda de cómo la atendiste y tiene el celular en la mano. El mensaje es corto, dice gracias y trae el link.\n\nEn el plan sale solo, para todos los que aceptaron recibir avisos.\n\n¿Vos cuándo la pedís?`,
      },
    ],
    historias: [
      { tipo: 'Gancho', titulo: '¿A cuál llamás primero?', t: 148, medio: `<div class="pila" style="gap:34px">${ficha({ nombre: 'Negocio A', nota: '', estado: '<span class="ok">Abierto</span> · a 2 cuadras', botones: false })}${ficha({ nombre: 'Negocio B', nota: '4,8', n: 212, estado: '<span class="ok">Abierto</span> · a 6 cuadras', botones: false })}</div>` },
      { tipo: 'Después te la dejo', fondo: 'tinta', titulo: '«Después te dejo una reseña.»', t: 176, bajada: 'Nunca más se supo.', alinear: 'abajo', medio: `<span style="font-size:130px;opacity:.5">${estrellas(0)}</span>` },
      { tipo: 'Pregunta', ...pregunta('¿Leés las reseñas antes de elegir?', 160), nota: 'Sticker de encuesta: «Siempre» / «A veces» / «Nunca».' },
      { tipo: 'El pedido sale solo', fondo: 'noche', titulo: 'El pedido sale solo, después de cada visita.', t: 112, medio: chat([['n', 'Hola, Laura. Gracias por venir ayer. Si querés contar cómo te fue, podés dejar tu opinión en Google.', '10:00'], ['b', ['Dejar mi opinión'], 0], ['c', '¡Listo!', '10:14']]) },
      { tipo: 'Cierre', ...cierre('¿Armamos el tuyo?', 'RESEÑAS', 'Te contamos cómo funciona el pedido y el cartel del mostrador.', 190), nota: 'Contestar a mano a cada persona que responda «RESEÑAS».' },
    ],
  },

  // ---------------------------------------------------------------- 5. Aparecer en las búsquedas (SEO)
  {
    slug: 'plan-busquedas', nombre: 'Aparecer en Google', etiqueta: 'Búsquedas',
    posteos: [
      {
        tipo: 'Por lo que hacés', fondo: 'azul', titulo: 'No te buscan por tu nombre. Te buscan por lo que hacés.', t: 104,
        medio: `<div class="pila" style="gap:26px">${['ortodoncia en caballito', 'taller de frenos cerca', 'abogado laboral quilmes', 'depilación láser morón'].map((x, i) => buscador(x, { cursor: i === 3, s: 'height:116px;font-size:43px' })).join('')}</div>`,
        txt: `El que ya te conoce escribe tu nombre. El cliente nuevo escribe lo que necesita y dónde.\n\nSi tu web dice solo "servicios profesionales de calidad", Google no tiene cómo saber que hacés eso en tu barrio.\n\nEn el plan trabajamos esas búsquedas todos los meses, una por una.\n\n¿Qué escribiría alguien que necesita lo que hacés? Contanos y te decimos si vemos tu web.`,
      },
      {
        tipo: 'Una página por servicio', titulo: 'Una página por cada cosa que hacés.', t: 112, pie: false,
        medio: `${[['tunegocio.com.ar/limpieza', 'Limpieza dental', 88, 0], ['tunegocio.com.ar/ortodoncia', 'Ortodoncia', 44, 190], ['tunegocio.com.ar/implantes', 'Implantes en Caballito', 0, 380]].map(([d, t, x, y], i) => `<div class="abs" style="left:${x}px;top:${y}px;width:${904 - 2 * x}px">${ventana(d, `<div style="padding:34px 44px 60px"><b style="font-family:'Bricolage Grotesque';font-weight:600;font-size:${i === 2 ? 66 : 50}px;letter-spacing:-.035em;line-height:1.05">${t}</b>${i === 2 ? `<p style="margin-top:20px;font-size:35px;line-height:1.42;color:#3D4550">Qué es, para quién, cuántas visitas lleva, quién lo hace y cómo pedir turno.</p><p style="margin-top:34px"><span class="tag b">${ico('chat', 34)}Consultar por WhatsApp</span></p>` : '<p style="height:90px"></p>'}</div>`)}</div>`).join('')}`,
        txt: `Si todos tus servicios están en una misma página, con una línea cada uno, compite una sola página por todas las búsquedas.\n\nCuando cada servicio tiene la suya, con qué es, para quién, cómo se hace y cómo pedirlo, quien busca eso llega directo a la respuesta.\n\nEmpezá por el servicio que más te gustaría vender. ¿Cuál es el tuyo?`,
      },
      {
        tipo: 'El primer lugar', fondo: 'tinta', titulo: 'Nadie puede prometerte el primer lugar. Nosotros tampoco.', t: 128, alinear: 'abajo',
        medio: '<p class="lead" style="font-size:41px">El orden lo decide Google. <b>Lo que sí podemos:</b> trabajar tu web todos los meses y mostrarte qué cambió.</p>',
        txt: `"Te ponemos primero en Google." Si te lo dicen, pedí que lo firmen.\n\nEl orden de los resultados lo decide Google y cambia según quién busca y desde dónde. Lo que se puede hacer es trabajo: páginas claras, web rápida, un perfil al día, respuestas a lo que la gente pregunta.\n\nEso hacemos, y todos los meses te mostramos cuántas visitas y consultas hubo.\n\n¿Alguna vez te prometieron el primer puesto?`,
      },
      {
        tipo: 'Una nota por mes', fondo: 'papel', titulo: 'Lo que te preguntan siempre, escrito en tu web.', t: 104,
        medio: `<div class="pila" style="gap:24px">${[['Mes 1', '¿Cada cuánto conviene hacerse una limpieza?'], ['Mes 2', '¿La ortodoncia en adultos lleva más tiempo?'], ['Mes 3', '¿Qué llevar a la primera consulta?']].map(([m, t]) => `<div class="card" style="display:grid;grid-template-columns:150px 1fr;align-items:center;padding:36px 42px"><span class="mono gris" style="font-size:27px;text-transform:uppercase">${m}</span><b style="font-family:'Bricolage Grotesque';font-weight:500;font-size:44px;letter-spacing:-.03em;line-height:1.1">${t}</b></div>`).join('')}</div>`,
        bajada: 'Una página o nota nueva por mes, con respuestas de verdad.',
        txt: `La pregunta que contestás diez veces por semana también la están escribiendo en Google.\n\nSi la respuesta está en tu web, bien explicada, te encuentra alguien que todavía no te conocía. Y llega sabiendo que sabés del tema.\n\nEn el plan sumamos una página o nota nueva por mes. Los temas salen de lo que te preguntan a vos.\n\n¿Cuál es la pregunta que más te hacen?`,
      },
      {
        tipo: 'Esto tarda', titulo: 'Esto tarda. Por eso es <u>todos los meses</u>.', t: 112,
        medio: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:end;height:610px">${[['Mes 1', 'Web publicada y perfil en orden', 250, '#FFFFFF'], ['Meses 2 y 3', 'Páginas nuevas y más reseñas', 400, '#BFE0FA'], ['Meses 4 a 6', 'Lo habitual es empezar a ver la web en búsquedas de tu zona', 610, '#56B3F2']].map(([a, b, h, c]) => `<div style="height:${h}px;padding:32px 28px;border-radius:32px;background:${c};display:flex;flex-direction:column;justify-content:space-between"><span class="mono" style="font-size:26px;text-transform:uppercase">${a}</span><b style="font-weight:500;font-size:34px;line-height:1.22">${b}</b></div>`).join('')}</div>`,
        txt: `Preferimos decirlo antes: aparecer en Google lleva meses.\n\nEl primer mes se arma la base. Después se suman páginas, reseñas y respuestas. Lo habitual es que una web nueva empiece a verse en búsquedas de su zona entre el cuarto y el sexto mes, y depende de cuánta competencia haya.\n\nQuien te dice "en una semana" te está vendiendo otra cosa.\n\nGuardalo para cuando alguien te lo prometa.`,
      },
    ],
    historias: [
      { tipo: 'Gancho', fondo: 'noche', titulo: 'Alguien está buscando esto en tu barrio.', t: 148, medio: buscador('dentista cerca de mí', { s: 'height:150px;font-size:56px' }), bajada: '¿Aparecés?' },
      { tipo: 'Página 2', orden: 'maqueta', titulo: 'A la página 2<br><u>no llega casi nadie</u>.', t: 124, medio: `<div class="pila" style="gap:30px">${resultados([['1', ''], ['2', ''], ['3', '']])}<div style="border:4px dashed #8B95A3;border-radius:36px">${resultados([['11', 'Tu negocio', 'Página 2 de los resultados']], 'background:transparent;box-shadow:none')}</div></div>` },
      { tipo: 'Pregunta', ...pregunta('¿Cómo te buscaría alguien que no sabe tu nombre?', 140), nota: 'Sticker de preguntas: «Escribí la búsqueda». Las respuestas sirven para otra historia: buscar una en vivo.' },
      { tipo: 'Una página por mes', fondo: 'azul', titulo: 'Una página nueva por mes, sobre lo que te buscan.', t: 118, medio: ventana('tunegocio.com.ar/primera-consulta', '<div style="padding:50px 54px 64px"><b style="font-family:\'Bricolage Grotesque\';font-weight:600;font-size:72px;letter-spacing:-.04em;line-height:1">¿Qué llevar a la primera consulta?</b><p style="margin-top:30px;font-size:41px;line-height:1.42;color:#3D4550">Credencial, estudios anteriores y la lista de lo que estés tomando. Te explicamos por qué.</p></div>') },
      { tipo: 'Cierre', ...cierre('¿Vemos si te encuentran?', 'BUSCAR', 'Decinos qué hacés y en qué zona. Lo buscamos y te contamos.', 172), nota: 'Hacer la búsqueda que manda cada uno y contestar con lo que aparece.' },
    ],
  },

  // ---------------------------------------------------------------- 6. Agente 24/7
  {
    slug: 'plan-agente', nombre: 'Agente 24/7', etiqueta: 'Agente 24/7',
    aviso: 'Antes de publicar: el agente ya funciona en la web, pero en WhatsApp falta que Meta apruebe la cuenta de Maná. Hasta entonces, si alguien pregunta, decirle que arranca por la web.',
    posteos: [
      {
        tipo: 'Cerraste a las 19', fondo: 'noche', titulo: 'Cerraste a las 19. Las consultas, no.', t: 120,
        medio: `<div><p style="font-family:'Bricolage Grotesque';font-weight:500;font-size:270px;letter-spacing:-.06em;line-height:.86;text-align:center;margin-bottom:52px">22:47</p>${noti({ t: 'Consulta nueva', h: 'ahora', p: 'Hola, ¿tienen turno para el jueves?' })}</div>`,
        txt: `Son las 22:47. Alguien se acordó recién ahora de que necesita un turno.\n\nSi nadie contesta, le escribe al siguiente de la lista. No porque seas peor: porque el otro respondió.\n\nEl agente del plan contesta a esa hora con los datos de tu negocio, y a la mañana encontrás la charla resuelta o lista para seguir.\n\n¿Hasta qué hora contestás vos?`,
      },
      {
        tipo: 'Cuántas veces hoy', fondo: 'azul', titulo: '¿Cuántas veces contestaste esto hoy?', t: 108, pie: false,
        medio: [['¿Precio?', 0, 0, '', -3], ['¿Dónde están?', 330, 16, 'k', 2], ['¿Atienden los sábados?', 70, 128, '', 1], ['¿Trabajan con mi obra social?', 230, 244, '', -2], ['¿Hacen factura?', -20, 352, 'k', 2], ['¿Tienen turno hoy?', 430, 378, '', -1], ['¿Se puede pagar con tarjeta?', 30, 490, '', 2], ['¿Precio??', 640, 590, 'k d', -4]].map((x) => globo(...x)).join(''),
        txt: `Precio. Dirección. Sábados. Estacionamiento. Otra vez precio.\n\nSon preguntas fáciles, pero cada una te saca de lo que estabas haciendo. Y si tardás, el "Hola??" llega igual.\n\nEl agente del plan contesta esas por vos, con los datos que vos le das, y te deja las que necesitan a una persona.\n\n¿Cuál es la que más te hacen? Contala en los comentarios.`,
      },
      {
        tipo: 'Qué hace y qué no', fondo: 'papel', titulo: 'Qué hace. Y qué no.', t: 124,
        medio: columnas(['Hace', ['Contesta horarios, dirección y formas de pago', 'Toma el pedido de turno', 'Responde a cualquier hora', 'Te avisa cuando hace falta una persona']], ['No hace', ['Inventar un precio', 'Dar consejos de salud', 'Hacerse pasar por alguien', 'Contestar lo que no sabe']]),
        txt: `"No quiero que un robot atienda a mis clientes." Nosotros tampoco.\n\nPor eso el agente tiene límites claros: dice que es automático, contesta lo que le cargamos y, cuando no sabe algo, no lo inventa. Te pasa la charla.\n\nLo probamos con 30 preguntas reales antes de prenderlo, y todos los meses leemos las conversaciones para corregirlo.\n\n¿Qué te gustaría que nunca conteste solo?`,
      },
      {
        tipo: 'Te avisa', titulo: 'Cuando hace falta una persona, <u>te avisa</u>.', t: 104, hueco: 48,
        medio: `<div class="pila" style="gap:34px">${noti({ i: 'aviso', t: 'Te paso una charla', h: '18:20', p: 'Pablo quiere hacer un reclamo por su último turno. Ya le dije que lo contacta una persona.', color: '#F2C9A7' })}${noti({ i: 'aviso', t: 'Atención', h: '20:05', p: 'Carla escribió que tiene dolor. Le pasé el teléfono de guardia.', color: '#F28B6D' })}${noti({ t: 'No supe contestar', h: '21:31', p: '«¿Hacen convenio con empresas?» Te dejo la pregunta.' })}</div>`,
        txt: `Un reclamo no se resuelve con una respuesta automática. Una urgencia, menos.\n\nEl agente sabe cuándo correrse: si alguien se queja, tiene dolor o pregunta algo que no está cargado, te avisa y te deja la conversación para que sigas vos.\n\nLo automático es para lo de siempre. Lo importante sigue siendo tuyo.\n\n¿Qué consulta no delegarías nunca?`,
      },
      {
        tipo: 'Una charla entera', fondo: 'tinta', titulo: 'Escribió a las 23:10.<br>A las 23:12 tenía turno.', t: 84, hueco: 40,
        medio: chat([['c', 'Hola, ¿tienen turno esta semana?', '23:10'], ['n', 'Hola, soy el asistente automático. El jueves hay 10:30 y 16:00. ¿Cuál te sirve?', '23:10'], ['b', ['10:30', '16:00'], 1], ['n', 'Anotado: jueves a las 16:00.', '23:12']], { sub: 'asistente automático' }),
        txt: `Dos minutos, a las once de la noche, sin que nadie mire el celular.\n\nLa persona se fue a dormir con el turno pedido. Vos lo ves a la mañana en la agenda.\n\nEs un ejemplo de cómo funciona el agente del plan: contesta en la web y en WhatsApp, siempre avisa que es automático y usa solo los datos de tu negocio.\n\nEscribinos y te mostramos uno funcionando.`,
      },
    ],
    historias: [
      { tipo: 'Gancho', fondo: 'noche', orden: 'maqueta', titulo: '¿Quién contesta?', t: 170, medio: `<p style="font-family:'Bricolage Grotesque';font-weight:500;font-size:310px;letter-spacing:-.065em;line-height:.86;text-align:center;margin-bottom:70px">23:14</p><div class="pila">${noti({ t: 'Consulta nueva', h: 'ahora', p: 'Hola, ¿cuánto sale una limpieza?' })}${noti({ t: 'Consulta nueva', h: '22:58', p: '¿Atienden mañana?', opaca: true })}</div>` },
      { tipo: 'Le escribió a tres', titulo: 'Le escribió a tres. Fue con el que <u>contestó</u>.', t: 128, medio: `<div class="card" style="padding:10px 42px">${[['Negocio 1', 'Visto', ''], ['Negocio 2', 'Entregado', ''], ['Negocio 3', 'Sí, el jueves a las 16. ¿Te anoto?', '1']].map(([n, d, u], i) => `<div style="display:flex;align-items:center;gap:30px;padding:36px 0;${i ? 'border-top:2px solid #E3E7EC' : ''}"><span class="av" style="width:96px;height:96px;background:${u ? '#56B3F2' : '#D5DBE2'}">${ico('persona', 52)}</span><span style="flex:1"><b style="display:block;font-size:44px;font-weight:600;line-height:1.2">${n}</b><em style="font-size:37px;color:${u ? '#0D1117' : '#5A6472'}">${d}</em></span>${u ? `<span style="color:#1E73B8">${ico('check', 60, 2.6)}</span>` : ''}</div>`).join('')}</div>` },
      { tipo: 'Pregunta', ...pregunta('¿Cuánto tardás en contestar un mensaje?', 156), nota: 'Sticker de encuesta: «Minutos» / «Un par de horas» / «Al otro día» / «Prefiero no decirlo».' },
      { tipo: 'El agente contesta', fondo: 'tinta', titulo: 'Contesta a cualquier hora, con tus datos.', t: 112, medio: chat([['c', '¿Atienden los sábados?', '23:14'], ['n', 'Sí, de 9 a 13. Soy el asistente automático: si querés, te tomo el pedido de turno.', '23:14'], ['c', 'Dale, para este sábado', '23:15']], { sub: 'asistente automático' }), bajada: 'Y lo que no sabe, te lo pasa.' },
      { tipo: 'Cierre', ...cierre('¿Lo querés ver funcionando?', 'AGENTE', 'Te mandamos uno para que lo pruebes.', 166), nota: 'Mandar el link de la muestra de odontología (plantilla-odontologia.manaestudio.ar) y aclarar que la clínica es inventada.' },
    ],
  },

  // ---------------------------------------------------------------- 7. Recordatorio de turnos
  {
    slug: 'plan-recordatorios', nombre: 'Recordatorio de turnos', etiqueta: 'Turnos',
    aviso: 'No publicar todavía: los recordatorios salen por WhatsApp y falta que Meta apruebe la cuenta de Maná.',
    posteos: [
      {
        tipo: 'El turno vacío', titulo: 'El turno vacío <u>no se recupera</u>.', t: 124,
        medio: agenda([['14:30', 'Laura', 'ok', 'Vino'], ['15:15', 'Pablo', 'ok', 'Vino'], ['16:00', 'Marcos', 'v'], ['16:45', 'Carla', 'ok', 'Vino'], ['17:30', 'Julián', 'ok', 'Vino']]),
        txt: `Las 16:00 de hoy no se pueden vender mañana.\n\nMuchas veces no es mala intención: se olvidó. Y vos te quedaste esperando, con el lugar guardado para alguien que podría haber venido.\n\nUn mensaje el día antes cambia eso: confirma, o te avisa con tiempo.\n\n¿Cuántos se te caen por semana?`,
      },
      {
        tipo: 'Un mensaje el día antes', fondo: 'azul', titulo: 'Un mensaje, el día antes.', t: 112,
        medio: chat([['n', 'Hola, Marcos. Te recordamos tu turno de mañana, jueves, a las 16:00.', '16:00'], ['b', ['Confirmo', 'Lo cambio'], 0], ['c', 'Confirmo'], ['n', 'Gracias. Te esperamos.', '16:03']]),
        txt: `Corto, con el día y la hora, y dos opciones: confirmo o lo cambio.\n\nEso es todo. No hace falta una app, ni que tu cliente se registre, ni que alguien pase la mañana llamando uno por uno.\n\nEl recordatorio sale solo 24 horas antes, a quienes aceptaron recibir avisos.\n\nMandáselo a quien hace esas llamadas en tu negocio.`,
      },
      {
        tipo: 'Si no puede venir', fondo: 'noche', titulo: 'Si no puede venir,<br>lo sabés hoy.<br>No mañana a las 16.', t: 96,
        medio: `<div class="pila" style="gap:30px">${noti({ i: 'agenda', t: 'Marcos cambió su turno', h: '16:03', p: 'Se liberó el jueves a las 16:00.' })}${agenda([['15:15', 'Pablo', 'ok'], ['16:00', 'Disponible', 'l'], ['16:45', 'Carla', 'ok']])}</div>`,
        txt: `Que alguien cancele no es el problema. El problema es enterarte cuando ya pasó.\n\nSi avisa el día antes, ese lugar todavía se puede ofrecer: a quien pidió uno más temprano, a quien está en espera, a quien escribió anoche.\n\nEl recordatorio no evita todas las ausencias. Te da tiempo para hacer algo.\n\n¿Tenés lista de espera?`,
      },
      {
        tipo: 'Cómo funciona', fondo: 'papel', titulo: 'Sin planillas y sin llamar uno por uno.', t: 108,
        medio: lista([['Anotás el turno', 'En Google Calendar, como cualquier evento.'], ['Sale el mensaje', 'Por WhatsApp, 24 horas antes.'], ['Confirma o avisa', 'Con un toque, sin llamarte.'], ['Lo ves en la agenda', 'Quién viene, quién no y qué lugar quedó libre.']]),
        txt: `Vos anotás el turno. El resto pasa solo.\n\nFunciona con Google Calendar, que es gratis y quizás ya usás. Si trabajás con otro sistema de turnos, lo miramos y te decimos si se puede conectar.\n\nGuardalo para mostrárselo a quien maneja tu agenda.`,
      },
      {
        tipo: 'La cuenta', fondo: 'tinta', titulo: 'Hacé esta cuenta.', t: 132,
        medio: `<div style="display:flex;flex-direction:column;gap:22px">${[['Turnos que se te caen por semana', '?'], ['Lo que vale cada uno', '× $ ?'], ['Semanas del mes', '× 4']].map(([a, b]) => `<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:30px;padding:26px 0;border-bottom:3px solid rgba(255,255,255,.26)"><span style="font-size:42px;line-height:1.2">${a}</span><span style="font-family:'Bricolage Grotesque';font-weight:500;font-size:76px;line-height:.9;color:#56B3F2">${b}</span></div>`).join('')}<div style="margin-top:22px;padding:36px 42px;border-radius:32px;background:#56B3F2;color:#0D1117;display:flex;justify-content:space-between;align-items:center"><b style="font-family:'Bricolage Grotesque';font-weight:500;font-size:54px;letter-spacing:-.035em;line-height:1.05">Lo que se va<br>todos los meses</b><span style="font-family:'Bricolage Grotesque';font-weight:500;font-size:104px;line-height:1">= $ ?</span></div></div>`,
        txt: `No te vamos a tirar un porcentaje de ausencias sacado de internet. El número que importa es el tuyo.\n\nTurnos que se caen por semana, por lo que vale cada uno, por cuatro.\n\nHacela y fijate si te sorprende. Si querés, contanos el resultado por mensaje y vemos qué se puede recuperar.\n\nGuardalo para hacerla con la agenda adelante.`,
      },
    ],
    historias: [
      { tipo: 'Gancho', fondo: 'tinta', titulo: 'Jueves, 16:00. <u>Nadie.</u>', t: 200, bajada: 'No vino. No avisó. Y el lugar estaba guardado.', alinear: 'abajo', medio: agenda([['15:15', 'Pablo', 'ok', 'Vino'], ['16:00', 'Marcos', 'v'], ['16:45', 'Carla', 'ok', 'Vino']]) },
      { tipo: 'Se olvidó', fondo: 'azul', titulo: 'No es mala gente. Se olvidó.', t: 190, bajada: 'Sacó el turno hace tres semanas. ¿Vos te acordarías?', pie: false, atras: anillos(900, 1560) },
      { tipo: 'Pregunta', ...pregunta('¿Cuántos turnos se te caen por semana?', 156), nota: 'Sticker de encuesta: «Ninguno» / «1 a 3» / «4 a 6» / «Perdí la cuenta».' },
      { tipo: 'El recordatorio', titulo: 'Un mensaje el día antes. <u>Sale solo.</u>', t: 124, medio: chat([['n', 'Hola, Marcos. Te recordamos tu turno de mañana, jueves, a las 16:00.', '16:00'], ['b', ['Confirmo', 'Lo cambio'], 0], ['n', 'Gracias. Te esperamos.', '16:03']]) },
      { tipo: 'Cierre', ...cierre('¿Lo armamos para tu agenda?', 'TURNOS', 'Contanos cómo los anotás hoy y te decimos cómo quedaría.', 160), nota: 'Preguntar con qué anotan los turnos: funciona con Google Calendar.' },
    ],
  },

  // ---------------------------------------------------------------- 8. Redes
  {
    slug: 'plan-redes', nombre: 'Redes', etiqueta: 'Redes',
    posteos: [
      {
        tipo: 'La cuenta quieta', fondo: 'papel', titulo: 'Tu último posteo tiene <u>cuatro meses</u>.', t: 112, pie: false,
        medio: `<div class="abs" style="left:52px;top:0;width:800px">${instagram([['#B9C2CC', 'Feliz día del niño'], ['#C9D0D8', ''], ['#AEB8C3', 'Volvemos el lunes'], ['#C9D0D8', ''], ['#B9C2CC', 'Promo'], ['#D5DBE2', ''], ['#D5DBE2', ''], ['#B9C2CC', ''], ['#C9D0D8', '']], { sub: 'Última publicación: hace 4 meses' })}</div>`,
        txt: `El que llega a tu perfil mira dos cosas: qué hacés y cuándo fue la última vez que publicaste.\n\nUna cuenta quieta desde hace meses deja una duda: ¿siguen abiertos?\n\nNo hace falta publicar todos los días. Hace falta que se note que hay alguien.\n\n¿De qué mes es tu último posteo? Sin mentir.`,
      },
      {
        tipo: 'El mes', titulo: '8 posteos y 2 reels. <u>Todos los meses.</u>', t: 108,
        medio: calendario(),
        txt: `Ocho posteos y dos reels por mes, en Instagram y Facebook.\n\nCon calendario armado antes de empezar, para que sepas qué sale y qué día. Sin "hoy no se me ocurre nada".\n\nEs una cantidad que se puede sostener con buena calidad. Preferimos eso a treinta publicaciones que no dicen nada.\n\nEscribinos y te mostramos cómo sería un mes para tu rubro.`,
      },
      {
        tipo: 'Una visita', fondo: 'azul', titulo: 'Una visita de dos horas. Un mes de contenido.', t: 104, pie: false,
        medio: `<div class="abs" style="left:0;top:0;width:904px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px">${[['Recorrido por el lugar', 1, '#0D1117', '#fff'], ['Quién te atiende', 0, '#FFFFFF', ''], ['La pregunta que más te hacen', 1, '#0F2A45', '#fff'], ['Cómo es la primera visita', 0, '#BFE0FA', ''], ['Cómo pedir turno', 0, '#FFFFFF', ''], ['Un trabajo, paso a paso', 0, '#0D1117', '#fff'], ['Tres señales para consultar', 0, '#FFFFFF', ''], ['Cada cuánto conviene', 0, '#0F2A45', '#fff'], ['Formas de pago', 0, '#BFE0FA', '']].map(([t, v, c, k]) => `<div style="height:300px;padding:26px;border-radius:28px;background:${c};color:${k || '#0D1117'};display:flex;flex-direction:column;justify-content:space-between"><span style="height:54px">${v ? ico('play', 54) : ''}</span><b style="font-family:'Bricolage Grotesque';font-weight:500;font-size:39px;letter-spacing:-.03em;line-height:1.04">${t}</b></div>`).join('')}</div>`,
        txt: `Vamos a tu negocio, grabamos, sacamos fotos y charlamos con vos. Dos horas.\n\nDe ahí sale el contenido del mes: el recorrido, quién atiende, las preguntas que te hacen siempre, cómo se pide un turno. Todo con tu lugar y tu gente, sin fotos de banco.\n\nVos volvés a trabajar. Nosotros editamos, escribimos y publicamos.\n\n¿Qué es lo que más les gusta a tus clientes de tu lugar?`,
      },
      {
        tipo: 'Vos aprobás', fondo: 'noche', titulo: 'Nada se publica sin que lo apruebes.', t: 116,
        medio: `<div class="card" style="display:grid;grid-template-columns:330px 1fr;gap:38px;padding:34px"><div style="height:440px;border-radius:24px;background:#56B3F2;padding:30px;display:flex;align-items:flex-end;font-family:'Bricolage Grotesque';font-weight:500;font-size:54px;letter-spacing:-.04em;line-height:1">Cómo es la primera visita.</div><div style="display:flex;flex-direction:column;justify-content:space-between"><div><p class="mono gris" style="font-size:26px;text-transform:uppercase">Martes · 18:00</p><p style="margin-top:20px;font-size:36px;line-height:1.4">Llegás, te recibe Sofía y en diez minutos sabés qué hay que hacer.</p></div><div style="display:flex;flex-direction:column;gap:16px"><span class="tag b" style="justify-content:center;font-size:34px;padding:22px">${ico('check', 38, 2.6)}Aprobar</span><span class="tag" style="justify-content:center;font-size:34px;padding:22px;background:#EEF1F4;color:#0D1117">Pedir un cambio</span></div></div></div>`,
        bajada: 'Ves todo el mes junto, una sola vez. Lo mirás y listo.',
        txt: `Tu nombre está en la cuenta, así que la última palabra es tuya.\n\nTe mandamos el mes completo: imágenes, textos y fechas. Lo mirás de una sola vez, pedís los cambios que quieras y recién ahí se programa.\n\nNada de aprobar un posteo por día por WhatsApp.\n\n¿Alguna vez publicaron algo en tu cuenta que no te gustó?`,
      },
      {
        tipo: 'Cinco ideas', fondo: 'tinta', titulo: 'Cinco posteos para cuando no se te ocurre nada.', t: 86, hueco: 46,
        medio: lista([['Cómo es la primera visita', 'Paso a paso, desde que tocan el timbre.'], ['Quién te atiende', 'Una cara, un nombre, qué hace.'], ['La pregunta que más te hacen', 'Con la respuesta completa.'], ['Cómo se pide un turno', 'Parece obvio. No lo es.'], ['Cuándo conviene consultar', 'Y cuándo todavía no hace falta.']], 'ap'),
        txt: `Guardalo para el próximo domingo a la noche.\n\nLos cinco sirven para casi cualquier negocio y ninguno necesita una producción: alcanza con el celular y buena luz.\n\nEmpezá por el tercero. La pregunta que contestás todos los días por WhatsApp ya es un posteo.\n\n¿Cuál vas a hacer primero?`,
      },
    ],
    historias: [
      { tipo: 'Gancho', fondo: 'noche', titulo: '«Mañana subo algo.»', t: 210, bajada: 'Dicho hace cuatro meses.', pie: false, atras: acento(800, 1150, 250, 950) },
      { tipo: 'Falta tiempo', titulo: 'No es falta<br>de ganas.<br><u>Es falta de tiempo.</u>', t: 120, medio: notas('Para subir un reel', ['Pensar qué decir', 'Grabarlo', 'Editarlo', 'Escribir el texto', 'Atender el negocio mientras tanto']) },
      { tipo: 'Pregunta', ...pregunta('¿Qué te cuesta más de las redes?', 168), nota: 'Sticker de encuesta: «Las ideas» / «Grabar» / «Escribir» / «Acordarme».' },
      { tipo: 'Nos ocupamos', fondo: 'azul', titulo: 'Grabamos, escribimos y publicamos.', t: 124, bajada: '8 posteos y 2 reels. Vos aprobás todo.', medio: calendario() },
      { tipo: 'Cierre', ...cierre('¿Te mostramos un mes para tu rubro?', 'REDES', 'Decinos qué hacés y te contamos qué publicaríamos.', 152), nota: 'Contestar con tres ideas de posteo para el rubro de cada uno.' },
    ],
  },
];

// ---------- Textos para publicar ----------
const dos = (n) => String(n).padStart(2, '0');
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ETIQUETAS = {
  'plan-mensual': '#marketingdigital #pymesargentinas #emprendedoresargentinos', 'plan-web-incluida': '#diseñoweb #paginasweb #pymesargentinas',
  'plan-google': '#googlemaps #negocioslocales #pymesargentinas', 'plan-resenas': '#reseñas #negocioslocales #pymesargentinas',
  'plan-busquedas': '#posicionamientoweb #diseñoweb #negocioslocales', 'plan-agente': '#whatsappbusiness #atencionalcliente #pymesargentinas',
  'plan-recordatorios': '#turnos #consultorios #negocioslocales', 'plan-redes': '#redessociales #communitymanager #pymesargentinas',
};
const textos = (s, n = '#') => `${n} ${s.nombre}

Carpeta: \`redes/servicios/${s.slug}/\`
${s.aviso ? `\n**${s.aviso}**\n` : ''}
${n}# Posteos

${s.posteos.map((p, i) => `**${i + 1}. ${p.tipo}**\n\n${p.txt.replace(/"([^"]*)"/g, '«$1»')}\n\n${ETIQUETAS[s.slug]}`).join('\n\n')}

${n}# Historias

${s.destacada
  ? `Son ${s.historias.length} y van fijas en el perfil, en la destacada «${s.destacada}». Informan: qué incluye el plan, un servicio por historia, las condiciones y cómo empezar. No llevan stickers.

Cómo se arma: subir las ${s.historias.length} en orden, una atrás de la otra. Después, en el perfil, tocar «Nuevo», elegirlas, ponerle de nombre «${s.destacada}» y usar de portada \`historias/portada.jpg\`. En la última se puede sumar el sticker de enlace a WhatsApp, abajo de todo.`
  : 'Van las cinco seguidas, en orden.'}

${s.historias.map((h, i) => `${i + 1}. ${h.tipo}${h.nota ? `. ${h.nota}` : ''}`).join('\n')}
`;

// ---------- Sacar las fotos ----------
const pedidas = process.argv.slice(2);
const raras = pedidas.filter((p) => !SERIES.some((s) => s.slug === p));
if (raras.length) throw new Error(`No existe la serie: ${raras.join(', ')}. Hay: ${SERIES.map((s) => s.slug).join(', ')}`);

const navegador = await (async () => {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try { return await chromium.launch({ channel, headless: true }); } catch (err) { if (channel === undefined) throw err; }
  }
})();
const page = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
mkdirSync(SALIDA, { recursive: true });
const hoja = path.join(SALIDA, '_hoja.html');
let total = 0;
const avisos = [];

for (const s of SERIES.filter((x) => !pedidas.length || pedidas.includes(x.slug))) {
  const dir = path.join(SALIDA, s.slug);
  for (const [formato, carpeta, piezas] of [['post', 'posteos', s.posteos], ['historia', 'historias', s.historias]]) {
    rmSync(path.join(dir, carpeta), { recursive: true, force: true });
    mkdirSync(path.join(dir, carpeta), { recursive: true });
    const hechos = [];
    const fija = formato === 'historia' && s.destacada;
    for (const [i, p] of piezas.entries()) {
      const [width, height] = TAMANO[formato];
      // Se abre como archivo: así carga las fuentes y las capturas del repo.
      writeFileSync(hoja, documento(pieza(formato, { etiqueta: s.etiqueta, ...p, pie: p.pie ?? s.pie ?? true })));
      await page.setViewportSize({ width, height });
      await page.goto(pathToFileURL(hoja).href, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      // Control: que el título no se salga del margen y que la maqueta entre en su lugar.
      const mal = await page.evaluate(() => {
        const r = [];
        const c = document.querySelector('.c').getBoundingClientRect();
        const h1 = document.querySelector('h1');
        const rango = document.createRange();
        rango.selectNodeContents(h1);
        if (rango.getBoundingClientRect().right > c.width - 60) r.push('título ancho');
        const mid = document.querySelector('.mid');
        const alto = [...mid.children].filter((e) => getComputedStyle(e).position !== 'absolute').reduce((a, e) => a + e.getBoundingClientRect().height, 0);
        if (alto > mid.clientHeight + 2) r.push(`la maqueta mide ${Math.round(alto)} y entran ${mid.clientHeight}`);
        for (const e of mid.querySelectorAll('.bub,.noti p,.res b,.busca,.tag,.ren,.bt,h3,h4,li,b,.pild')) if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') r.push(`texto cortado: ${e.textContent.slice(0, 30)}`);
        return r;
      });
      const nombre = `${dos(i + 1)}-${slug(p.tipo)}.jpg`;
      if (mal.length) avisos.push(`${s.slug}/${carpeta}/${nombre}: ${mal.join('; ')}`);
      await page.screenshot({ path: path.join(dir, carpeta, nombre), type: 'jpeg', quality: 92 });
      // «Historia» y «Destacada» al principio: así el banco del admin las muestra en vertical.
      hechos.push({ tipo: fija ? `Historia: ${p.tipo}` : p.tipo, archivo: `${carpeta}/${nombre}` });
    }
    if (fija) {
      writeFileSync(hoja, documento(portada()));
      await page.goto(pathToFileURL(hoja).href, { waitUntil: 'load' });
      await page.screenshot({ path: path.join(dir, carpeta, 'portada.jpg'), type: 'jpeg', quality: 92 });
      hechos.push({ tipo: 'Destacada: portada', archivo: `${carpeta}/portada.jpg` });
    }
    writeFileSync(path.join(dir, `${carpeta}.json`), JSON.stringify(hechos, null, 2));
    total += hechos.length;
  }
  writeFileSync(path.join(dir, 'historias.md'), textos(s));
  console.log(`${s.slug}: listo`);
}
await navegador.close();
if (existsSync(hoja)) rmSync(hoja);
writeFileSync(path.join(SALIDA, 'textos-plan-mensual.md'), `# Plan mensual: textos para Instagram

Ocho series, con 5 posteos (1080×1350) y 5 historias (1080×1920) cada una. Los posteos se pueden subir sueltos o los cinco
juntos como carrusel. En las historias, la tercera deja libre la mitad de abajo para el sticker, y la quinta pide que
respondan con una palabra: hay que contestarles a mano.

Las historias del plan mensual son distintas: diez, informativas, para dejar fijas en una destacada del perfil.

Orden sugerido, una serie por semana: plan mensual, web, Google, reseñas, búsquedas, redes, agente y recordatorios. Las dos
últimas dependen de WhatsApp: ver el aviso de cada una.

${SERIES.map((s) => textos(s, '##')).join('\n---\n\n')}`);
if (avisos.length) console.log(`\nPara revisar:\n  ${avisos.join('\n  ')}`);
console.log(`\n${total} imágenes en redes/servicios/`);
