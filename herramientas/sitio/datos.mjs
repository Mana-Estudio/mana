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
// `hablemos` es el tipo de proyecto con el que arranca el formulario.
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
    slug: 'tienda-online', hablemos: 'tienda',
    es: { nombre: 'Tienda online', menu: 'Tienda online', resumen: 'Catálogo, carrito y cobro con Mercado Pago. Sobre Tiendanube o Shopify, o programada a medida si tu producto lo pide.' },
    en: { nombre: 'Online store', menu: 'Online store', resumen: 'Catalog, cart and payments. On Tiendanube or Shopify, or custom-coded if your product needs it.' },
  },
  {
    slug: 'plataformas-a-medida', hablemos: 'plataforma',
    es: { nombre: 'Plataforma a medida', menu: 'Plataformas a medida', resumen: 'Portal de clientes, turnos, cotizadores o un panel interno: el sistema que hoy resolvés con planillas y mensajes.' },
    en: { nombre: 'Custom platform', menu: 'Custom platforms', resumen: 'Client portal, bookings, quote builders or an internal dashboard: the system you now run on spreadsheets and messages.' },
  },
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
