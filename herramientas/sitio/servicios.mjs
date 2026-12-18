// Lo que dice cada página de /servicios/<slug>/. Una búsqueda principal por página: no repetirla en otra.
// La versión en inglés (/en/services/<slugEn>/) está en servicios.en.mjs, con las mismas claves y el mismo formato.
// Reglas (cerebro, «Pautas de contenido», y manual de marca): nada de frases vacías, solo datos que son así, sin precios ni
// cantidades de posteos, sin prometer resultados, y cada página termina en un pedido. Título de hasta 60 caracteres y
// descripción de 110 a 155: generar.mjs avisa si se pasan. Los textos de `p`, `lista`, `pasos` y `faq` aceptan HTML.
// `proyectos`: slugs de proyectos/proyectos.json que se muestran como ejemplo (opcional).
// `checks` (señales, con tilde), `recorrido: true` (la franja del recorrido debajo del bloque), `relacionados` (los «Otros
// servicios» de esa página), `cierre` (el título del recuadro final) y `datos` (lo que va debajo del título).
// En qué plan viene incluido cada uno no se escribe acá: sale de datos.mjs (SERVICIOS.plan).

import { AGENTE_DONDE } from './datos.mjs';

const DATOS_WEB = ['Respuesta en menos de 24 h hábiles', 'Propuesta por escrito', 'Dominio a tu nombre', 'Hablás con quien la hace'];
const DATOS_ALREDEDOR = ['Respuesta en menos de 24 h hábiles', 'Propuesta por escrito', 'Coordinado por Santiago y Damián'];

