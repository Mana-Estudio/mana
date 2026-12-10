// Los datos de Maná que se repiten en todo el sitio: dirección, contacto, servicios y preguntas frecuentes.
// Los usan marco.mjs (menú, pie, datos para buscadores) y generar.mjs (servicios, blog, sitemap, llms.txt).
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

// Lo que hacemos. En español cada servicio tiene su página (servicios.mjs); en inglés, el link abre el formulario.
// `hablemos` es el tipo de proyecto con el que arranca el formulario (o, en los de alrededor, el servicio que marca).
// Primero la web, nuestro servicio principal. Después, con `grupo: 'alrededor'`, lo que la rodea: cada uno con su
// equipo especializado, coordinado por nosotros. `etapa` es su paso en el recorrido del cliente (ETAPAS, abajo) y
// `mockup` su ilustración (alrededor.mjs); `corto` es el texto de su tarjeta.
export const SERVICIOS = [
  {
    slug: 'diseno-web', hablemos: 'cero',
    es: { nombre: 'Diseño web a medida', menu: 'Diseño web', resumen: 'Tu web de empresa desde cero: estructura, textos, diseño y código propios, con las consultas directo a tu WhatsApp.' },
    en: { nombre: 'Custom web design', menu: 'Web design', resumen: 'Your company website from scratch: our own structure, copy, design and code, with inquiries going straight to your WhatsApp.' },
  },
  {
    slug: 'rediseno-web', hablemos: 'rediseno',
    es: { nombre: 'Rediseño web', menu: 'Rediseño web', resumen: 'Tomamos la web que ya tenés, te mostramos qué le falta y la dejamos rápida, clara y lista para que te escriban.' },
    en: { nombre: 'Website redesign', menu: 'Redesign', resumen: 'We take the website you already have, show you what it’s missing and make it fast, clear and ready to bring you inquiries.' },
  },
  {
    slug: 'landing-page', hablemos: 'landing',
    es: { nombre: 'Landing page', menu: 'Landing page', resumen: 'Una sola página para vender un servicio o un producto, pensada para el tráfico de Instagram y de Google Ads.' },
    en: { nombre: 'Landing page', menu: 'Landing page', resumen: 'A single page to sell one service or product, built for traffic coming from Instagram and Google Ads.' },
  },
  {
    slug: 'tienda-online', hablemos: 'tienda', etapa: 'compran', mockup: 'tienda',
    es: { nombre: 'Tienda online', menu: 'Tienda online', resumen: 'Catálogo, carrito y cobro con Mercado Pago, sobre Tiendanube, Shopify o a medida. Y si querés, la gestionamos: productos, precios y promociones.',
      corto: 'Una tienda fácil de usar desde el celular, y la mantenemos: productos, precios, promociones y pedidos.',
      ilustracion: 'Ejemplo de una tienda en el celular: productos con precio, el carrito con el total y las formas de pago, y el aviso de un pedido nuevo.' },
    en: { nombre: 'Online store', menu: 'Online store', resumen: 'Catalog, cart and payments, on Tiendanube, Shopify or custom-coded. And if you like, we run it for you: products, prices and offers.',
      corto: 'A store that’s easy to use on a phone, and we keep it running: products, prices, offers and orders.',
      ilustracion: 'Example of a store on a phone: products with prices, the cart with its total and payment options, and a new order notification.' },
  },
  {
    slug: 'plataformas-a-medida', hablemos: 'plataforma',
    es: { nombre: 'Plataforma a medida', menu: 'Plataformas a medida', resumen: 'Portal de clientes, turnos, cotizadores o un panel interno: el sistema que hoy resolvés con planillas y mensajes.' },
    en: { nombre: 'Custom platform', menu: 'Custom platforms', resumen: 'Client portal, bookings, quote builders or an internal dashboard: the system you now run on spreadsheets and messages.' },
  },
  {
    slug: 'perfil-de-google', hablemos: 'google_perfil', grupo: 'alrededor', etapa: 'encuentran', mockup: 'google',
    es: { nombre: 'Perfil de negocio en Google', menu: 'Perfil de Google', resumen: 'Ordenamos tu ficha de Google para que aparezcas cuando te buscan cerca: datos correctos, buenas fotos, reseñas respondidas y un link directo a tu web.', corto: 'Que aparezcas cuando te buscan cerca, con datos correctos, buenas fotos y reseñas respondidas.',
      ilustracion: 'Ejemplo de una ficha de negocio en el mapa: tu negocio marcado, con reseñas, horario y los botones para llamar, ver cómo llegar o entrar a la web.' },
    en: { nombre: 'Google Business Profile', menu: 'Google Business Profile', resumen: 'We get your Google listing in order so you show up when people nearby search for you: accurate details, good photos, answered reviews and a direct link to your website.', corto: 'Show up when people nearby search for you, with the right details, good photos and answered reviews.',
      ilustracion: 'Example of a business listing on the map: your business pinned, with reviews, opening hours and buttons to call, get directions or visit the website.' },
  },
  {
    slug: 'redes-sociales', hablemos: 'redes', grupo: 'alrededor', etapa: 'conocen', mockup: 'redes',
    es: { nombre: 'Gestión de redes sociales', menu: 'Redes sociales', resumen: 'Tus redes al día sin que tengas que pensar en ellas: planificamos el mes, publicamos, respondemos comentarios y mensajes, y te contamos qué funcionó.', corto: 'Planificamos el mes, publicamos, respondemos y te contamos qué funcionó.',
      ilustracion: 'Ejemplo de un plan del mes: un calendario con las publicaciones de cada día, unas ya publicadas y otras programadas, y un mensaje respondido.' },
    en: { nombre: 'Social media management', menu: 'Social media', resumen: 'Your social media kept up to date without you having to think about it: we plan the month, post, reply to comments and messages, and tell you what worked.', corto: 'We plan the month, post, reply and tell you what worked.',
      ilustracion: 'Example of a monthly plan: a calendar with each day’s posts, some already published and others scheduled, and a message that got a reply.' },
  },
  {
    slug: 'contenido-para-redes', hablemos: 'contenido', grupo: 'alrededor', etapa: 'conocen', mockup: 'contenido',
    es: { nombre: 'Contenido para redes', menu: 'Contenido para redes', resumen: 'Posteos, carruseles e historias diseñados con la cara de tu marca y escritos para que se entiendan en dos segundos.', corto: 'Posteos, carruseles e historias con la cara de tu marca, escritos para entenderse rápido.',
      ilustracion: 'Ejemplo de piezas para redes: un carrusel de cinco láminas, un posteo de producto y una cita, con el texto de la publicación abajo.' },
    en: { nombre: 'Social media content', menu: 'Social media content', resumen: 'Posts, carousels and stories designed in your brand’s look and written to be understood in two seconds.', corto: 'Posts, carousels and stories that look like your brand and are written to be understood fast.',
      ilustracion: 'Example of social media pieces: a five-slide carousel, a product post and a quote, with the post’s caption underneath.' },
  },
  {
    slug: 'videos', hablemos: 'videos', grupo: 'alrededor', etapa: 'conocen', mockup: 'videos',
    es: { nombre: 'Videos para redes y webs', menu: 'Videos', resumen: 'Reels, TikToks y animaciones de marca que se miran hasta el final, y videos para que tu web muestre tu trabajo en movimiento.', corto: 'Reels, TikToks y animaciones que se miran hasta el final, y videos para que tu web se mueva.',
      ilustracion: 'Ejemplo de un video vertical con subtítulos y, al lado, la línea de edición con sus cortes, la música y los formatos de cada red.' },
    en: { nombre: 'Videos for social media and websites', menu: 'Videos', resumen: 'Reels, TikToks and brand animations people watch to the end, and videos that show your work in motion on your website.', corto: 'Reels, TikToks and animations people watch to the end, and videos that bring your website to life.',
      ilustracion: 'Example of a vertical video with captions and, next to it, the editing timeline with its cuts, the music and each network’s formats.' },
  },
  {
    slug: 'bots-de-whatsapp', hablemos: 'whatsapp_bot', grupo: 'alrededor', etapa: 'escriben', mockup: 'whatsapp',
    es: { nombre: 'Bots de WhatsApp', menu: 'Bots de WhatsApp', resumen: 'Un agente que responde por vos a cualquier hora: contesta las preguntas de siempre, toma turnos y pedidos, y te pasa la conversación cuando hace falta una persona.', corto: 'Un agente que responde a cualquier hora, toma turnos y pedidos, y te pasa la charla cuando hace falta.',
      ilustracion: 'Ejemplo de una conversación de WhatsApp a la noche: un cliente pide turno, el agente le ofrece horarios, lo reserva y le avisa que le va a mandar un recordatorio.' },
    en: { nombre: 'WhatsApp bots', menu: 'WhatsApp bots', resumen: 'An agent that replies for you at any hour: it answers the usual questions, takes bookings and orders, and hands you the conversation when a person is needed.', corto: 'An agent that replies at any hour, takes bookings and orders, and hands the chat to you when needed.',
      ilustracion: 'Example of a late-night WhatsApp conversation: a client asks for an appointment, the agent offers times, books it and says it will send a reminder.' },
  },
];

