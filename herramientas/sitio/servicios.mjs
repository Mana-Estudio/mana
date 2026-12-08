// Lo que dice cada página de /servicios/<slug>/. Una búsqueda principal por página: no repetirla en otra.
// Reglas (cerebro, «Pautas de contenido»): nada de frases vacías, solo datos que son así, y cada página termina en un
// pedido de cotización. Los textos de `p`, `incluye`, `precio` y `faq` aceptan HTML (links internos).
// `proyectos`: slugs de proyectos/proyectos.json que se muestran como ejemplo.

export const PAGINAS = {
  'diseno-web': {
    titulo: 'Diseño web para empresas en Argentina | Maná',
    descripcion: 'Diseño y desarrollo de páginas web a medida para empresas y profesionales. Textos, diseño y código propios, con consultas a tu WhatsApp. Cotizá en 2 minutos.',
    h1: 'Diseño web a medida para empresas',
    bajada: 'Hacemos tu página web desde cero: estructura, textos, diseño y programación. Queda pensada para el celular, para aparecer en Google y para que te escriban por WhatsApp.',
    wa: 'Hola Maná, quiero cotizar una web desde cero.',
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
      { h: '¿Cuánto cuesta una web a medida?', p: ['El precio depende de cuántas páginas tiene, qué funciones lleva (turnos, cotizador, catálogo, idiomas) y si los textos y las fotos ya existen. Con eso te mandamos una propuesta por escrito, con el alcance, el precio y el plazo.', 'Si querés una referencia antes de escribirnos, en el blog juntamos los <a href="/blog/cuanto-cuesta-una-pagina-web-en-argentina/">precios de una página web en Argentina</a> y qué tiene que incluir cada presupuesto.'] },
    ],
    proyectosT: 'Webs hechas desde cero',
    proyectos: ['florencia-passini', 'polackio', 'bramanti-arquitectos'],
    faq: [
      ['¿Trabajan con WordPress?', 'No compramos temas ni dependemos de WordPress: programamos cada web. Según el proyecto trabajamos con Astro o Next.js, que generan páginas livianas. Si ya tenés un WordPress y querés seguir con él, contanos y vemos si conviene.'],
      ['¿Qué necesito tener para empezar?', 'Alcanza con contarnos a qué se dedica tu empresa. Si ya tenés logo, fotos, textos o dominio, los usamos. Si no, te decimos qué hace falta y qué podemos resolver nosotros.'],
      ['¿Puedo cambiar cosas yo mismo?', 'Sí, si lo pedís al principio. Marcá «Poder editarla yo» en el formulario y dejamos preparadas las partes que vas a cambiar seguido, como obras, productos o novedades.'],
      ['¿La web va a salir primera en Google?', 'Nadie puede asegurarlo. Lo que hacemos es dejarla bien armada: una búsqueda por página, carga rápida y textos que responden lo que pregunta la gente. Después suman las reseñas, los enlaces y el contenido nuevo.'],
    ],
  },

  'rediseno-web': {
    titulo: 'Rediseño web: mejorar la página que ya tenés | Maná',
    descripcion: 'Rediseño de páginas web para empresas. Revisamos tu sitio, te mostramos qué le falta y lo rehacemos más rápido y claro, sin perder lo que ya posiciona en Google.',
    h1: 'Rediseño web: mejorá la página que ya tenés',
    bajada: 'Revisamos tu web actual, te decimos qué está frenando las consultas y la rehacemos. Conservamos lo que funciona: tu dominio, tus textos buenos y las páginas que ya aparecen en Google.',
    wa: 'Hola Maná, quiero mejorar mi web. Es: ',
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
      { h: '¿Cuánto cuesta un rediseño?', p: ['Depende de cuántas páginas hay que pasar y de cuánto se puede aprovechar. Un sitio de cinco páginas con buenos textos es muy distinto de uno con cien notas de blog.', 'Mandanos la dirección de tu web por WhatsApp o por el formulario y te respondemos con una propuesta por escrito.'] },
    ],
    proyectosT: 'Rediseños con su antes y después',
    proyectos: ['nan-arquitectos', 'oyrsa', 'industrias-marquino'],
    faq: [
      ['¿Pierdo lo que ya tengo en Google?', 'El cuidado principal de un rediseño es ese. Las páginas que hoy te traen visitas se conservan, o se redirigen a su versión nueva con una redirección permanente (301).'],
      ['¿Mi web queda fuera de línea?', 'No. La nueva se arma en una dirección de prueba y se cambia recién cuando está aprobada.'],
      ['¿Tengo que cambiar de dominio?', 'No. La web nueva va en tu mismo dominio, y tus correos siguen funcionando igual.'],
      ['Mi web está en Wix o WordPress, ¿sirve?', 'Sí. Pasamos los textos y las fotos que valgan la pena a la web nueva. Si querés quedarte en esa plataforma, contanos y te decimos si se puede mejorar ahí mismo.'],
    ],
  },

  'landing-page': {
    titulo: 'Landing page para vender por Instagram y Google | Maná',
    descripcion: 'Diseño de landing pages para un servicio, un producto o una campaña. Una página rápida, con un solo objetivo y el pedido directo a tu WhatsApp.',
    h1: 'Landing page para vender un servicio o un producto',
    bajada: 'Una sola página con un solo objetivo: que quien llega desde Instagram, un anuncio o un mensaje te escriba, reserve o compre.',
    wa: 'Hola Maná, quiero cotizar una landing page.',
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
    faq: [
      ['¿Necesito un dominio propio?', 'Es lo recomendable: da confianza y queda a tu nombre. Si ya tenés uno, la landing puede ir en una dirección como tudominio.com.ar/promo.'],
      ['¿Ustedes manejan los anuncios?', 'No. Hacemos la página y la dejamos lista para medir. Los anuncios los llevás vos o tu agencia, y coordinamos con ellos lo que haga falta.'],
      ['¿Puedo cobrar desde la landing?', 'Sí, con un link o un botón de pago de Mercado Pago. Si tenés varios productos, conviene mirar la opción de <a href="/servicios/tienda-online/">tienda online</a>.'],
    ],
  },

  'tienda-online': {
    titulo: 'Tienda online con Mercado Pago en Argentina | Maná',
    descripcion: 'Creamos tu tienda online con catálogo, carrito y Mercado Pago. Sobre Tiendanube o Shopify, o programada a medida. Te decimos cuál te conviene.',
    h1: 'Tienda online con catálogo, carrito y Mercado Pago',
    bajada: 'Armamos tu tienda para que vendas sin contestar cada mensaje: productos con fotos y variantes, carrito, cobro con Mercado Pago y envíos.',
    wa: 'Hola Maná, quiero cotizar una tienda online.',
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
      { h: '¿Cuánto cuesta una tienda online?', p: ['Depende de la opción que elijas, de cuántos productos hay que cargar y de las integraciones (envíos, facturación, stock). Sumá también las comisiones de Mercado Pago y el plan de la plataforma, si usás una.', 'Contanos qué vendés y te mandamos la propuesta con todo eso separado. Antes podés leer <a href="/blog/cuanto-cuesta-una-pagina-web-en-argentina/">cuánto cuesta una página web en Argentina</a>.'] },
    ],
    proyectosT: 'Para ver y recorrer',
    proyectos: ['ribbly', 'polackio'],
    faq: [
      ['¿La cuenta de Mercado Pago es mía?', 'Sí. La plata entra directo a tu cuenta. Nosotros solo conectamos la tienda.'],
      ['¿Cuántos productos puedo cargar?', 'Los que necesites. Lo que cambia es el trabajo inicial: en la propuesta dejamos por escrito cuántos cargamos nosotros.'],
      ['Ya vendo por Instagram, ¿me sirve?', 'Sí. La tienda te saca los mensajes repetidos de precio, talle y stock. Desde Instagram mandás el link del producto y la compra se hace sola.'],
    ],
  },

  'plataformas-a-medida': {
    titulo: 'Desarrollo web a medida: portales, turnos y sistemas | Maná',
    descripcion: 'Desarrollo de plataformas web a medida: portal de clientes, turnos, cotizadores y paneles internos. Reemplazá planillas y mensajes por un sistema propio.',
    h1: 'Desarrollo de plataformas web a medida',
    bajada: 'Hacemos el sistema que tu empresa hoy resuelve con planillas, mensajes y papeles: turnos, pedidos, cotizaciones, portal de clientes o un panel interno.',
    wa: 'Hola Maná, quiero cotizar una plataforma a medida.',
    bloques: [
      { h: '¿Qué se puede hacer?', lista: [
        ['Portal de clientes', 'Cada cliente entra con su cuenta y ve sus pedidos, documentos o avances.'],
        ['Turnos y reservas', 'Agenda con tus horarios, confirmación y recordatorios.'],
        ['Cotizador', 'Tu cliente responde unas preguntas y vos recibís el pedido listo. El de <a href="/proyectos/polackio/">Polackio</a> hasta da el precio en vivo.'],
        ['Panel interno', 'Pedidos, stock, caja o producción en una sola pantalla, con permisos por persona.'],
        ['Conexiones', 'Con Mercado Pago, WhatsApp, tu facturación u otros sistemas que ya uses.'],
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
    faq: [
      ['¿Es una app para instalar?', 'No hace falta instalar nada: funciona en el navegador, en la computadora y en el celular.'],
      ['¿De quién es el sistema?', 'Queda por escrito en la propuesta. Con pago único te transferimos el código. Con abono lo alojamos y lo mantenemos nosotros.'],
      ['¿Y si ya existe un programa que lo hace?', 'Te lo decimos. Si una herramienta de mercado resuelve lo tuyo por menos, conviene usarla y conectarla a tu web.'],
    ],
  },
};
