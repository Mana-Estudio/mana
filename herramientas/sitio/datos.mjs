// Los datos de Maná que se repiten en todo el sitio: dirección, contacto, servicios, planes y preguntas frecuentes.
// Los usan marco.mjs (menú, pie, datos para buscadores), home.mjs (portada y plan) y generar.mjs (plan, servicios,
// blog, sitemap, llms.txt).
// El WhatsApp, el email y el Instagram están también en assets/js/contacto.js: si cambian, van en los dos.

export const SITIO = 'https://www.manaestudio.ar';

export const CONTACTO = {
  whatsapp: '5491136616533',
  whatsappTexto: '+54 9 11 3661-6533',
  email: 'info@manaestudio.ar',
  instagram: 'manaestudio.ar',
  instagramUrl: 'https://www.instagram.com/manaestudio.ar/',
};
export const wa = (texto) => `https://wa.me/${CONTACTO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

// Los mensajes con los que arranca el chat en la home, el pie y el contacto (contacto.js tiene los mismos).
export const SALUDO = {
  es: 'Hola Maná, quiero contarles de mi negocio.',
  en: 'Hi Maná, I’d like to tell you about my business.',
};

// Lo que hacemos. Cada servicio tiene su página en los dos idiomas: /servicios/<slug>/ (servicios.mjs) y
// /en/services/<slugEn>/ (servicios.en.mjs).
// `hablemos` es el tipo de proyecto con el que arranca el formulario (o, en los de alrededor, el servicio que marca).
// Primero la web. Después, con `grupo: 'alrededor'`, lo que la rodea, que es lo que suma el plan mensual. `etapa` es su
// paso en el recorrido del cliente (ETAPAS, abajo) y `mockup` su ilustración (alrededor.mjs); `corto` es el texto de su
// tarjeta y `plan`, desde qué plan viene incluido (PLANES, abajo).
export const SERVICIOS = [
  {
    slug: 'diseno-web', slugEn: 'web-design', hablemos: 'cero', plan: 'presencia',
    es: { nombre: 'Diseño web a medida', menu: 'Diseño web', resumen: 'Tu web de empresa desde cero: estructura, textos, diseño y código propios, con las consultas directo a tu WhatsApp.' },
    en: { nombre: 'Custom web design', menu: 'Web design', resumen: 'Your company website from scratch: our own structure, copy, design and code, with inquiries going straight to your WhatsApp or inbox.' },
  },
  {
    slug: 'rediseno-web', slugEn: 'website-redesign', hablemos: 'rediseno', plan: 'presencia',
    es: { nombre: 'Rediseño web', menu: 'Rediseño web', resumen: 'Tomamos la web que ya tenés, te mostramos qué le falta y la dejamos rápida, clara y lista para que te escriban.' },
    en: { nombre: 'Website redesign', menu: 'Website redesign', resumen: 'We take the website you already have, show you what it’s missing and make it fast, clear and ready to bring you inquiries.' },
  },
  {
    slug: 'landing-page', slugEn: 'landing-pages', hablemos: 'landing',
    es: { nombre: 'Landing page', menu: 'Landing page', resumen: 'Una sola página para vender un servicio o un producto, pensada para el tráfico de Instagram y de Google Ads.' },
    en: { nombre: 'Landing page design', menu: 'Landing pages', resumen: 'A single page to sell one service or product, built for traffic coming from Instagram and Google Ads.' },
  },
  {
    slug: 'tienda-online', slugEn: 'online-stores', hablemos: 'tienda', etapa: 'compran', mockup: 'tienda',
    es: { nombre: 'Tienda online', menu: 'Tienda online', resumen: 'Catálogo, carrito y cobro con Mercado Pago, sobre Tiendanube, Shopify o a medida. Y si querés, la gestionamos: productos, precios y promociones.',
      corto: 'Una tienda fácil de usar desde el celular, y la mantenemos: productos, precios, promociones y pedidos.',
      ilustracion: 'Ejemplo de una tienda en el celular: productos con precio, el carrito con el total y las formas de pago, y el aviso de un pedido nuevo.' },
    en: { nombre: 'Online store', menu: 'Online stores', resumen: 'Catalog, cart and payments, on Shopify, Tiendanube or custom-coded. And if you like, we run it for you: products, prices and offers.',
      corto: 'A store that’s easy to use on a phone, and we keep it running: products, prices, offers and orders.',
      ilustracion: 'Example of a store on a phone: products with prices, the cart with its total and payment options, and a new order notification.' },
  },
  {
    slug: 'plataformas-a-medida', slugEn: 'custom-platforms', hablemos: 'plataforma',
    es: { nombre: 'Plataforma a medida', menu: 'Plataformas a medida', resumen: 'Portal de clientes, turnos, cotizadores o un panel interno: el sistema que hoy resolvés con planillas y mensajes.' },
    en: { nombre: 'Custom web platform', menu: 'Custom platforms', resumen: 'Client portal, bookings, quote builders or an internal dashboard: the system you now run on spreadsheets and messages.' },
  },
  {
    slug: 'perfil-de-google', slugEn: 'google-business-profile', hablemos: 'google_perfil', grupo: 'alrededor', etapa: 'encuentran', mockup: 'google', plan: 'presencia',
    es: { nombre: 'Perfil de negocio en Google', menu: 'Perfil de Google', resumen: 'Ordenamos tu ficha de Google y la mantenemos al día: datos correctos, buenas fotos, dos novedades por mes y un link directo a tu web.', corto: 'Horarios, fotos y datos correctos, con dos novedades por mes, para cuando te buscan cerca.',
      ilustracion: 'Ejemplo de una ficha de negocio en el mapa: tu negocio marcado, con reseñas, horario y los botones para llamar, ver cómo llegar o entrar a la web.' },
    en: { nombre: 'Google Business Profile management', menu: 'Google Business Profile', resumen: 'We get your Google listing in order and keep it current: accurate details, good photos, two updates a month and a direct link to your website.', corto: 'The right hours, photos and details, with two updates a month, for when people nearby look for you.',
      ilustracion: 'Example of a business listing on the map: your business pinned, with reviews, opening hours and buttons to call, get directions or visit the website.' },
  },
  {
    slug: 'seo-local', slugEn: 'local-seo', hablemos: 'seo', grupo: 'alrededor', etapa: 'encuentran', mockup: 'busqueda', plan: 'presencia',
    es: { nombre: 'SEO local', menu: 'SEO local', resumen: 'Páginas para cada servicio y cada zona, para que te encuentren por lo que hacés y no solo por tu nombre.', corto: 'Una página por servicio y por zona, para que te encuentren por lo que hacés.',
      ilustracion: 'Ejemplo de una búsqueda en Google de un servicio en un barrio, con la página de tu negocio entre los resultados y la lista de páginas de tu web.' },
    en: { nombre: 'Local SEO', menu: 'Local SEO', resumen: 'A page for each service and each area, so people find you by what you do and not only by your name.', corto: 'One page per service and per area, so people find you by what you do.',
      ilustracion: 'Example of a Google search for a service in a neighborhood, with your business’s page among the results and the list of pages on your website.' },
  },
  {
    slug: 'anuncios-en-google-y-meta', slugEn: 'google-and-meta-ads', hablemos: 'anuncios', grupo: 'alrededor', etapa: 'encuentran', mockup: 'anuncios', plan: 'expansion',
    es: { nombre: 'Campañas en Google y Meta', menu: 'Anuncios', resumen: 'Anuncios en Google, Instagram y Facebook, con una página propia para cada campaña y la inversión pagada por vos directo a la plataforma.', corto: 'Anuncios en Google, Instagram y Facebook, con una página propia para cada campaña.',
      ilustracion: 'Ejemplo de una campaña: un anuncio de Google, la página a la que lleva en el celular y cuántas consultas trajo cada campaña.' },
    en: { nombre: 'Google and Meta ads', menu: 'Google and Meta ads', resumen: 'Ads on Google, Instagram and Facebook, with a dedicated page for each campaign and the ad spend paid by you straight to the platform.', corto: 'Ads on Google, Instagram and Facebook, with a dedicated page for each campaign.',
      ilustracion: 'Example of a campaign: a Google ad, the page it leads to on a phone and how many inquiries each campaign brought.' },
  },
  {
    slug: 'redes-sociales', slugEn: 'social-media-management', hablemos: 'redes', grupo: 'alrededor', etapa: 'conocen', mockup: 'redes', plan: 'crecimiento',
    es: { nombre: 'Gestión de redes sociales', menu: 'Redes sociales', resumen: 'Instagram y Facebook al día sin que tengas que pensar en eso: grabamos en tu negocio, aprobás el mes de una sola vez y publicamos nosotros.', corto: 'Instagram y Facebook al día: aprobás el mes de una sola vez y publicamos nosotros.',
      ilustracion: 'Ejemplo de un plan del mes: un calendario con las publicaciones de cada día, unas ya publicadas y otras programadas, y un mensaje respondido.' },
    en: { nombre: 'Social media management', menu: 'Social media', resumen: 'Instagram and Facebook kept up to date without you having to think about it: you approve the month in one go and we do the posting.', corto: 'Instagram and Facebook kept up to date: you approve the month in one go and we post.',
      ilustracion: 'Example of a monthly plan: a calendar with each day’s posts, some already published and others scheduled, and a message that got a reply.' },
  },
  {
    slug: 'contenido-para-redes', slugEn: 'social-media-content', hablemos: 'contenido', grupo: 'alrededor', etapa: 'conocen', mockup: 'contenido', plan: 'crecimiento',
    es: { nombre: 'Contenido para redes', menu: 'Contenido para redes', resumen: 'Posteos, carruseles e historias diseñados con la cara de tu marca y escritos para que se entiendan en dos segundos.', corto: 'Posteos, carruseles e historias con la cara de tu marca, escritos para entenderse rápido.',
      ilustracion: 'Ejemplo de piezas para redes: un carrusel de cinco láminas, un posteo de producto y una cita, con el texto de la publicación abajo.' },
    en: { nombre: 'Social media content', menu: 'Social media content', resumen: 'Posts, carousels and stories designed in your brand’s look and written to be understood in two seconds.', corto: 'Posts, carousels and stories that look like your brand and are written to be understood fast.',
      ilustracion: 'Example of social media pieces: a five-slide carousel, a product post and a quote, with the post’s caption underneath.' },
  },
  {
    slug: 'videos', slugEn: 'video-editing', hablemos: 'videos', grupo: 'alrededor', etapa: 'conocen', mockup: 'videos', plan: 'crecimiento',
    es: { nombre: 'Videos para redes y webs', menu: 'Videos', resumen: 'Reels con tu negocio y tu gente, grabados en una visita de dos horas, y videos livianos para mostrar tu trabajo en la web.', corto: 'Reels con tu negocio y tu gente, grabados en una visita, y videos livianos para tu web.',
      ilustracion: 'Ejemplo de un video vertical con subtítulos y, al lado, la línea de edición con sus cortes, la música y los formatos de cada red.' },
    en: { nombre: 'Video editing for social media and websites', menu: 'Videos', resumen: 'Reels and short videos edited from the footage you record, with captions, plus light videos that show your work on your website.', corto: 'Reels and short videos edited from your footage, and light videos for your website.',
      ilustracion: 'Example of a vertical video with captions and, next to it, the editing timeline with its cuts, the music and each network’s formats.' },
  },
  {
    slug: 'resenas-de-google', slugEn: 'google-reviews', hablemos: 'resenas', grupo: 'alrededor', etapa: 'eligen', mockup: 'resenas', plan: 'presencia',
    es: { nombre: 'Reseñas de Google', menu: 'Reseñas de Google', resumen: 'Un QR para el mostrador, un link y el mensaje listo para pedirle la reseña a cada cliente, y una respuesta para cada una.', corto: 'Un QR para el mostrador, un link y el mensaje listo para pedirla, y una respuesta para cada una.',
      ilustracion: 'Ejemplo de un cartel con código QR para el mostrador, el mensaje que le pide la reseña a un cliente y una reseña con su respuesta.' },
    en: { nombre: 'Google reviews', menu: 'Google reviews', resumen: 'A QR code for the counter, a link and a ready-made message to ask every client for a review, and a reply to each one.', corto: 'A QR code for the counter, a link and a ready-made message to ask for them, and a reply to each one.',
      ilustracion: 'Example of a counter sign with a QR code, the message asking a client for a review and a review with its reply.' },
  },
  {
    slug: 'bots-de-whatsapp', slugEn: 'ai-agent', hablemos: 'whatsapp_bot', grupo: 'alrededor', etapa: 'escriben', mockup: 'whatsapp', plan: 'crecimiento',
    es: { nombre: 'Agente de IA para WhatsApp y web', menu: 'Agente de IA', resumen: 'Contesta lo que te preguntan siempre, a cualquier hora y con los datos de tu negocio. Si hace falta una persona, te pasa la conversación.', corto: 'Contesta a cualquier hora con los datos de tu negocio y te pasa la charla cuando hace falta.',
      ilustracion: 'Ejemplo de una conversación a la noche: un cliente pide turno, el agente le ofrece horarios, lo reserva y le avisa que le va a mandar un recordatorio.' },
    en: { nombre: 'AI agent for WhatsApp and your website', menu: 'AI agent', resumen: 'It answers the questions you always get, at any hour and with your business’s information. When a person is needed, it hands the conversation to you.', corto: 'It replies at any hour with your business’s information and hands the chat to you when needed.',
      ilustracion: 'Example of a late-night conversation: a client asks for an appointment, the agent offers times, books it and says it will send a reminder.' },
  },
];

// ---------- Direcciones en inglés ----------
// La versión en inglés de una página es "/en" + su dirección, salvo estas. rutaEn('/servicios/diseno-web/') →
// '/en/services/web-design/'. middleware.js lleva la misma lista (la escribe generar.mjs).
export const RUTAS_EN = {
  '/plan-mensual/': '/en/monthly-plan/',
  '/marketing-odontologico/': '/en/dental-website-design/',
  '/servicios/': '/en/services/',
  ...Object.fromEntries(SERVICIOS.map((s) => [`/servicios/${s.slug}/`, `/en/services/${s.slugEn}/`])),
};
export const rutaEn = (ruta) => RUTAS_EN[ruta] || `/en${ruta}`;
// La dirección de una página en el idioma pedido.
export const ruta = (r, en = false) => (en ? rutaEn(r) : r);

// El recorrido del cliente, en orden. La web es "eligen": ahí está el resto de SERVICIOS.
export const ETAPAS = [
  { clave: 'encuentran', nombre: 'Te encuentran', en: 'They find you' },
  { clave: 'conocen', nombre: 'Te conocen', en: 'They get to know you' },
  { clave: 'eligen', nombre: 'Te eligen', en: 'They choose you' },
  { clave: 'escriben', nombre: 'Te escriben', en: 'They message you' },
  { clave: 'compran', nombre: 'Te compran', en: 'They buy' },
];

// ---------- El plan mensual ----------
// La fuente es el Plan de venta del admin (mana-admin, src/plan-venta.js): si cambia allá, cambia acá.
// Lo que NO va en el sitio: precios, cantidades de posteos y reels (todavía sin confirmar) y el plan sin redes.
// El agente y los recordatorios por WhatsApp dependen de que Meta apruebe cada número: siempre se aclara (AGENTE_DONDE).
// El plan es solo para Argentina, porque hay que ir al negocio a sacar fotos y grabar.
export const PLAN = { meses: 6, salida: 90, salidaMeses: 3, aviso: 30, diasWeb: 15, cuadras: 15 };
export const AGENTE_DONDE = {
  es: 'El agente arranca contestando en tu web. En WhatsApp se prende cuando Meta aprueba la conexión de tu número: el trámite lo hacemos nosotros y la fecha la pone Meta.',
  en: 'The agent starts by answering on your website. On WhatsApp it’s switched on once Meta approves your number’s connection: we handle the paperwork and Meta sets the date.',
};
export const PLANES = [
  {
    id: 'presencia',
    es: {
      nombre: 'Presencia', para: 'Para que te encuentren en Google y tengas una web que muestre bien lo que hacés.',
      incluye: [
        'Web de 5 páginas hecha a medida, con los textos y el hosting',
        'Perfil de Google ordenado y con 2 novedades por mes',
        'Pedido de reseñas con link, QR para el mostrador y mensaje listo',
        'SEO local: aparecer cuando te buscan en tu zona',
        'Hasta 3 cambios chicos por mes en la web',
        'Informe mensual de una página',
      ],
    },
    en: {
      nombre: 'Presence', para: 'To be found on Google and have a website that shows what you do.',
      incluye: [
        'Custom 5-page website, with copy and hosting',
        'Google Business Profile in order, with 2 updates a month',
        'Review requests with a link, a QR code for the counter and a ready-made message',
        'Local SEO: showing up when people search in your area',
        'Up to 3 small website changes a month',
        'One-page monthly report',
      ],
    },
  },
  {
    id: 'crecimiento', destacado: true,
    es: {
      nombre: 'Crecimiento', para: 'Para que te encuentren, para que el que escribe a cualquier hora tenga respuesta y para que se te caigan menos turnos.',
      incluye: [
        'Todo lo de Presencia',
        'Agente que responde las 24 horas en tu web y en WhatsApp, con los datos de tu negocio (2.000 mensajes por mes)',
        'Recordatorio de turnos y pedido de reseña después de la visita',
        'Posteos y reels todos los meses en Instagram y Facebook, con un calendario que aprobás antes',
        'Respuesta a todas las reseñas de Google',
        'Una página o nota nueva por mes en la web',
        'Una sola empresa de tu rubro en tu zona (15 cuadras)',
      ],
    },
    en: {
      nombre: 'Growth', para: 'To be found, to answer whoever writes at any hour and to lose fewer appointments.',
      incluye: [
        'Everything in Presence',
        'An agent that replies 24 hours a day on your website and on WhatsApp, with your business’s information (2,000 messages a month)',
        'Appointment reminders and a review request after each visit',
        'Instagram and Facebook posts and reels every month, on a calendar you approve first',
        'A reply to every Google review',
        'One new page or article a month on your website',
        'Only one company from your industry in your area (15 blocks)',
      ],
    },
  },
  {
    id: 'expansion',
    es: {
      nombre: 'Expansión', para: 'Para sumar anuncios cuando lo demás ya funciona. Conviene a partir del tercer mes.',
      incluye: [
        'Todo lo de Crecimiento',
        'Campañas en Google y Meta, con una página propia para cada una',
        'Más posteos y reels por mes',
        'Dos páginas o notas nuevas por mes en la web',
        'Mensaje a los clientes que hace más de 6 meses que no vuelven, con su permiso',
        'Reunión mensual de 30 minutos',
      ],
    },
    en: {
      nombre: 'Expansion', para: 'To add ads once the rest is working. It makes sense from the third month on.',
      incluye: [
        'Everything in Growth',
        'Google and Meta campaigns, with a dedicated page for each one',
        'More posts and reels every month',
        'Two new pages or articles a month on your website',
        'A message to clients who haven’t been back in over 6 months, with their permission',
        'A 30-minute meeting every month',
      ],
    },
  },
];

// ---------- Preguntas frecuentes de la home ----------
// Solo lo que es así de verdad (admin: «Plan de venta» y manual de marca; cerebro: «Modelos de servicio y propiedad» y el
// aviso legal). En inglés lee alguien de afuera: se habla de trabajar a distancia y el plan va como una opción más.
export const FAQ = {
  es: [
    ['¿Qué incluye el plan mensual?', 'La web, el perfil de Google, las reseñas, un agente que contesta a cualquier hora y las redes, en una cuota por mes y con la web incluida. Todos los meses te mandamos un informe de una página con las consultas, las llamadas y las reseñas que hubo.', ['/plan-mensual/', 'Ver los tres planes y qué trae cada uno']],
    ['¿Puedo contratar solo la web?', 'Sí. Hacemos webs desde cero, rediseños, landing pages, tiendas online y plataformas a medida como proyecto aparte, con una propuesta por escrito. A un estudio de arquitectura o a una constructora, que recibe pocas consultas, le suele servir más eso que el plan.', ['/servicios/', 'Todos los servicios']],
    ['¿Cuánto sale?', 'Depende de lo que necesites. El plan es una cuota por mes y la web sola se cotiza según las páginas y las funciones que lleva. Contanos de qué es tu negocio y qué tenés hoy, y te decimos cuál te conviene y cuánto sale, por escrito. Si no te conviene ninguna, también te lo decimos.', ['/blog/cuanto-cuesta-una-pagina-web-en-argentina/', 'Precios de una web en Argentina, con números']],
    ['¿Qué quiere decir que la web está incluida?', 'Que la pagás con la cuota del plan, no aparte ni por adelantado. Por eso hay una permanencia de 6 meses; cuando la completás, la web es tuya y seguís mes a mes. Si preferís no tener permanencia, pagás la web al empezar.'],
    ['¿Y si no me convence?', 'A los 90 días nos juntamos a comparar los números con los del primer día. Si tenés tres meses pagos y no estás conforme, te podés ir sin pagar lo que falta de la web. En ese caso la web se apaga, o te la quedás pagando lo que falta.'],
    ['¿Me garantizan clientes o salir primero en Google?', 'No, y desconfiá de quien te lo garantice: no depende solo de nosotros. Nos comprometemos con el trabajo y con las fechas, y todos los meses te mostramos cuántas consultas, llamadas y reseñas hubo, al lado de cómo estabas el primer día.'],
    ['¿Veo la web antes de pagar?', 'Sí. Te preparamos una muestra de cómo quedaría y la vemos juntos en una videollamada de 20 minutos, sin costo. Si seguimos, la web se arma en una dirección de prueba que abrís desde el celular, y se publica en tu dominio recién cuando la aprobás.'],
    ['¿Cuánto tarda la web?', 'En el plan mensual, 15 días hábiles desde que nos pasás todo el material: logo, servicios, horarios y accesos. Si no llegamos, el segundo mes no lo pagás. En una web sola, el plazo va escrito en la propuesta.'],
    ['¿El dominio y la web quedan a mi nombre?', 'El dominio, el perfil de Google y las redes están siempre a tu nombre. La web pasa a ser tuya a los 6 meses de plan, o al terminar de pagarla si la contratás sola.'],
    ['¿Trabajan con empresas de otras ciudades o países?', 'Sí. Hacemos webs a distancia para empresas de Argentina, España y otros países, en español e inglés. El plan mensual, por ahora, es solo para Argentina, porque vamos a tu negocio a sacar las fotos y los videos.'],
    ['¿Cuánto tardan en responder?', 'Menos de 24 horas hábiles, de lunes a viernes de 9 a 18 h de Argentina. La web la hacen Santiago y Damián, y durante el trabajo hablás con ellos.'],
  ],
  en: [
    ['What can you do for my business?', 'Websites first: new ones, redesigns, landing pages, online stores and custom platforms. And what makes a website bring in work: your Google Business Profile, local SEO, reviews, ads, social media content and an AI agent that answers at any hour.', ['/en/services/', 'See every service and what it includes']],
    ['Do you work with companies outside Argentina?', 'Yes. We work remotely from Argentina, over WhatsApp, email and video calls, with companies in Argentina, Spain and other countries, in English and Spanish. Our working day overlaps with the United States and, in the morning, with Europe.'],
    ['How much does a website cost?', 'It depends on how many pages it has, which features it needs (bookings, catalog, payments) and whether the copy and photos are ready. Tell us about your project and we’ll send you a written proposal with scope, price and timeline.'],
    ['Do I see the website before it goes live?', 'Yes. We build it at a test address you can open on your phone. You ask for changes there, and it’s only published on your domain once you approve it.'],
    ['Do I own the domain and the website?', 'The domain is always registered in your name. The website is yours once it’s paid for, and we can transfer the code to your account.'],
    ['Can you write the website in English and Spanish?', 'Yes. We write and build bilingual websites, with each language at its own address so Google can show the right one to each person. This site works that way.'],
    ['What happens after it’s published?', 'You can ask for changes one by one, each with its own quote, or agree on monthly support with changes and hosting included. We put it in writing in the proposal.'],
    ['What is the monthly plan?', 'A monthly fee that covers the website, Google, reviews, the AI agent and social media. For now it’s only for businesses in Argentina, because we visit you to take the photos and film.', ['/en/monthly-plan/', 'See the monthly plan']],
    ['Can you guarantee more clients or the first spot on Google?', 'No, and be wary of anyone who does. We commit to the work and to the dates, and we show you the numbers: inquiries, calls, visits and reviews.'],
    ['How long do you take to reply?', 'Less than one business day, Monday to Friday, 9 am to 6 pm Argentina time (UTC−3). Santiago and Damián build the websites, and they’re the ones you talk to.'],
  ],
};

// Los posteos que se ven en la sección de Instagram de la home. `archivo` está en redes/; si cambian, correr imagenes.mjs.
export const POSTEOS = [
  { slug: 'ribbly', archivo: 'ribbly/posteos/01-portada.jpg', es: 'Posteo de Maná: la web de Ribbly en computadora y celular', en: 'Maná post: Ribbly’s website on desktop and mobile' },
  { slug: 'oyrsa', archivo: 'oyrsa/posteos/04-antes-ahora.jpg', es: 'Posteo de Maná: la web de OYRSA, antes y ahora', en: 'Maná post: OYRSA’s website, before and after' },
  { slug: 'florencia-passini', archivo: 'florencia-passini/posteos/03-celular.jpg', es: 'Posteo de Maná: la web de Florencia Passini en el celular', en: 'Maná post: Florencia Passini’s website on mobile' },
  { slug: 'polackio', archivo: 'polackio/posteos/01-portada.jpg', es: 'Posteo de Maná: la web de Polackio en computadora y celular', en: 'Maná post: Polackio’s website on desktop and mobile' },
];