// El recorrido del cliente, en orden. La web es "eligen": ahí está el resto de SERVICIOS.
export const ETAPAS = [
  { clave: 'encuentran', nombre: 'Te encuentran', en: 'They find you' },
  { clave: 'conocen', nombre: 'Te conocen', en: 'They get to know you' },
  { clave: 'eligen', nombre: 'Te eligen', en: 'They choose you' },
  { clave: 'escriben', nombre: 'Te escriben', en: 'They message you' },
  { clave: 'compran', nombre: 'Te compran', en: 'They buy' },
];

// Preguntas frecuentes de la home. Solo lo que es así de verdad (cerebro: «Modelos de servicio y propiedad», «Flujo por
// cliente» y el aviso legal).
export const FAQ = [
  {
    es: ['¿Cuánto sale una página web?', 'Depende de cuántas páginas tiene, qué funciones lleva (turnos, catálogo, pagos) y si los textos y las fotos ya están. Contanos tu proyecto y te mandamos una propuesta por escrito con el alcance, el precio y el plazo.'],
    en: ['How much does a website cost?', 'It depends on how many pages it has, which features it needs (bookings, catalog, payments) and whether the copy and photos are ready. Tell us about your project and we’ll send you a written proposal with scope, price and timeline.'],
    mas: ['/blog/cuanto-cuesta-una-pagina-web-en-argentina/', 'Precios de una web en Argentina, con números'],
  },
  {
    es: ['¿Cuánto tardan en responder?', 'Menos de 24 horas hábiles, de lunes a viernes de 9 a 18 h de Argentina. Te contesta Santiago o Damián, que son quienes después hacen tu web.'],
    en: ['How long do you take to reply?', 'Less than one business day, Monday to Friday, 9 am to 6 pm Argentina time. Santiago or Damián will reply, and they’re the ones who will build your website.'],
  },
  {
    es: ['¿Veo la web antes de que se publique?', 'Sí. La armamos en una dirección de prueba que podés abrir desde tu celular. Ahí pedís los cambios, y recién se publica en tu dominio cuando la aprobás.'],
    en: ['Do I see the website before it goes live?', 'Yes. We build it at a test address you can open on your phone. You ask for changes there, and it’s only published on your domain once you approve it.'],
  },
  {
    es: ['¿El dominio y la web quedan a mi nombre?', 'El dominio se registra siempre a tu nombre. Si elegís pago único, te transferimos también el código y la web queda en tu cuenta. Si elegís abono mensual, la alojamos y la mantenemos nosotros.'],
    en: ['Do I own the domain and the website?', 'The domain is always registered in your name. If you choose a one-time payment, we also transfer the code and the website stays in your account. If you choose a monthly plan, we host and maintain it.'],
  },
  {
    es: ['¿Qué pasa después de publicarla?', 'Hay dos formas. Con abono mensual, los cambios y el soporte están incluidos. Sin abono, cada cambio se pide y se cotiza aparte. Lo dejamos por escrito en la propuesta.'],
    en: ['What happens after it’s published?', 'There are two options. With a monthly plan, changes and support are included. Without one, each change is requested and quoted separately. We put it in writing in the proposal.'],
  },
  {
    es: ['¿Trabajan con empresas de otras ciudades o países?', 'Sí. Trabajamos a distancia desde Argentina, por WhatsApp, email y videollamada, con empresas de Argentina, España y otros países.'],
    en: ['Do you work with companies in other cities or countries?', 'Yes. We work remotely from Argentina, over WhatsApp, email and video calls, with companies in Argentina, Spain and other countries.'],
  },
];

// Los posteos que se ven en la sección de Instagram de la home. `archivo` está en redes/; si cambian, correr imagenes.mjs.
export const POSTEOS = [
  { slug: 'ribbly', archivo: 'ribbly/posteos/01-portada.jpg', es: 'Posteo de Maná: la web de Ribbly en computadora y celular', en: 'Maná post: Ribbly’s website on desktop and mobile' },
  { slug: 'oyrsa', archivo: 'oyrsa/posteos/04-antes-ahora.jpg', es: 'Posteo de Maná: la web de OYRSA, antes y ahora', en: 'Maná post: OYRSA’s website, before and after' },
  { slug: 'florencia-passini', archivo: 'florencia-passini/posteos/03-celular.jpg', es: 'Posteo de Maná: la web de Florencia Passini en el celular', en: 'Maná post: Florencia Passini’s website on mobile' },
  { slug: 'polackio', archivo: 'polackio/posteos/01-portada.jpg', es: 'Posteo de Maná: la web de Polackio en computadora y celular', en: 'Maná post: Polackio’s website on desktop and mobile' },
];