export const PAGINAS = {
  'diseno-web': {
    titulo: 'Diseño de páginas web para empresas | Maná',
    descripcion: 'Diseño de páginas web a medida para empresas y profesionales: estructura, textos, diseño y código propios, con las consultas directo a tu WhatsApp.',
    h1: 'Diseño de páginas web a medida para empresas',
    bajada: 'Hacemos tu página web desde cero: estructura, textos, diseño y programación. Queda pensada para el celular, para aparecer en Google y para que te escriban por WhatsApp.',
    wa: 'Hola Maná, quiero cotizar una web desde cero.',
    datos: DATOS_WEB,
    bloques: [
      { h: '¿Para quién es?', p: ['Para empresas y profesionales que todavía no tienen web, o que solo tienen Instagram y quieren que los encuentren en Google. También para quien tiene una página armada con una plantilla y necesita una propia.', 'Trabajamos sobre todo con arquitectura, construcción, salud, inmobiliarias, energía solar, gastronomía y servicios. Para cada rubro tenemos una guía de qué necesita la web: podés ver los <a href="/rubros/">rubros que trabajamos</a>.'] },
      { h: '¿Qué incluye?', lista: [
        ['Estructura y textos', 'Definimos con vos qué páginas hacen falta y escribimos los textos con tus datos: qué hacés, dónde, para quién y cómo te contratan.'],
        ['Diseño propio', 'Con tu logo, tus colores y tus fotos, y una estructura pensada para lo que busca la gente en tu rubro.'],
        ['Primero el celular', 'Se diseña para la pantalla del teléfono y después se lleva a la computadora.'],
        ['Consultas a tu WhatsApp', 'Botones y formularios que te mandan el pedido con los datos que necesitás para cotizar.'],
        ['Base para Google', 'Títulos, descripciones, velocidad, mapa del sitio y datos estructurados para buscadores e inteligencias artificiales.'],
        ['Dominio y certificado', 'Te ayudamos a registrar el dominio a tu nombre y dejamos el sitio publicado con HTTPS.'],
      ] },
      { h: '¿La web sola o dentro del plan?', p: ['Hay dos formas de contratarla. Como proyecto aparte, con un precio cerrado: suele convenirle a un estudio de arquitectura, una constructora o una fábrica, que reciben pocas consultas y grandes. O dentro del <a href="/plan-mensual/">plan mensual</a>, incluida en la cuota: conviene si recibís consultas todos los días y además necesitás Google, reseñas, redes y alguien que conteste.', 'Contanos de qué es tu negocio y te decimos cuál te sirve.'] },
      { h: '¿Cuánto cuesta una web a medida?', p: ['El precio depende de cuántas páginas tiene, qué funciones lleva (turnos, cotizador, catálogo, idiomas) y si los textos y las fotos ya existen. Con eso te mandamos una propuesta por escrito, con el alcance, el precio y el plazo.', 'Si querés una referencia antes de escribirnos, en el blog juntamos los <a href="/blog/cuanto-cuesta-una-pagina-web-en-argentina/">precios de una página web en Argentina</a> y qué tiene que incluir cada presupuesto.'] },
    ],
    proyectosT: 'Webs hechas desde cero',
    proyectos: ['florencia-passini', 'polackio', 'bramanti-arquitectos'],
    relacionados: ['rediseno-web', 'landing-page', 'seo-local'],
    faq: [
      ['¿Trabajan con WordPress?', 'No compramos temas ni dependemos de WordPress: programamos cada web. Según el proyecto trabajamos con Astro o Next.js, que generan páginas livianas. Si ya tenés un WordPress y querés seguir con él, contanos y vemos si conviene.'],
      ['¿Qué necesito tener para empezar?', 'Alcanza con contarnos a qué se dedica tu empresa. Si ya tenés logo, fotos, textos o dominio, los usamos. Si no, te decimos qué hace falta y qué podemos resolver nosotros.'],
      ['¿Puedo cambiar cosas yo mismo?', 'Sí, si lo pedís al principio. Marcá «Poder editarla yo» en el formulario y dejamos preparadas las partes que vas a cambiar seguido, como obras, productos o novedades.'],
      ['¿De quién es la web?', 'Tuya, al terminar de pagarla si la contratás sola, o a los 6 meses si va con el plan mensual. El dominio está a tu nombre desde el primer día.'],
      ['¿La web va a salir primera en Google?', 'Nadie puede asegurarlo. Lo que hacemos es dejarla bien armada: una búsqueda por página, carga rápida y textos que responden lo que pregunta la gente. Después suman las reseñas, los enlaces y el contenido nuevo.'],
    ],
    cierre: '¿Empezamos tu web?',
  },

  'rediseno-web': {
    titulo: 'Rediseño web: mejorar la página que ya tenés | Maná',
    descripcion: 'Revisamos tu página web, te mostramos qué le falta y la rehacemos más rápida y clara, sin perder lo que ya aparece en Google ni tu dominio.',
    h1: 'Rediseño web: mejorá la página que ya tenés',
    bajada: 'Revisamos tu web actual, te decimos qué está frenando las consultas y la rehacemos. Conservamos lo que funciona: tu dominio, tus textos buenos y las páginas que ya aparecen en Google.',
    wa: 'Hola Maná, quiero mejorar mi web. Es: ',
    datos: DATOS_WEB,
    bloques: [
      { h: '¿Cuándo conviene rediseñar?', p: ['Cuando la web existe pero no trae trabajo. Estas son las señales que más encontramos al revisar sitios de empresas:'], lista: [
        ['No se entiende qué hacés', 'La primera pantalla tiene un eslogan o una foto, pero no dice el servicio ni la zona.'],
        ['En el celular se usa mal', 'Textos cortados, botones chicos o un menú que no abre.'],
        ['Tarda en abrir', 'Fotos pesadas, complementos viejos o una plantilla con funciones que nadie usa.'],
        ['No muestra pruebas', 'Tenés buenas reseñas en Google y la web no las menciona.'],
        ['Contactarte es difícil', 'El formulario no llega, el teléfono no se puede tocar o no hay WhatsApp.'],
      ] },
      { h: '¿Cómo lo hacemos?', pasos: [
        ['Revisión', 'Miramos tu sitio en computadora y en el celular: textos, velocidad, Google y formas de contacto.'],
        ['Qué cambiar', 'Te mostramos qué le falta y qué conviene conservar. Si alcanza con arreglos puntuales, te lo decimos.'],
        ['La web nueva, en prueba', 'La armamos en otra dirección. Tu web actual sigue funcionando mientras tanto.'],
        ['Cambio con cuidado', 'Cuando la aprobás, la publicamos en tu dominio y redirigimos las direcciones viejas para no perder visitas.'],
      ] },
      { h: 'Mirá cómo estaban y cómo quedaron', p: ['En <a href="/proyectos/">proyectos</a> hay más de 50 webs con su ficha: cómo estaba la anterior, qué le faltaba y qué resolvimos. Muchas son de rubros parecidos al tuyo.'] },
      { h: '¿Cuánto cuesta un rediseño?', p: ['Depende de cuántas páginas hay que pasar y de cuánto se puede aprovechar. Un sitio de cinco páginas con buenos textos es muy distinto de uno con cien notas de blog.', 'Mandanos la dirección de tu web por WhatsApp o por el formulario y te respondemos con una propuesta por escrito. Si además necesitás Google, redes y alguien que conteste, mirá el <a href="/plan-mensual/">plan mensual</a>: la web nueva va incluida en la cuota.'] },
    ],
    proyectosT: 'Rediseños con su antes y después',
    proyectos: ['nan-arquitectos', 'oyrsa', 'industrias-marquino'],
    relacionados: ['diseno-web', 'seo-local', 'perfil-de-google'],
    faq: [
      ['¿Pierdo lo que ya tengo en Google?', 'El cuidado principal de un rediseño es ese. Las páginas que hoy te traen visitas se conservan, o se redirigen a su versión nueva con una redirección permanente (301).'],
      ['¿Mi web queda fuera de línea?', 'No. La nueva se arma en una dirección de prueba y se cambia recién cuando está aprobada.'],
      ['¿Tengo que cambiar de dominio?', 'No. La web nueva va en tu mismo dominio, y tus correos siguen funcionando igual.'],
      ['Mi web está en Wix o WordPress, ¿sirve?', 'Sí. Pasamos los textos y las fotos que valgan la pena a la web nueva. Si querés quedarte en esa plataforma, contanos y te decimos si se puede mejorar ahí mismo.'],
    ],
    cierre: '¿Revisamos tu web?',
  },

  'landing-page': {
    titulo: 'Landing page para vender por Instagram y Google | Maná',
    descripcion: 'Diseño de landing pages para un servicio, un producto o una campaña: una página rápida, con un solo objetivo y el pedido directo a tu WhatsApp.',
    h1: 'Landing page para vender un servicio o un producto',
    bajada: 'Una sola página con un solo objetivo: que quien llega desde Instagram, un anuncio o un mensaje te escriba, reserve o compre.',
    wa: 'Hola Maná, quiero cotizar una landing page.',
    datos: DATOS_WEB,
    bloques: [
      { h: '¿Qué es una landing page?', p: ['Es una página pensada para una acción concreta. A diferencia de una web de empresa, no tiene secciones para pasear: presenta la oferta, responde las dudas y lleva a un botón.', 'Sirve para lanzar un producto, llenar un curso o un evento, probar un servicio nuevo o recibir los clics de una campaña paga.'] },
      { h: '¿Qué incluye?', lista: [
        ['El mensaje', 'Escribimos el título, los beneficios y las respuestas a lo que tu cliente pregunta antes de pagar.'],
        ['Diseño para el celular', 'Quien llega desde Instagram la abre en el teléfono: se diseña para esa pantalla.'],
        ['Un botón claro', 'A WhatsApp con el mensaje ya escrito, a un formulario, a una reserva o a un pago con Mercado Pago.'],
        ['Pruebas a la vista', 'Tus reseñas, trabajos y datos reales, cerca del botón.'],
        ['Carga rápida', 'Sin complementos pesados: cada segundo de espera es gente que se va.'],
        ['Preparada para medir', 'Si hacés anuncios, la dejamos lista para el píxel de Meta o Google Ads, con su aviso de cookies.'],
      ] },
      { h: '¿Landing o web completa?', p: ['Si vendés una sola cosa o necesitás salir con una campaña, alcanza con una landing. Si ofrecés varios servicios y querés que te encuentren en Google por cada uno, te conviene una <a href="/servicios/diseno-web/">web de empresa</a> con una página por servicio.', 'También se puede empezar con la landing y después sumarle páginas, sin tirar lo hecho.'] },
      { h: '¿Cuánto cuesta?', p: ['Es el proyecto más corto de los que hacemos. El precio depende de si hay que escribir los textos, de si lleva pagos y de cuántas versiones necesitás. Contanos qué querés vender y te mandamos la propuesta por escrito.'] },
    ],
    proyectosT: 'Páginas que llevan a una acción',
    proyectos: ['ribbly', 'fanz', 'florencia-passini'],
    relacionados: ['anuncios-en-google-y-meta', 'diseno-web', 'tienda-online'],
    faq: [
      ['¿Necesito un dominio propio?', 'Es lo recomendable: da confianza y queda a tu nombre. Si ya tenés uno, la landing puede ir en una dirección como tudominio.com.ar/promo.'],
      ['¿Ustedes manejan los anuncios?', 'Podemos hacerlo: armamos <a href="/servicios/anuncios-en-google-y-meta/">campañas en Google y Meta</a> con una página propia para cada una. Si ya tenés quien las lleve, dejamos la landing lista para medir y coordinamos con esa persona.'],
      ['¿Puedo cobrar desde la landing?', 'Sí, con un link o un botón de pago de Mercado Pago. Si tenés varios productos, conviene mirar la opción de <a href="/servicios/tienda-online/">tienda online</a>.'],
    ],
    cierre: '¿Qué querés vender?',
  },

  'tienda-online': {
    titulo: 'Tienda online con Mercado Pago en Argentina | Maná',
    descripcion: 'Creamos tu tienda online con catálogo, carrito y Mercado Pago, sobre Tiendanube o Shopify, o programada a medida. Te decimos cuál te conviene.',
    h1: 'Tienda online con catálogo, carrito y Mercado Pago',
    bajada: 'Armamos tu tienda para que vendas sin contestar cada mensaje: productos con fotos y variantes, carrito, cobro con Mercado Pago y envíos.',
    wa: 'Hola Maná, quiero cotizar una tienda online.',
    datos: DATOS_WEB,
    bloques: [
      { h: '¿Tiendanube, Shopify o a medida?', p: ['Es la primera decisión y la que más pesa en el precio. No vendemos una sola opción: te recomendamos según lo que vendés.'], tabla: {
        cab: ['', 'Tiendanube o Shopify', 'A medida'],
        filas: [
          ['Conviene si', 'Vendés productos con stock, talles o colores', 'Tu producto se arma, se personaliza o se entrega de una forma propia'],
          ['Costo mensual', 'El plan de la plataforma, a tu cargo', 'El hosting y, si querés, el abono de mantenimiento'],
          ['Quién carga productos', 'Vos, desde el panel de la plataforma', 'Vos, desde un panel hecho para tu negocio'],
          ['Límites', 'Los de la plataforma', 'Los que definamos en el proyecto'],
        ],
      } },
      { h: '¿Qué incluye?', lista: [
        ['Catálogo ordenado', 'Categorías, variantes, fotos y filtros para encontrar rápido.'],
        ['Cobro', 'Mercado Pago, con tarjeta, dinero en cuenta y las cuotas que habilites.'],
        ['Envíos y retiro', 'Las opciones que uses hoy, con su costo antes de pagar.'],
        ['Avisos de cada venta', 'El pedido te llega por email, y tu cliente recibe la confirmación.'],
        ['Fichas para Google', 'Título, descripción y datos de producto en cada ficha, para que aparezca en las búsquedas.'],
        ['Cómo usarla', 'Te mostramos cómo cargar productos, cambiar precios y ver las ventas.'],
      ] },
      { h: 'Un ejemplo a medida: Ribbly', p: ['<a href="/proyectos/ribbly/">Ribbly</a> es un producto nuestro, en funcionamiento. Quien compra arma un regalo digital en un editor, paga con Mercado Pago y lo manda por link. Tiene portal del cliente y panel de administración. Es el tipo de tienda que no entra en una plataforma estándar.'] },
      { h: '¿Y después? La gestionamos', p: ['Una tienda vende si está al día. Si no tenés tiempo de mantenerla, nos ocupamos todos los meses.'], lista: [
        ['Productos y precios', 'Cargamos lo nuevo, sacamos lo que no hay y actualizamos los precios.'],
        ['Promociones', 'Armamos las de cada fecha, con sus piezas para redes.'],
        ['Pedidos en orden', 'Un aviso por cada venta y un panel simple para seguirlas.'],
        ['Mejoras', 'Miramos dónde se cae la compra y lo ajustamos.'],
      ], recorrido: true },
      { h: '¿Cuánto cuesta una tienda online?', p: ['Depende de la opción que elijas, de cuántos productos hay que cargar y de las integraciones (envíos, facturación, stock). Sumá también las comisiones de Mercado Pago y el plan de la plataforma, si usás una.', 'Contanos qué vendés y te mandamos la propuesta con todo eso separado. Antes podés leer <a href="/blog/cuanto-cuesta-una-pagina-web-en-argentina/">cuánto cuesta una página web en Argentina</a>.'] },
    ],
    proyectosT: 'Para ver y recorrer',
    proyectos: ['ribbly', 'polackio'],
    relacionados: ['contenido-para-redes', 'anuncios-en-google-y-meta', 'plataformas-a-medida'],
    faq: [
      ['¿La cuenta de Mercado Pago es mía?', 'Sí. La plata entra directo a tu cuenta. Nosotros solo conectamos la tienda.'],
      ['¿Cuántos productos puedo cargar?', 'Los que necesites. Lo que cambia es el trabajo inicial: en la propuesta dejamos por escrito cuántos cargamos nosotros.'],
      ['Ya vendo por Instagram, ¿me sirve?', 'Sí. La tienda te saca los mensajes repetidos de precio, talle y stock. Desde Instagram mandás el link del producto y la compra se hace sola.'],
    ],
    cierre: '¿Qué vas a vender?',
  },

  'plataformas-a-medida': {
    titulo: 'Desarrollo web a medida: turnos y sistemas | Maná',
    descripcion: 'Desarrollo web a medida: portal de clientes, turnos, cotizadores y paneles internos para reemplazar planillas y mensajes por un sistema propio.',
    h1: 'Desarrollo web a medida: portales, turnos y sistemas',
    bajada: 'Hacemos el sistema que tu empresa hoy resuelve con planillas, mensajes y papeles: turnos, pedidos, cotizaciones, portal de clientes o un panel interno.',
    wa: 'Hola Maná, quiero cotizar una plataforma a medida.',
    datos: DATOS_WEB,
    bloques: [
      { h: '¿Qué se puede hacer?', lista: [
        ['Portal de clientes', 'Cada cliente entra con su cuenta y ve sus pedidos, documentos o avances.'],
        ['Turnos y reservas', 'Agenda con tus horarios, confirmación y recordatorios.'],
        ['Cotizador', 'Tu cliente responde unas preguntas y vos recibís el pedido listo. El de <a href="/proyectos/polackio/">Polackio</a> hasta da el precio en vivo.'],
        ['Panel interno', 'Pedidos, stock, caja o producción en una sola pantalla, con permisos por persona.'],
        ['Conexiones', 'Con Mercado Pago, tu facturación u otros sistemas que ya uses.'],
      ] },
      { h: 'Ejemplos nuestros', p: ['<strong><a href="/proyectos/fitcore/">FitCore</a></strong>, un sistema para gimnasios con socios, cuotas, asistencias y portal del cliente. <strong><a href="/proyectos/mesa-autonoma/">Mesa-Autónoma</a></strong>, un punto de venta con pantalla de cocina para restaurantes, que sigue andando sin internet. <strong><a href="/proyectos/ribbly/">Ribbly</a></strong>, que tiene editor, pagos, portal del cliente y panel de administración.'] },
      { h: '¿Cómo empezamos?', pasos: [
        ['Entender cómo trabajan hoy', 'Nos mostrás la planilla, los mensajes o el papel. Ahí está el sistema que hace falta.'],
        ['Primera versión corta', 'Definimos lo mínimo que ya te ahorra tiempo, con su precio y su plazo por escrito.'],
        ['Probarlo con casos reales', 'Lo usás en una dirección de prueba antes de pasarlo a producción.'],
        ['Sumar por etapas', 'Cada función nueva se cotiza aparte, cuando la primera ya está en uso.'],
      ] },
      { h: '¿Cuánto cuesta?', p: ['Es el tipo de proyecto con más diferencia entre uno y otro: no es lo mismo una agenda de turnos que un sistema con roles, pagos y reportes. Por eso cotizamos por etapas.', 'Contanos qué tarea te lleva más tiempo y te decimos por dónde conviene empezar.'] },
    ],
    proyectosT: 'Plataformas y sistemas',
    proyectos: ['fitcore', 'mesa-autonoma', 'ribbly'],
    relacionados: ['bots-de-whatsapp', 'tienda-online', 'diseno-web'],
    faq: [
      ['¿Es una app para instalar?', 'No hace falta instalar nada: funciona en el navegador, en la computadora y en el celular.'],
      ['¿De quién es el sistema?', 'Queda por escrito en la propuesta. Con pago único te transferimos el código. Con abono lo alojamos y lo mantenemos nosotros.'],
      ['¿Y si ya existe un programa que lo hace?', 'Te lo decimos. Si una herramienta de mercado resuelve lo tuyo por menos, conviene usarla y conectarla a tu web.'],
    ],
    cierre: '¿Qué tarea te lleva más tiempo?',
  },

  // ---------- Alrededor de la web (datos.mjs: grupo 'alrededor') ----------
  'perfil-de-google': {
    titulo: 'Perfil de negocio en Google: lo ordenamos | Maná',
    descripcion: 'Ordenamos tu perfil de negocio en Google y lo mantenemos al día: datos, categorías, fotos y dos novedades por mes, para cuando te buscan en tu zona.',
    h1: 'Tu perfil de negocio en Google, ordenado y al día',
    bajada: 'Para muchos es lo primero que ven de vos, antes que la web. Corregimos los datos, sumamos buenas fotos y lo mantenemos con novedades todos los meses.',
    wa: 'Hola Maná, quiero ordenar mi perfil de Google.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios con local, consultorio u oficina, o que trabajan en una zona: los que la gente elige mirando el mapa.'], checks: [
        'Te buscan por tu nombre y aparecen horarios viejos o un teléfono que ya no usás.',
        'La última foto es de hace años, o la subió un cliente.',
        'Tu competencia sale en el mapa y vos no.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Ficha completa', 'Categorías, horarios, servicios, zona y los mismos datos que en tu web y tus redes.'],
        ['Fotos que muestran', 'El local, el equipo y el trabajo terminado, ordenados y al día.'],
        ['Dos novedades por mes', 'Publicaciones con lo nuevo del negocio, que aparecen en tu ficha cuando te buscan.'],
        ['Conectada a tu web', 'El link lleva a la página justa de tu sitio, y no solo a la portada.'],
        ['Los números', 'Cada mes ves cuántas llamadas, visitas a la web y pedidos de «cómo llegar» hubo.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Revisión', 'Miramos tu ficha y la comparamos con las de los negocios que aparecen al lado.'],
        ['Corrección', 'Completamos y corregimos los datos, y verificamos la ficha si hace falta.'],
        ['Fotos y servicios', 'Sumamos lo que falta para que se entienda qué hacés antes de entrar.'],
        ['Todos los meses', 'Novedades, cambios de horario y un informe con los números.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['La ficha lleva gente a tu web, y tu web le confirma a Google dónde estás y qué hacés. Con las <a href="/servicios/resenas-de-google/">reseñas</a> y las páginas de <a href="/servicios/seo-local/">SEO local</a> se completa lo que alguien ve cuando te busca en la zona.'], recorrido: true },
    ],
    faq: [
      ['¿Me garantizan salir primero?', 'No, y desconfiá de quien lo prometa: el orden lo decide Google. Trabajamos sobre lo que depende de vos: datos completos, fotos, reseñas y una web que diga qué hacés y dónde.'],
      ['¿Y si todavía no tengo ficha?', 'La creamos y te acompañamos en la verificación que pide Google para publicarla.'],
      ['¿Tengo que darles mi contraseña?', 'No. Nos agregás como administradores desde tu cuenta, y nos podés sacar cuando quieras. La ficha sigue siendo tuya.'],
      ['¿Sirve si no tengo local a la calle?', 'Sí. Si atendés en una zona, la ficha puede mostrar el área donde trabajás sin publicar tu dirección.'],
    ],
    relacionados: ['resenas-de-google', 'seo-local', 'bots-de-whatsapp'],
    cierre: '¿Ordenamos tu ficha de Google?',
  },

  'seo-local': {
    titulo: 'SEO local: aparecer en Google en tu zona | Maná',
    descripcion: 'SEO local para negocios: una página por servicio y por zona, perfil de Google y reseñas, para aparecer cuando buscan lo que hacés cerca tuyo.',
    h1: 'SEO local para aparecer en Google en tu zona',
    bajada: 'Hoy te encuentran los que ya saben tu nombre. Trabajamos para que también aparezcas cuando alguien busca lo que hacés, en el barrio o la ciudad donde trabajás.',
    wa: 'Hola Maná, quiero aparecer en Google en mi zona.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que atienden en una zona y dependen de que los encuentren: consultorios, talleres, estudios, obras, oficios y comercios.'], checks: [
        'Si buscás tu nombre, aparecés. Si buscás tu servicio y tu barrio, no.',
        'Tu web tiene una sola página de «servicios» con todo junto.',
        'Trabajás en varias zonas y la web no nombra ninguna.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Las búsquedas que importan', 'Miramos cómo busca la gente lo que hacés y elegimos por cuáles conviene empezar.'],
        ['Una página por servicio', 'Cada una responde qué es, cómo se hace, dónde y cómo pedirlo. Google muestra páginas, no webs enteras.'],
        ['Páginas por zona', 'Solo donde trabajás de verdad y con datos propios de cada lugar, no el mismo texto con otro barrio.'],
        ['Base técnica', 'Velocidad, títulos, enlaces entre páginas, mapa del sitio y datos estructurados.'],
        ['Perfil y reseñas', 'Los mismos datos en la web y en la <a href="/servicios/perfil-de-google/">ficha de Google</a>, y un pedido de <a href="/servicios/resenas-de-google/">reseñas</a> constante.'],
        ['Contenido nuevo', 'Páginas o notas que contestan lo que te preguntan antes de contratarte. En el <a href="/plan-mensual/">plan Crecimiento</a> sale una por mes.'],
      ] },
      { h: '¿Cuánto tarda?', p: ['Meses, no semanas. Una página nueva tiene que ser encontrada, leída y comparada con las que ya están. El perfil de Google y las reseñas suelen moverse antes, por eso empezamos por ahí.', 'Tampoco prometemos un puesto: el orden lo decide Google y cambia según quién busca y desde dónde. Cada mes te mostramos qué búsquedas trajeron gente y a qué página.'] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Dónde estás hoy', 'Anotamos en qué búsquedas aparecés, con qué página y cuántas visitas te traen.'],
        ['El mapa de páginas', 'Definimos qué página responde cada búsqueda, sin dos que compitan entre sí.'],
        ['Escribir y publicar', 'Con tus datos y tus fotos. Lo revisás antes de que salga.'],
        ['Medir y seguir', 'Vemos qué funcionó y elegimos la página del mes siguiente.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['El SEO local se hace adentro de tu web. Si la que tenés no permite sumar páginas o tarda en abrir, primero conviene un <a href="/servicios/rediseno-web/">rediseño</a>.'], recorrido: true },
    ],
    faq: [
      ['¿En qué se diferencia del SEO común?', 'En que compite por búsquedas con una zona, escrita o no: quien busca «electricista» desde el celular ve primero los que están cerca. Por eso pesan el perfil de Google, las reseñas y las páginas con la zona.'],
      ['¿Sirve para aparecer en ChatGPT y otras IAs?', 'Ayuda. Esas herramientas leen webs para responder, y les sirve lo mismo que a Google: páginas claras, datos concretos y preguntas bien contestadas. Tampoco ahí se puede garantizar una mención.'],
      ['¿Tengo que cambiar mi web?', 'No siempre. Si se puede editar y carga bien, trabajamos sobre la que tenés. Si no, te lo decimos antes de empezar.'],
      ['¿Cuántas páginas hacen falta?', 'Las que tengan algo distinto para decir. Cinco páginas buenas sirven más que cincuenta copiadas con el barrio cambiado, que Google además puede ignorar.'],
    ],
    relacionados: ['perfil-de-google', 'resenas-de-google', 'diseno-web'],
    cierre: '¿Vemos en qué búsquedas aparecés hoy?',
  },

  'anuncios-en-google-y-meta': {
    titulo: 'Campañas de Google Ads y Meta para pymes | Maná',
    descripcion: 'Armamos tus campañas en Google, Instagram y Facebook con una página propia para cada una. La inversión la pagás directo a la plataforma.',
    h1: 'Campañas de Google Ads y Meta, con su propia página',
    bajada: 'Un anuncio que lleva a la portada de una web pierde gente. Armamos la campaña y la página a la que llega, y cada mes te mostramos cuántas consultas trajo.',
    wa: 'Hola Maná, quiero hacer anuncios en Google o Instagram.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que ya tienen la base armada y quieren más consultas de un servicio puntual.'], checks: [
        'Tocaste «Promocionar» en Instagram y no sabés si sirvió.',
        'Pagás anuncios que llevan a la portada de tu web.',
        'Necesitás llenar una agenda, una temporada o un servicio nuevo.',
      ] },
      { h: '¿Conviene empezar por acá?', p: ['Casi nunca. Si la web no explica bien lo que hacés o nadie contesta los mensajes, los anuncios traen gente que se va. Primero ordenamos la web, Google y las respuestas; los anuncios se suman cuando eso funciona. En el <a href="/plan-mensual/">plan mensual</a> entran con Expansión, a partir del tercer mes.', 'Si ya tenés todo eso en marcha, se puede empezar directo.'] },
      { h: '¿Qué incluye?', lista: [
        ['La campaña', 'En Google, para quien ya está buscando, o en Instagram y Facebook, para quien todavía no te conoce.'],
        ['Una página por campaña', 'Una <a href="/servicios/landing-page/">landing</a> que sigue el mismo mensaje del anuncio y termina en tu WhatsApp o en un formulario.'],
        ['Textos y piezas', 'Los anuncios escritos y diseñados con tu marca, y versiones para comparar.'],
        ['Medición', 'Contamos consultas, no solo clics, con el aviso de cookies que corresponde.'],
        ['Ajuste', 'Apagamos lo que no funciona, sumamos palabras a excluir y te contamos qué cambiamos.'],
      ] },
      { h: '¿Cómo se paga?', tabla: {
        cab: ['', 'A quién', 'Qué cubre'],
        filas: [
          ['La inversión', 'A Google o a Meta, con tu tarjeta', 'Lo que se gasta en mostrar los anuncios. Vos ponés el tope'],
          ['Nuestro trabajo', 'A nosotros', 'Armar, medir y ajustar las campañas y sus páginas'],
        ],
      }, p: ['Las cuentas de anuncios están a tu nombre. Si dejás de trabajar con nosotros, te quedan con todo su historial.'] },
      { h: '¿Cómo se conecta con tu web?', p: ['El anuncio trae gente y la página la convierte en una consulta. Por eso las hacemos juntas, y por eso miramos qué pasa después del clic.'], recorrido: true },
    ],
    faq: [
      ['¿Cuánto tengo que invertir en anuncios?', 'Depende del rubro, de la zona y de cuánto vale para vos un cliente nuevo. Te proponemos un monto para probar y lo revisamos con los números. La inversión se paga aparte y directo a la plataforma.'],
      ['¿Google o Instagram?', 'Google cuando la gente ya busca lo que hacés, como un arreglo o un tratamiento. Instagram y Facebook cuando primero hay que mostrarlo. Muchas veces conviene empezar por uno solo.'],
      ['¿Me garantizan ventas?', 'No. Podemos mostrarte cuánto salió cada consulta y mejorar ese número, pero nadie puede garantizar lo que pasa después.'],
      ['Ya tengo alguien que me maneja los anuncios.', 'Podemos ocuparnos solo de las páginas y coordinar la medición con esa persona.'],
    ],
    relacionados: ['landing-page', 'seo-local', 'contenido-para-redes'],
    cierre: '¿Qué servicio querés llenar?',
  },

  'redes-sociales': {
    titulo: 'Gestión de redes sociales para empresas | Maná',
    descripcion: 'Llevamos tu Instagram y tu Facebook todos los meses: grabamos en tu negocio, aprobás el calendario de una sola vez y publicamos nosotros.',
    h1: 'Gestión de redes sociales para empresas',
    bajada: 'Tu Instagram y tu Facebook al día sin que tengas que pensar en ellos. Vamos a tu negocio, juntamos el material del mes, lo aprobás de una sola vez y publicamos nosotros.',
    wa: 'Hola Maná, quiero que lleven mis redes.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que saben que tienen que estar en redes pero no llegan, o que publican cuando pueden.'], checks: [
        'Publicás cuando te acordás y la cuenta pasa semanas quieta.',
        'Quien entra a tu perfil no entiende qué hacés ni cómo escribirte.',
        'Tenés fotos buenas en el celular que nunca subiste.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Una visita para grabar', 'Dos horas en tu negocio alcanzan para el material de un mes: el lugar, la gente y el trabajo.'],
        ['El calendario', 'Qué sale cada día, con su imagen y su texto. Lo aprobás junto y nada se publica sin tu visto bueno.'],
        ['Posteos y reels', 'En Instagram y en Facebook, con los colores y la voz de tu marca.'],
        ['Perfil en orden', 'Biografía, destacadas y links a tu web y a tu WhatsApp.'],
        ['Los números del mes', 'Qué se miró, qué se guardó y, sobre todo, cuántas consultas llegaron.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Temas', 'Salen de lo que más te preguntan y de lo que querés vender.'],
        ['Visita', 'Sacamos fotos y filmamos. No hace falta que actúes ni que hables a cámara si no querés.'],
        ['Aprobación', 'Ves el mes entero y marcás los cambios.'],
        ['Publicación', 'Sale los días acordados.'],
        ['Informe', 'Una página con lo que pasó y qué cambiamos para el mes siguiente.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Cada publicación lleva a algún lado: a una página de tu web, a tu tienda o a tu WhatsApp. Por eso pensamos las redes y la web juntas, con la misma voz y los mismos colores.'], recorrido: true },
    ],
    faq: [
      ['¿En qué redes trabajan?', 'Instagram y Facebook, que es donde están los clientes de la mayoría de los negocios que trabajamos. Si tu rubro necesita otra, contanos y lo vemos en la propuesta.'],
      ['¿Responden los mensajes y los comentarios?', 'La publicación está incluida. Quién contesta los mensajes privados lo acordamos en la propuesta: muchas veces conviene que sigas vos, que conocés al cliente.'],
      ['¿Tengo que mandarles el contenido?', 'No. Lo armamos con lo que grabamos en la visita. Si tenés fotos o videos propios, los usamos.'],
      ['No quiero aparecer en cámara.', 'No hace falta. Se puede mostrar el trabajo, el lugar, las manos, el antes y el después, o explicar algo con texto.'],
      ['¿Trabajan con negocios fuera de Argentina?', 'La visita la hacemos en Argentina. Para otros países armamos las piezas a distancia, con el material que nos mandes.'],
    ],
    relacionados: ['contenido-para-redes', 'videos', 'bots-de-whatsapp'],
    cierre: '¿Ponemos tus redes al día?',
  },

  'contenido-para-redes': {
    titulo: 'Creación de contenido para redes sociales | Maná',
    descripcion: 'Creación de contenido para redes: posteos, carruseles e historias con tus colores y sus textos listos, para que los publiques vos o nosotros.',
    h1: 'Creación de contenido para redes sociales',
    bajada: 'Posteos, carruseles e historias diseñados con la cara de tu marca y escritos para que se entiendan en dos segundos. Los publicás vos o los publicamos nosotros.',
    wa: 'Hola Maná, quiero contenido para mis redes.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que ya tienen quien publique, o ganas de hacerlo, y necesitan las piezas listas.'], checks: [
        'Tus publicaciones no se parecen entre sí ni a tu marca.',
        'Te cuesta pensar qué publicar cada semana.',
        'Tenés buenos productos, pero las fotos y los textos no los muestran bien.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Carruseles', 'Para explicar, enseñar o comparar algo en pocas láminas.'],
        ['Posteos e historias', 'Producto, novedades, preguntas comunes y detrás de escena, en el formato de cada red.'],
        ['Textos', 'Cada pieza con su texto, su invitación a escribirte y las palabras con las que te buscan.'],
        ['Plantillas de marca', 'Un sistema con tus colores y tipografías para que todo se vea de la misma familia.'],
        ['Entrega ordenada', 'Todo el mes en una carpeta, con la fecha y el texto de cada pieza.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Identidad', 'Partimos de tu marca: colores, tipografías y tono. Si no está definida, la ordenamos.'],
        ['Temas', 'Proponemos los del mes según lo que vendés y lo que te preguntan.'],
        ['Diseño y textos', 'Armamos cada pieza con su texto.'],
        ['Revisión', 'Cambiamos lo que haga falta antes de publicar.'],
        ['Entrega', 'Te pasamos las piezas en el formato de cada red, o las publicamos nosotros.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['El contenido usa la misma identidad que tu web, así quien pasa de un posteo a tu sitio siente que está en el mismo lugar. Y lo que mejor funciona en redes se reutiliza en la web.'], recorrido: true },
    ],
    faq: [
      ['¿Cuántas piezas por mes?', 'Depende de cada cuánto conviene publicar en tu rubro. La cantidad queda escrita en la propuesta y se ajusta con los números.'],
      ['¿Y si no tengo fotos?', 'En Argentina podemos ir a sacarlas. A distancia trabajamos con lo que tengas y te decimos qué fotos sacar con el celular y cómo.'],
      ['¿En qué se diferencia de la gestión de redes?', 'Acá te entregamos las piezas y publicás vos. En la <a href="/servicios/redes-sociales/">gestión de redes</a> nos ocupamos también del calendario, la publicación y el informe.'],
      ['¿El contenido es mío?', 'Sí. Lo que hacemos para tu marca es tuyo, y te lo entregamos listo para usar.'],
    ],
    relacionados: ['redes-sociales', 'videos', 'anuncios-en-google-y-meta'],
    cierre: '¿Armamos el contenido de este mes?',
  },

  'videos': {
    titulo: 'Reels y edición de videos para negocios | Maná',
    descripcion: 'Grabamos en tu negocio y editamos reels con subtítulos, animaciones de marca y videos livianos para tu web. También trabajamos con lo que grabes vos.',
    h1: 'Reels y videos para negocios',
    bajada: 'Vamos a tu negocio, filmamos lo que hacés y lo editamos en videos cortos con subtítulos. También armamos videos livianos para que tu web muestre tu trabajo en movimiento.',
    wa: 'Hola Maná, quiero hacer videos para mi negocio.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que quieren mostrar lo que hacen en video sin tener que aprender a editar.'], checks: [
        'Grabás con el celular pero nunca llegás a editar.',
        'Tu trabajo se entiende mucho mejor viéndolo que leyéndolo.',
        'Querés mostrar tu producto, tu obra o tu local en movimiento.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Reels', 'Videos verticales cortos, con un comienzo que dice de qué se trata en los primeros segundos.'],
        ['Edición y subtítulos', 'Cortes, ritmo, música con licencia y subtítulos, porque mucha gente mira sin sonido.'],
        ['Animaciones', 'Videos animados con tu marca para explicar un servicio, un proceso o una promoción.'],
        ['Videos para tu web', 'Portadas en movimiento y recorridos de proyectos, livianos para que la web no se haga lenta.'],
        ['Cada formato', 'El mismo video en vertical, cuadrado y horizontal, listo para cada red.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Guion', 'Escribimos la idea y la primera frase.'],
        ['Grabación', 'Vamos a tu negocio, o te decimos qué grabar con el celular y cómo.'],
        ['Edición', 'Montamos, subtitulamos y sumamos música.'],
        ['Revisión', 'Te mandamos una versión para ajustar.'],
        ['Entrega', 'Exportamos en cada formato, listo para publicar.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Un buen video en redes trae gente a tu web; uno en la web hace que se quede. Los pensamos para los dos lugares, con la misma identidad.'], recorrido: true },
    ],
    faq: [
      ['¿Graban ustedes?', 'Sí, en Argentina: con el plan mensual vamos dos horas a tu negocio y de ahí sale el material del mes. A distancia trabajamos con lo que grabes vos, con una guía simple, o armamos el video animado desde cero.'],
      ['¿Cuánto duran?', 'Para redes, en general entre 15 y 60 segundos. Para la web, loops cortos que no pesan.'],
      ['¿La música puede traer problemas?', 'Usamos música con licencia para que la red no silencie ni baje tu video.'],
      ['¿Me sirven para publicidad?', 'Sí. Te los entregamos en los formatos que piden las redes también para anuncios.'],
    ],
    relacionados: ['redes-sociales', 'contenido-para-redes', 'anuncios-en-google-y-meta'],
    cierre: '¿Hacemos tu próximo video?',
  },

  'resenas-de-google': {
    titulo: 'Conseguir más reseñas de Google, en regla | Maná',
    descripcion: 'Un QR para el mostrador, un link y el mensaje listo para pedir reseñas de Google a todos tus clientes, y una respuesta para cada una. Sin premios.',
    h1: 'Conseguí más reseñas de Google, pidiéndolas bien',
    bajada: 'Tus clientes están contentos y no lo escribieron en ningún lado. Te armamos una forma simple de pedirles la reseña, igual para todos, y contestamos las que llegan.',
    wa: 'Hola Maná, quiero conseguir más reseñas de Google.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que la gente compara en el mapa antes de elegir: salud, gastronomía, estética, oficios, comercios y servicios.'], checks: [
        'Atendés hace años y tenés menos reseñas que uno que abrió el año pasado.',
        'Te da vergüenza pedirlas, o te acordás cuando el cliente ya se fue.',
        'Hay reseñas sin contestar, y alguna es mala.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Un QR para el mostrador', 'Impreso y con tu marca. Se escanea y abre directo la pantalla para escribir la reseña.'],
        ['El link y el mensaje', 'Para mandar por WhatsApp después de la visita o de la entrega, con el texto ya escrito.'],
        ['Cuándo pedirla', 'Definimos el momento según tu trabajo: al terminar el turno, al entregar la obra, al día siguiente.'],
        ['Respuestas', 'En el <a href="/plan-mensual/">plan Crecimiento</a> contestamos todas, las buenas y las malas, con tu tono y sin frases copiadas.'],
        ['Tus reseñas en la web', 'Las mostramos con un link a Google, para que cualquiera las pueda comprobar. En salud, solo si tu colegio lo permite.'],
      ] },
      { h: 'Lo que no hacemos', p: ['Google puede borrar reseñas y sancionar la ficha si se piden mal. Por eso:'], checks: [
        'No compramos reseñas ni las escribimos nosotros.',
        'No ofrecemos descuentos ni regalos a cambio.',
        'No preguntamos primero si quedó conforme para pedírsela solo a los contentos: el pedido es igual para todos.',
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Cómo estás hoy', 'Anotamos cuántas tenés, la nota y cuántas están sin contestar.'],
        ['QR, link y mensaje', 'Los dejamos listos la primera semana y te mostramos cómo usarlos.'],
        ['El hábito', 'Quien atiende sabe cuándo y cómo pedirla. Es una frase.'],
        ['Cada mes', 'Ves cuántas entraron, qué dicen y cómo quedó la nota.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Las reseñas son lo que termina de decidir a quien ya te encontró. Suman en tu <a href="/servicios/perfil-de-google/">perfil de Google</a>, en el mapa y en la web, donde van cerca del botón para escribirte.'], recorrido: true },
    ],
    faq: [
      ['¿Pueden borrar una reseña mala?', 'Una reseña real no se puede borrar. Las falsas o con insultos se denuncian, y Google decide. Una respuesta tranquila y concreta a una mala reseña también la lee quien está por elegirte.'],
      ['¿Cuántas voy a tener?', 'No lo podemos prometer: depende de cuánta gente atendés y de que se la pidan. Lo que sí cambia es que pedirla deja de depender de la memoria.'],
      ['¿El pedido puede salir solo?', 'Sí, después de cada visita, cuando tu agenda está en Google Calendar y el WhatsApp del negocio está conectado. Esa conexión la aprueba Meta. Mientras tanto se manda a mano, con el mensaje listo.'],
      ['¿Sirve para otra plataforma?', 'Empezamos por Google, porque es lo que se ve al buscarte. Si tu rubro usa otra, la sumamos al mismo mensaje.'],
    ],
    relacionados: ['perfil-de-google', 'seo-local', 'bots-de-whatsapp'],
    cierre: '¿Empezamos a pedirlas?',
  },

  'bots-de-whatsapp': {
    titulo: 'Agente de IA y bot de WhatsApp para negocios | Maná',
    descripcion: 'Un agente de IA que contesta a cualquier hora con los datos de tu negocio, toma turnos y te pasa la charla cuando hace falta una persona.',
    h1: 'Agente de IA para WhatsApp y para tu web',
    bajada: 'Alguien te escribe a las diez de la noche y le contesta un asistente que conoce tu negocio: horarios, servicios, cómo pedir un turno. Si no sabe algo, no lo inventa y te pasa la charla.',
    wa: 'Hola Maná, quiero un agente que conteste en mi negocio.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que reciben muchas consultas y pierden una parte por contestar tarde.'], checks: [
        'Respondés lo mismo veinte veces por día: horarios, dirección, servicios.',
        'Te escriben a la noche o el fin de semana y contestás al otro día.',
        'Los turnos se anotan a mano y algunos se caen sin aviso.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Entrenado con tus datos', 'Lo que ofrecés, dónde, cuándo, cómo se paga y lo que te preguntan siempre. Contesta con eso y con nada más.'],
        ['Avisa que es automático', 'Lo dice en el primer mensaje. Nadie cree que está hablando con vos.'],
        ['Toma el pedido', 'Nombre, qué necesita y qué horario le sirve. Si usás Google Calendar, lo agenda.'],
        ['Pase a una persona', 'Reclamos, urgencias o preguntas que no conoce: te avisa y te deja la conversación.'],
        ['Recordatorio de turnos', 'Un mensaje 24 horas antes para confirmar, cambiar o cancelar, y que el horario no quede vacío.'],
        ['Todo a la vista', 'Ves cada conversación y podés tomar la que quieras.'],
      ] },
      { h: '¿Dónde contesta?', p: [AGENTE_DONDE.es, 'Los recordatorios y los mensajes automáticos por WhatsApp dependen de esa misma aprobación. El plan incluye 2.000 mensajes por mes, que son unas 250 conversaciones; si tu negocio necesita más, lo ves antes en el informe.'] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Relevamiento', 'Juntamos las preguntas que más te hacen y cómo las respondés hoy.'],
        ['Los límites', 'Definimos qué resuelve solo, qué no puede decir y cuándo pasa a una persona.'],
        ['Pruebas', 'Lo probamos con preguntas reales, también con las difíciles, antes de prenderlo.'],
        ['En tu web', 'Queda contestando en tu sitio, con un botón visible.'],
        ['En WhatsApp', 'Hacemos el trámite con Meta y lo prendemos cuando aprueba el número.'],
        ['Cada mes', 'Leemos las conversaciones y corregimos lo que respondió mal o no supo.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Tu web, tus redes y tu ficha de Google terminan en un mensaje. El agente es lo que pasa después: que esa consulta no espere hasta mañana.'], recorrido: true },
    ],
    faq: [
      ['¿Es un bot con menú de opciones?', 'No. Se le escribe normal y entiende la pregunta, aunque tenga errores. No hace falta marcar 1, 2 o 3.'],
      ['¿Puede inventar una respuesta?', 'Trabaja solo con la información que cargamos y, si algo no está, lo dice y te pasa la charla. Igual revisamos las conversaciones todos los meses, porque ningún sistema es infalible.'],
      ['¿Funciona con mi número de WhatsApp?', 'En general sí. En la primera charla vemos cómo está configurado el tuyo y qué cambia al conectarlo.'],
      ['¿Se conecta con mi sistema de turnos?', 'Con Google Calendar, sí. Otros sistemas se revisan caso por caso y se cotizan aparte.'],
      ['¿Sirve para un consultorio?', 'Sí, para lo administrativo: no da consejos de salud y avisa a una persona si hay dolor o una urgencia. Lo contamos en <a href="/marketing-odontologico/">marketing odontológico</a>.'],
    ],
    relacionados: ['perfil-de-google', 'resenas-de-google', 'redes-sociales'],
    cierre: '¿Qué es lo que más te preguntan?',
  },
};
