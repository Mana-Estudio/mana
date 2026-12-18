// Las dos páginas que no son de un servicio: el plan mensual (/plan-mensual/) y el rubro por el que empezamos
// (/marketing-odontologico/), cada una con su versión en inglés. Mismo formato que servicios.mjs, más:
// `planes: true` (las tres tarjetas) y `condiciones: true` (los cuatro datos del plan) debajo del bloque.
//
// La fuente del plan es el admin (mana-admin, src/plan-venta.js y el manual de marca). Reglas: sin precios ni cantidades de
// posteos, el agente en WhatsApp siempre con la aclaración de Meta, la salida a los 90 días se cuenta entera, la web está
// «incluida» y nunca es «gratis», y no se prometen clientes, ventas ni puestos en Google.
// Odontología: las clínicas de /proyectos/ son propuestas, no clientes: no se nombran acá.

import { AGENTE_DONDE, PLAN } from './datos.mjs';

const LEY = 'https://www.argentina.gob.ar/normativa/nacional/norma-19429/texto';
const MUESTRA = 'https://plantilla-odontologia.manaestudio.ar/';

export const EXTRA = [
  {
    ruta: '/plan-mensual/', actual: 'plan', hablemos: 'plan',
    proyectos: ['ultrasip', 'ribbly', 'bulones-coiro'],
    relacionados: ['diseno-web', 'perfil-de-google', 'bots-de-whatsapp'],
    es: {
      migas: 'Plan mensual', nombre: 'Plan mensual de marketing con la web incluida',
      titulo: 'Plan de marketing mensual con web incluida | Maná',
      descripcion: 'Web, Google, reseñas, redes y un agente de IA en una cuota por mes, con la web incluida. Para negocios de Argentina. Pedí tu muestra sin costo.',
      h1: 'Plan de marketing mensual, con la web incluida',
      bajada: 'Una sola cuota para que te encuentren, te elijan y te escriban: la web, Google, las reseñas, las redes y un agente que contesta a cualquier hora. Con fechas, y con los números a la vista.',
      cta: 'Pedí tu muestra', wa: 'Hola Maná, quiero que me cuenten del plan mensual.',
      datos: ['Web incluida en la cuota', 'Muestra sin costo', 'Informe todos los meses', 'Dominio y Google a tu nombre'],
      bloques: [
        { h: '¿Para quién es?', p: ['Para negocios de Argentina que trabajan bien y reciben consultas, pero pierden una parte en el camino.'], checks: [
          'Te recomiendan, te buscan en Google y no encuentran nada, o encuentran algo viejo.',
          'Te escriben a las diez de la noche y nadie contesta hasta el otro día.',
          'Tus clientes están contentos y no lo escribieron en ningún lado.',
          'La cuenta de Instagram está quieta hace meses.',
          'Se te caen turnos y ese horario queda vacío.',
        ] },
        { h: '¿Qué resuelve cada parte?', lista: [
          ['La web', 'Cinco páginas <a href="/servicios/diseno-web/">a medida</a>, con los textos escritos, el hosting y los cambios chicos de cada mes.'],
          ['El perfil de Google', 'Lo <a href="/servicios/perfil-de-google/">ordenamos la primera semana</a> y después lo mantenemos al día, con novedades todos los meses.'],
          ['Las reseñas', 'Un QR para el mostrador, un link y el mensaje listo para <a href="/servicios/resenas-de-google/">pedirlas</a>. El pedido es igual para todos, sin premio.'],
          ['Las búsquedas', 'Páginas por servicio y por zona, para que te encuentren <a href="/servicios/seo-local/">por lo que hacés</a> y no solo por tu nombre. Tarda meses, y lo decimos.'],
          ['El agente', 'Un <a href="/servicios/bots-de-whatsapp/">asistente con los datos de tu negocio</a>: contesta lo de siempre, avisa que es automático y te pasa la charla cuando hace falta una persona.'],
          ['Los turnos', 'Un recordatorio 24 horas antes, para confirmar o cambiar. Funciona con Google Calendar.'],
          ['Las redes', 'Un mes de <a href="/servicios/redes-sociales/">contenido</a> grabado en una visita de dos horas a tu negocio y aprobado de una sola vez.'],
          ['Los anuncios', '<a href="/servicios/anuncios-en-google-y-meta/">Campañas en Google y Meta</a>, cuando lo demás ya funciona. Solo en el plan Expansión.'],
        ], recorrido: true },
        { h: '¿Qué trae cada plan?', p: ['Los tres incluyen la web. La diferencia está en cuánto se hace cada mes. A la mayoría de los negocios que reciben consultas todos los días les conviene Crecimiento.', AGENTE_DONDE.es], planes: true },
        { h: '¿Cómo es, con fechas?', pasos: [
          ['Antes: una muestra', 'Una charla corta y una videollamada de 20 minutos donde ves cómo quedaría tu web. No tiene costo y, si no te gusta, queda ahí.'],
          ['Día 1: cómo estás hoy', 'Firmamos el acuerdo y anotamos el punto de partida: reseñas, llamadas desde Google, cuánto tardás en contestar. Sin eso no hay con qué comparar.'],
          ['Semana 1: Google y la visita', 'Ordenamos tu perfil, te llevamos el QR de reseñas y pasamos dos horas en tu negocio sacando fotos y filmando.'],
          [`Día ${PLAN.diasWeb} hábil: la web publicada`, 'Se cuenta desde que nos pasás todo el material: logo, servicios, horarios y accesos. Ese día también queda prendido el agente en la web, si tu plan lo incluye.'],
          ['Día 30: el primer informe', 'Una página con los números del mes y una reunión de 20 minutos para verla juntos.'],
          ['Cada mes', 'Aprobás el calendario de una sola vez y nosotros hacemos el resto: contenido, novedades en Google, cambios en la web e informe.'],
          [`Día ${PLAN.salida}: comparar`, 'Ponemos los números al lado de los del primer día y decidís cómo seguir.'],
        ] },
        { h: '¿Qué dice el informe?', p: ['Entra en una página y se entiende sin saber de marketing. Cada número va al lado del que tenías el primer día.'], checks: [
          'Cuántas consultas llegaron, y cuántas fuera de tu horario.',
          'Cuántas llamadas y pedidos de «cómo llegar» hubo desde Google.',
          'Cuánta gente entró a tu web y a qué páginas.',
          'Cuántas reseñas nuevas tenés y cómo quedó tu nota.',
        ] },
        { h: 'Las condiciones, en simple', condiciones: true, lista: [
          ['Con la web incluida', `Pagás una cuota por mes y la web va adentro. Por eso hay ${PLAN.meses} meses de permanencia. Después seguís mes a mes y, si querés irte, avisás con ${PLAN.aviso} días.`],
          ['Sin permanencia', 'Pagás la web al empezar y la cuota mes a mes, desde el primer día.'],
          [`La salida a los ${PLAN.salida} días`, `Es para quien eligió la web incluida. Con ${PLAN.salidaMeses} meses pagos, si no estás conforme, avisás en los 10 días siguientes y te vas sin pagar lo que falta de la web. En ese caso la web se apaga, o te la quedás pagando lo que falta.`],
          ['Una empresa por zona', `En Crecimiento y Expansión no tomamos a otro negocio de tu rubro a menos de ${PLAN.cuadras} cuadras mientras el plan esté activo. Queda escrito en el acuerdo.`],
          ['Lo que va aparte', 'La inversión en anuncios, que le pagás directo a Google o a Meta; los mensajes del agente que pasen de 2.000 por mes; conectar un sistema de turnos que no sea Google Calendar, y las sucursales adicionales.'],
          ['Lo que no prometemos', 'Clientes, ventas ni el primer lugar en Google: nadie puede garantizarlo. Nos comprometemos con el trabajo, con las fechas y con mostrarte los números.'],
        ] },
        { h: '¿Plan mensual o web sola?', p: ['La web se hace con el mismo cuidado en las dos. Cambia lo que pasa alrededor.'], tabla: {
          cab: ['', 'Plan mensual', 'Web sola'],
          filas: [
            ['Conviene si', 'Recibís consultas seguido: consultorio, gastronomía, estética, comercio, servicios', 'Recibís pocas y grandes: arquitectura, construcción, industria'],
            ['Cómo se paga', 'Una cuota por mes, con la web adentro', 'Por proyecto, según la propuesta'],
            ['Después de publicar', 'Seguimos todos los meses con Google, reseñas, redes y cambios', 'Pedís cada cambio cuando lo necesitás'],
            ['De quién es la web', `Tuya a los ${PLAN.meses} meses`, 'Tuya al terminar de pagarla'],
            ['Dónde', 'Argentina', 'Cualquier país, a distancia'],
          ],
        } },
      ],
      proyectosT: 'Webs que podés recorrer ahora',
      faq: [
        ['¿Cuánto sale el plan?', 'Depende de cuál te convenga, y te lo pasamos por escrito después de una charla corta. No publicamos el número porque primero queremos saber si te sirve: si no es para vos, también te lo decimos.'],
        ['¿La web es gratis?', `No es gratis, está incluida: la pagás con la cuota del plan. Cuando completás los ${PLAN.meses} meses, es tuya.`],
        ['¿Tengo que tener algo listo para empezar?', 'Alcanza con contarnos de qué es tu negocio. Para la web hacen falta el logo, los servicios, los horarios y los accesos. Los textos los escribimos nosotros y las fotos las sacamos en la visita.'],
        ['Ya tengo quien me lleva las redes. ¿Sirve igual?', 'Sí, no hace falta cambiarlo. Nos podemos ocupar de la web, de Google y de las consultas, y coordinamos con esa persona. Contanos cómo lo tenés hoy.'],
        ['¿Cómo es el agente?', `Contesta lo que te preguntan siempre: horarios, dirección, servicios, cómo pedir un turno. Usa solo los datos de tu negocio, avisa que es automático y, si no sabe algo, te pasa la charla. ${AGENTE_DONDE.es}`],
        ['¿Me garantizan clientes?', 'No, y desconfiá de quien te lo garantice: no depende solo de nosotros. Todos los meses te mostramos cuántas consultas, llamadas y reseñas hubo, al lado de cómo estabas el primer día.'],
        ['¿El plan es para cualquier parte del país?', 'Es para Argentina, porque vamos a tu negocio a sacar las fotos y los videos. Contanos en qué zona estás y vemos cómo organizamos la visita. Para otros países hacemos webs a distancia.'],
        ['¿Qué pasa con mi dominio y mis cuentas si me voy?', 'El dominio, el perfil de Google y las redes están a tu nombre desde el primer día, así que te quedan. No tenés que pedirnos permiso para entrar ni para llevártelos.'],
      ],
      cierre: 'Ves cómo quedaría tu web antes de pagar.',
    },
    en: {
      migas: 'Monthly plan', nombre: 'Monthly marketing plan with the website included',
      titulo: 'Monthly marketing plan for Argentine businesses | Maná',
      descripcion: 'Website, Google, reviews, social media and an AI agent for one monthly fee, with the website included. For businesses based in Argentina.',
      h1: 'Monthly marketing plan, with the website included',
      bajada: 'For businesses in Argentina: the website, Google, reviews, social media and an agent that replies at any hour, for one monthly fee. With dates, and with the numbers in plain sight.',
      cta: 'Ask for your preview', wa: 'Hi Maná, I’d like to know more about the monthly plan.',
      datos: ['Website included in the fee', 'Preview at no cost', 'A report every month', 'Domain and Google in your name'],
      bloques: [
        { h: 'Who is it for?', p: ['Businesses based in Argentina that do good work and get inquiries, but lose some along the way. We visit you to take the photos and film, so for now the plan isn’t available in other countries. If you’re elsewhere, we build <a href="/en/services/web-design/">websites remotely</a>.'], checks: [
          'People recommend you, look you up on Google and find nothing, or something outdated.',
          'Someone writes at ten at night and nobody replies until the next day.',
          'Your clients are happy and haven’t written it anywhere.',
          'Your Instagram account has been quiet for months.',
          'Clients miss appointments and that time slot stays empty.',
        ] },
        { h: 'What each part solves', lista: [
          ['The website', 'Five <a href="/en/services/web-design/">custom</a> pages, with the copy written, hosting and small changes every month.'],
          ['Your Google profile', 'We <a href="/en/services/google-business-profile/">put it in order in the first week</a> and keep it current, with updates every month.'],
          ['Reviews', 'A QR code for the counter, a link and a ready-made message to <a href="/en/services/google-reviews/">ask for them</a>. Everyone gets the same request, with no reward.'],
          ['Searches', 'Pages per service and per area, so people find you <a href="/en/services/local-seo/">by what you do</a> and not only by name. It takes months, and we say so.'],
          ['The agent', 'An <a href="/en/services/ai-agent/">assistant with your business’s information</a>: it answers the usual questions, says it’s automatic and hands the chat to you when a person is needed.'],
          ['Appointments', 'A reminder 24 hours before, to confirm or change. It works with Google Calendar.'],
          ['Social media', 'A month of <a href="/en/services/social-media-management/">content</a> filmed in one two-hour visit and approved in one go.'],
          ['Ads', '<a href="/en/services/google-and-meta-ads/">Google and Meta campaigns</a>, once the rest is working. Only in the Expansion plan.'],
        ], recorrido: true },
        { h: 'What’s in each plan?', p: ['All three include the website. What changes is how much gets done each month. Growth suits most businesses that get inquiries every day.', AGENTE_DONDE.en], planes: true },
        { h: 'How it goes, with dates', pasos: [
          ['Before: a preview', 'A short chat and a 20-minute video call where you see what your website would look like. It costs nothing and, if you don’t like it, that’s the end of it.'],
          ['Day 1: where you stand', 'We sign the agreement and write down the starting point: reviews, calls from Google, how long you take to reply. Without it there’s nothing to compare against.'],
          ['Week 1: Google and the visit', 'We put your profile in order, bring you the review QR code and spend two hours at your business taking photos and filming.'],
          [`Business day ${PLAN.diasWeb}: the website goes live`, 'Counted from the day you send us all the material: logo, services, hours and logins. If your plan includes the agent, it’s switched on that day too, on the website.'],
          ['Day 30: the first report', 'One page with the month’s numbers and a 20-minute meeting to go over it.'],
          ['Every month', 'You approve the calendar in one go and we do the rest: content, Google updates, website changes and the report.'],
          [`Day ${PLAN.salida}: compare`, 'We put the numbers next to the ones from day one and you decide how to go on.'],
        ] },
        { h: 'The terms, in plain words', condiciones: true, lista: [
          ['With the website included', `You pay a monthly fee and the website is part of it. That’s why there’s a ${PLAN.meses}-month commitment. After that it’s month to month, with ${PLAN.aviso} days’ notice to leave.`],
          ['Without a commitment', 'You pay for the website upfront and the fee month to month, from day one.'],
          [`Leaving at ${PLAN.salida} days`, `This is for those who chose the website included. With ${PLAN.salidaMeses} months paid, if you’re not happy, you tell us within the next 10 days and leave without paying what’s left of the website. In that case the website is switched off, or you keep it by paying what’s left.`],
          ['One company per area', `In Growth and Expansion we don’t take another business from your industry within ${PLAN.cuadras} blocks while the plan is active. It’s written in the agreement.`],
          ['What’s extra', 'Ad spend, which you pay straight to Google or Meta; agent messages over 2,000 a month; connecting a booking system other than Google Calendar, and additional branches.'],
          ['What we don’t promise', 'Clients, sales or the first spot on Google: nobody can guarantee that. We commit to the work, the dates and showing you the numbers.'],
        ] },
      ],
      proyectosT: 'Websites you can browse right now',
      faq: [
        ['How much does the plan cost?', 'It depends on which one suits you, and we send it in writing after a short chat. If it isn’t for you, we’ll tell you that too.'],
        ['My business isn’t in Argentina. What can you do for me?', 'Everything that can be done remotely: <a href="/en/services/web-design/">a new website</a>, <a href="/en/services/website-redesign/">a redesign</a>, your Google profile, local SEO, ads, content from your own material and the AI agent. Each one is quoted in writing.'],
        ['Is the website free?', `It isn’t free, it’s included: you pay for it with the monthly fee. Once you complete the ${PLAN.meses} months, it’s yours.`],
        ['Can the website be in English and Spanish?', 'Yes. If you get clients from abroad, tell us at the start and we’ll include it in the proposal.'],
        ['Do you guarantee clients?', 'No, and be wary of anyone who does. Every month we show you how many inquiries, calls and reviews there were, next to where you stood on day one.'],
      ],
      cierre: 'See your website before you pay for it.',
    },
  },

  {
    ruta: '/marketing-odontologico/', actual: 'servicios', hablemos: 'plan', rubro: 'odontologia',
    relacionados: ['seo-local', 'resenas-de-google', 'bots-de-whatsapp'],
    es: {
      migas: 'Marketing odontológico', nombre: 'Marketing odontológico',
      titulo: 'Marketing odontológico: web, Google y turnos | Maná',
      descripcion: 'Marketing para dentistas y clínicas: una página por tratamiento, perfil de Google, reseñas, redes y un agente que contesta obras sociales y turnos.',
      h1: 'Marketing odontológico para consultorios y clínicas',
      bajada: 'Para dentistas que reciben consultas y pierden una parte: el paciente que escribe a la noche, el que busca «implantes» y tu barrio, y el turno que quedó vacío. Web, Google, reseñas, redes y un agente, en una cuota por mes.',
      cta: 'Pedí tu muestra', wa: 'Hola Maná, tengo un consultorio odontológico y quiero ver una muestra.',
      datos: ['Una página por tratamiento', 'Muestra sin costo', 'Un consultorio por zona', 'Con los límites de la Ley 17.132'],
      bloques: [
        { h: '¿Dónde se pierden los pacientes?', lista: [
          ['El turno que se cae', 'El sillón vacío no se recupera. Un recordatorio 24 horas antes deja tiempo para confirmar, cambiar o darle el lugar a otro.'],
          ['El mensaje de las diez de la noche', 'Quien tiene una molestia les escribe a varios consultorios y va al que le contesta primero.'],
          ['Los tratamientos que se buscan por nombre', 'Implantes, ortodoncia y estética se buscan en Google con la zona al lado. Si tu web tiene una sola página de «servicios», es difícil que aparezca.'],
          ['El paciente que no vuelve', 'La limpieza de cada seis meses se olvida. Un mensaje a quien ya te conoce, con su permiso, se lo recuerda.'],
        ] },
        { h: '¿Qué incluye para un consultorio?', lista: [
          ['Una web para odontólogos', 'Los tratamientos por separado, el equipo con su matrícula, las obras sociales, cómo llegar y el pedido de turno a un toque. Los textos los escribimos nosotros y los revisás vos.'],
          ['Perfil de Google', 'Categorías, horarios, fotos del consultorio y <a href="/servicios/perfil-de-google/">dos novedades por mes</a>. Es lo primero que se ve cuando buscan «dentista cerca».'],
          ['Reseñas', 'Un QR en recepción y el mensaje listo para mandar después de la visita. <a href="/servicios/resenas-de-google/">El pedido es igual para todos</a> los pacientes, y las respuestas nunca dan datos de salud.'],
          ['Agente a cualquier hora', 'Responde horarios, obras sociales, medios de pago y cómo pedir turno. <a href="/servicios/bots-de-whatsapp/">Así trabaja el agente</a>.'],
          ['Contenido de una sola visita', 'Dos horas en el consultorio: quién atiende, cómo es una primera consulta, la pregunta que más te hacen. Lo aprobás junto, antes de que salga.'],
          ['Anuncios, más adelante', 'Cuando lo demás ya funciona, <a href="/servicios/anuncios-en-google-y-meta/">campañas</a> por tratamiento, con su propia página.'],
        ] },
        { h: '¿Qué hace el agente, y qué no?', p: [`Es un asistente automático y lo dice en el primer mensaje. ${AGENTE_DONDE.es}`], tabla: {
          cab: ['Situación', 'Qué hace'],
          filas: [
            ['Preguntan horarios, dirección, obras sociales o medios de pago', 'Contesta con los datos que nos pasaste'],
            ['Quieren un turno', 'Toma el nombre, el motivo y el horario que les queda bien. Lo agenda si usás Google Calendar; si no, te deja el pedido'],
            ['Cuentan dolor, un golpe o sangrado', 'Avisa enseguida a una persona del consultorio'],
            ['Hacen un reclamo o una pregunta que no conoce', 'No inventa: pasa la conversación'],
            ['Piden un diagnóstico, una medicación o un precio que no tiene', 'No lo da, y explica quién se lo puede responder'],
          ],
        } },
        { h: 'Lo que la ley no deja publicar', p: [`En la Ciudad de Buenos Aires y Tierra del Fuego rige la <a href="${LEY}" target="_blank" rel="noopener">Ley 17.132</a> (artículos 10 y 30); en cada provincia manda su colegio. Armamos la web y las redes con esto desde el principio, y vos lo confirmás con tu colegio antes de publicar.`], lista: [
          ['Precios y promociones', 'No se anuncian el valor de la consulta, descuentos ni consultas sin cargo.'],
          ['Agradecimientos de pacientes', 'Por eso las reseñas quedan en Google: no las pasamos a la web ni a los posteos.'],
          ['Resultados con fecha', 'Nada de «tu sonrisa nueva en siete días», ni de tratamientos infalibles.'],
          ['«Especialista»', 'Solo si el título está registrado como tal.'],
        ] },
        { h: 'Recorré una muestra', p: [`Armamos la web de una clínica inventada, en Villa Urquiza, para que veas cómo se ordenan los tratamientos, el equipo, las obras sociales y el pedido de turno: <a href="${MUESTRA}" target="_blank" rel="noopener">plantilla-odontologia.manaestudio.ar</a>. Los nombres y los datos no son reales.`, 'La tuya la preparamos con tu nombre y tu zona antes de la reunión. Son 20 minutos por videollamada, sin costo, y si no te gusta queda ahí.'] },
        { h: '¿Cómo empezamos?', pasos: [
          ['Nos escribís', 'Nombre del consultorio, zona y qué tenés hoy: web, perfil de Google, redes.'],
          ['Ves tu muestra', 'Una videollamada de 20 minutos con la web como quedaría.'],
          ['Primera semana', 'Perfil de Google ordenado, QR de reseñas en recepción y la visita para fotos y videos.'],
          [`Web publicada en ${PLAN.diasWeb} días hábiles`, 'Desde que nos pasás todo el material. Si no llegamos, el segundo mes no lo pagás.'],
          ['Todos los meses', 'Contenido aprobado, novedades en Google, cambios en la web y un informe de una página. <a href="/plan-mensual/">Qué trae cada plan</a>.'],
        ] },
      ],
      faq: [
        ['¿Trabajan con otro consultorio de mi zona?', `No tomamos dos a menos de ${PLAN.cuadras} cuadras mientras el plan Crecimiento o Expansión esté activo. Queda escrito en el acuerdo.`],
        ['¿Se conecta con mi sistema de turnos?', 'El recordatorio funciona con Google Calendar. Si usás otro sistema, lo revisamos y te pasamos por escrito cuánto sale conectarlo.'],
        ['No quiero que un robot atienda a mis pacientes.', 'Contesta lo administrativo y lo aclara. No da consejos de salud y, si alguien tiene dolor o una urgencia, avisa a una persona. Vos ves todas las conversaciones y podés tomar cualquiera.'],
        ['¿Cuánto tarda en aparecer una página de implantes en Google?', 'Meses, no semanas, y depende de la competencia de tu zona. Por eso empezamos por el perfil de Google y las reseñas.'],
        ['¿Me garantizan pacientes nuevos?', 'No. Nadie puede, y en salud la ley además limita lo que se promete. Te mostramos cada mes cuántas consultas, llamadas y reseñas hubo, comparadas con el primer día.'],
        ['¿Puedo contratar solo la web del consultorio?', 'Sí. Es un proyecto aparte, con su propuesta por escrito, y es tuya al terminar de pagarla. Contanos qué tratamientos hacés y cuántas páginas imaginás.'],
      ],
      cierre: '¿Te mostramos cómo quedaría la web de tu consultorio?',
    },
    en: {
      migas: 'Dental website design', nombre: 'Dental website design',
      titulo: 'Dental website design for clinics and dentists | Maná',
      descripcion: 'Custom websites for dentists and dental clinics: one page per treatment, appointment requests, Google profile, reviews and an AI agent.',
      h1: 'Dental website design for practices and clinics',
      bajada: 'Patients search for a treatment and an area, compare two or three practices and write to the one that’s clear and replies. We build the website that answers them, and take care of what gets them there.',
      cta: 'Get a quote', hablemos: 'cero', wa: 'Hi Maná, I have a dental practice and I’d like a website.',
      datos: ['One page per treatment', 'Phone first', 'English and Spanish', 'Built remotely'],
      bloques: [
        { h: 'What patients check before they book', lista: [
          ['Whether you do what they need', 'Implants, orthodontics or whitening are searched by name, with the area next to it. A single “services” page rarely shows up for any of them.'],
          ['Who will treat them', 'Names, photos and license numbers. A stock photo of a perfect smile says nothing.'],
          ['Whether they can afford it', 'Insurance plans and payment options, where they’re easy to find.'],
          ['How to get an appointment', 'One tap to book, call or write, from a phone, without hunting for the number.'],
        ] },
        { h: 'What’s included', lista: [
          ['One page per treatment', 'What it is, the steps, how long it takes and common questions, written by us and checked by you.'],
          ['Appointment requests', 'A short form, WhatsApp or the booking system you already use, if it allows it.'],
          ['Team and practice', 'Each professional with their training and license, and real photos of the place.'],
          ['Ready for Google', 'Titles, speed, structured data for dental practices and a page for each location.'],
          ['English and Spanish', 'Each language at its own address, for practices with patients who speak both.'],
          ['What surrounds it', 'Your <a href="/en/services/google-business-profile/">Google Business Profile</a>, <a href="/en/services/google-reviews/">reviews</a>, <a href="/en/services/local-seo/">local SEO</a> and <a href="/en/services/google-and-meta-ads/">ads</a>, together or one at a time.'],
        ] },
        { h: 'An agent for after-hours messages', p: [`It’s an automatic assistant and says so in its first message. ${AGENTE_DONDE.en}`], tabla: {
          cab: ['Situation', 'What it does'],
          filas: [
            ['They ask about hours, address, insurance or payment', 'It answers with the information you gave us'],
            ['They want an appointment', 'It takes their name, reason and preferred time, and books it if you use Google Calendar'],
            ['They mention pain, a blow or bleeding', 'It alerts a person at the practice right away'],
            ['They ask for a diagnosis, medication or a price it doesn’t have', 'It doesn’t give one, and explains who can answer'],
          ],
        } },
        { h: 'Browse a sample', p: [`We built a website for an invented clinic in Buenos Aires so you can see how treatments, team, insurance and bookings are laid out: <a href="${MUESTRA}" target="_blank" rel="noopener" hreflang="es">plantilla-odontologia.manaestudio.ar</a> (in Spanish). The names and details aren’t real.`] },
        { h: 'Advertising rules', p: ['What a dentist can publish depends on the country, and often on the state or the board: prices, offers, patient testimonials and the word “specialist” are the usual limits. We write without superlatives or promised results, and you confirm the rest with your board before it goes live.'] },
        { h: 'How we work', pasos: [
          ['You tell us about the practice', 'Treatments, area, team and what you have today.'],
          ['A written proposal', 'Pages, features, price and timeline.'],
          ['The website at a test address', 'You open it on your phone, ask for changes and approve it.'],
          ['Published on your domain', 'Old addresses are redirected, so people who find them on Google land on the new pages.'],
        ] },
      ],
      faq: [
        ['Do you work with practices outside Argentina?', 'Yes, remotely, in English and Spanish, over email, WhatsApp and video calls. In Argentina there’s also a <a href="/en/monthly-plan/">monthly plan</a> with the website included.'],
        ['Can the website connect to my booking software?', 'If your software has a booking link or a widget, yes. Tell us which one you use and we’ll check before quoting.'],
        ['Does the website handle medical records?', 'No. It asks for contact details and the reason for the visit. If your country requires a specific tool for patient data, tell us which one you use before we quote.'],
        ['How long until a treatment page shows up on Google?', 'Months, not weeks, and it depends on the competition in your area. That’s why the Google profile and reviews come first.'],
        ['Can you guarantee new patients?', 'No. Nobody can, and health advertising rules often forbid promising it. We commit to the work and show you the numbers.'],
      ],
      cierre: 'Shall we plan your practice’s website?',
    },
  },
];
