// Lo que dice cada página de /servicios/<slug>/. Una búsqueda principal por página: no repetirla en otra.
// Reglas (cerebro, «Pautas de contenido»): nada de frases vacías, solo datos que son así, y cada página termina en un
// pedido de cotización. Los textos de `p`, `incluye`, `precio` y `faq` aceptan HTML (links internos).
// `proyectos`: slugs de proyectos/proyectos.json que se muestran como ejemplo (opcional).
// En las de alrededor: `checks` (señales, con tilde), `recorrido: true` (la franja del recorrido debajo del bloque),
// `relacionados` (los "Otros servicios" de esa página), `cierre` (el título del recuadro final) y `datos`.

// Lo que va debajo del título en las páginas de alrededor (las de la web llevan el suyo, en generar.mjs).
const DATOS_ALREDEDOR = ['Respuesta en menos de 24 h hábiles', 'Propuesta por escrito', 'Un equipo especializado', 'Coordinado por Santiago y Damián'];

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
      { h: '¿Y después? La gestionamos', p: ['Una tienda vende si está al día. Si no tenés tiempo de mantenerla, nos ocupamos todos los meses, con el equipo que trabaja tus redes y tu contenido.'], lista: [
        ['Productos y precios', 'Cargamos lo nuevo, sacamos lo que no hay y actualizamos los precios.'],
        ['Promociones', 'Armamos las de cada fecha, con sus piezas para redes.'],
        ['Pedidos en orden', 'Un aviso por cada venta y un panel simple para seguirlas.'],
        ['Mejoras', 'Miramos dónde se cae la compra y lo ajustamos.'],
      ], recorrido: true },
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

  // ---------- Alrededor de la web (datos.mjs: grupo 'alrededor') ----------
  'perfil-de-google': {
    titulo: 'Optimización del perfil de negocio en Google | Maná',
    descripcion: 'Ordenamos tu perfil de negocio en Google: datos correctos, categorías, fotos, publicaciones y reseñas respondidas, para que aparezcas cuando te buscan en tu zona.',
    h1: 'Optimización del perfil de negocio en Google',
    bajada: 'Ordenamos tu ficha de Google para que aparezcas cuando te buscan cerca: datos correctos, buenas fotos, reseñas respondidas y un link directo a tu web.',
    wa: 'Hola Maná, quiero ordenar mi perfil de Google.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios con local, consultorio u oficina, o que trabajan en una zona: los que la gente elige mirando el mapa.'], checks: [
        'Te buscan por tu nombre y aparecen horarios viejos o un teléfono que ya no usás.',
        'Tu competencia sale en el mapa y vos no.',
        'Tenés pocas reseñas, o muchas sin responder.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Ficha completa', 'Categorías, horarios, servicios, zona y los mismos datos que en tu web y tus redes.'],
        ['Fotos que muestran', 'El local, el equipo y el trabajo terminado, ordenados y al día.'],
        ['Reseñas', 'Una forma simple de pedirlas a tus clientes y una respuesta para cada una, buena o mala.'],
        ['Publicaciones', 'Novedades y promociones que aparecen en tu ficha cuando te buscan.'],
        ['Conectada a tu web', 'El link a la página justa de tu sitio y un informe de llamadas, visitas y pedidos de cómo llegar.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Revisión', 'Miramos tu ficha y la comparamos con las de tu competencia.'],
        ['Corrección', 'Completamos y corregimos los datos, y verificamos la ficha si hace falta.'],
        ['Contenido', 'Sumamos fotos, servicios y las primeras publicaciones.'],
        ['Reseñas', 'Armamos cómo pedirlas y empezamos a responder.'],
        ['Seguimiento', 'Cada mes te mostramos llamadas, visitas y búsquedas, y ajustamos.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Muchas veces tu ficha de Google es lo primero que ven de vos. Su link lleva a tu web, y tu web le confirma a Google dónde estás y qué hacés: juntas te ayudan a aparecer en las búsquedas de tu zona.'], recorrido: true },
    ],
    faq: [
      ['¿Me garantizan salir primero?', 'No, y desconfiá de quien lo prometa: el orden lo decide Google. Lo que hacemos es todo lo que depende de vos para que tengas más chances de aparecer.'],
      ['¿Y si todavía no tengo ficha?', 'La creamos y te acompañamos en la verificación que pide Google para publicarla.'],
      ['¿Pueden borrar una reseña mala?', 'Una reseña real no se puede borrar. Sí se pueden denunciar las falsas, y una buena respuesta a una mala reseña también suma confianza.'],
      ['¿Sirve si no tengo local a la calle?', 'Sí. Si atendés en una zona, la ficha puede mostrar el área donde trabajás sin publicar tu dirección.'],
    ],
    relacionados: ['redes-sociales', 'bots-de-whatsapp'],
    cierre: '¿Ordenamos tu ficha de Google?',
  },

  'redes-sociales': {
    titulo: 'Gestión de redes sociales para empresas | Maná',
    descripcion: 'Gestionamos tus redes todos los meses: plan de publicaciones, publicación en Instagram, Facebook, TikTok y LinkedIn, respuesta a comentarios y mensajes, e informe mensual.',
    h1: 'Gestión de redes sociales para empresas',
    bajada: 'Tus redes al día sin que tengas que pensar en ellas: planificamos el mes, publicamos, respondemos comentarios y mensajes, y te contamos qué funcionó.',
    wa: 'Hola Maná, quiero que gestionen mis redes.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que saben que tienen que estar en redes pero no tienen tiempo, o que publican cuando pueden y no ven resultados.'], checks: [
        'Publicás cuando te acordás y la cuenta pasa semanas quieta.',
        'Los comentarios y los mensajes quedan sin responder.',
        'No sabés qué publicaciones te traen clientes y cuáles no.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Plan del mes', 'Un calendario con qué se publica, cuándo y en qué red, para que lo apruebes antes de que salga.'],
        ['Publicación', 'En Instagram, Facebook, TikTok y LinkedIn, los días y en los horarios en que tu público está.'],
        ['Comentarios y mensajes', 'Respondemos en el horario que acordemos y te pasamos las consultas de clientes.'],
        ['Perfil en orden', 'Biografía, destacadas y links a tu web y a tu WhatsApp: que quien llega sepa qué hacés y cómo escribirte.'],
        ['Informe mensual', 'Alcance, seguidores y, sobre todo, cuántas consultas llegaron desde las redes.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Diagnóstico', 'Miramos tus cuentas, tu competencia y lo que ya te funciona.'],
        ['Estrategia', 'Definimos los temas, el tono y cada cuánto publicar en cada red.'],
        ['Calendario', 'Cada mes te mandamos el plan para aprobar.'],
        ['Publicación y respuesta', 'Publicamos y atendemos comentarios y mensajes.'],
        ['Informe y ajuste', 'Te mostramos los números y cambiamos lo que no funciona.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Cada publicación lleva a algún lado: a una página de tu web, a tu tienda o a tu WhatsApp. Por eso pensamos las redes y la web juntas, con la misma voz y los mismos colores.'], recorrido: true },
    ],
    faq: [
      ['¿En qué redes trabajan?', 'Instagram, Facebook, TikTok y LinkedIn. Elegimos juntos en cuáles te conviene estar según tu rubro: no hace falta estar en todas.'],
      ['¿Tengo que mandarles el contenido?', 'No. Lo arma nuestro equipo de contenido y video. Si tenés fotos o videos propios, los usamos.'],
      ['¿Puedo aprobar antes de que se publique?', 'Sí. Cada mes te mandamos el calendario y nada sale sin tu visto bueno.'],
      ['¿Cuándo se ven los resultados?', 'Una cuenta ordenada y constante se nota desde el primer mes; las consultas suelen tardar un poco más. Por eso medimos todos los meses y ajustamos.'],
    ],
    relacionados: ['contenido-para-redes', 'videos'],
    cierre: '¿Ponemos tus redes en marcha?',
  },

  'contenido-para-redes': {
    titulo: 'Creación de contenido para redes sociales | Maná',
    descripcion: 'Diseñamos y escribimos el contenido de tus redes: carruseles, posteos, historias, textos y plantillas de marca, para que todo se vea profesional y de la misma familia.',
    h1: 'Creación de contenido para redes sociales',
    bajada: 'Posteos, carruseles e historias diseñados con la cara de tu marca y escritos para que se entiendan en dos segundos.',
    wa: 'Hola Maná, quiero contenido para mis redes.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para marcas que quieren que sus redes se vean profesionales y con identidad, las publiquen ellas mismas o nosotros.'], checks: [
        'Tus publicaciones no se parecen entre sí ni a tu marca.',
        'Te cuesta pensar qué publicar cada semana.',
        'Tenés buenos productos, pero las piezas y los textos no les hacen justicia.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Carruseles', 'Para explicar, enseñar o comparar: el formato que más se guarda y se comparte.'],
        ['Posteos e historias', 'Producto, novedades, promociones y detrás de escena, en el formato de cada red.'],
        ['Textos', 'Cada pieza con su texto, su invitación a escribirte o comprar, y las palabras con las que te buscan.'],
        ['Plantillas de marca', 'Un sistema con tus colores y tipografías para que todo se vea de la misma familia.'],
        ['Piezas del mes', 'Todo listo y ordenado para publicar, lo publiques vos o nosotros.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Identidad', 'Partimos de tu marca: colores, tipografías y tono. Si no está definida, la ordenamos.'],
        ['Ideas', 'Proponemos los temas del mes según lo que vendés y lo que pregunta tu público.'],
        ['Diseño y textos', 'Armamos cada pieza con su texto.'],
        ['Revisión', 'Cambiamos lo que quieras antes de publicar.'],
        ['Entrega', 'Te pasamos las piezas en el formato de cada red, o las publicamos nosotros.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['El contenido usa la misma identidad que tu web, así quien pasa de un posteo a tu sitio siente que está en el mismo lugar. Y lo que mejor funciona en redes se reutiliza en la web.'], recorrido: true },
    ],
    faq: [
      ['¿Cuántas piezas por mes?', 'Depende de cada cuánto conviene publicar en tu rubro. Lo definimos al armar la estrategia y lo ajustamos con los números.'],
      ['¿Y si no tengo fotos?', 'Trabajamos con lo que tengas, con diseño gráfico y con imágenes con licencia. Si para tu rubro hace falta una sesión de fotos propia, te lo decimos antes de empezar.'],
      ['¿Puedo contratar solo el contenido?', 'Sí. Te entregamos las piezas listas y las publicás vos.'],
      ['¿El contenido es mío?', 'Sí. Lo que hacemos para tu marca es tuyo, y te lo entregamos listo para usar.'],
    ],
    relacionados: ['redes-sociales', 'videos'],
    cierre: '¿Armamos el contenido de este mes?',
  },

  'videos': {
    titulo: 'Videos para redes y webs: reels, TikToks y animaciones | Maná',
    descripcion: 'Hacemos videos para tu negocio: reels, TikToks y Shorts con subtítulos, animaciones de marca y videos livianos para tu web, en el formato de cada red.',
    h1: 'Videos para redes y webs',
    bajada: 'Reels, TikToks y animaciones de marca que se miran hasta el final, y videos para que tu web muestre tu trabajo en movimiento.',
    wa: 'Hola Maná, quiero hacer videos para mi negocio.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que quieren estar en el formato que más se mira sin tener que aprender a editar.'], checks: [
        'Grabás con el celular pero nunca llegás a editar.',
        'La gente deja tus videos en los primeros segundos.',
        'Querés mostrar tu producto, tu obra o tu servicio en movimiento.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Reels, TikToks y Shorts', 'Videos verticales cortos, con un comienzo que engancha en los primeros segundos.'],
        ['Edición y subtítulos', 'Cortes, ritmo, música con licencia y subtítulos, porque la mayoría mira sin sonido.'],
        ['Animaciones', 'Videos animados con tu marca para explicar un servicio, un proceso o una promoción.'],
        ['Videos para tu web', 'Portadas en movimiento y recorridos de proyectos, livianos para que la web no se haga lenta.'],
        ['Cada formato', 'El mismo video en vertical, cuadrado y horizontal, listo para cada red.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Guion', 'Escribimos la idea y el gancho de los primeros segundos.'],
        ['Material', 'Te decimos qué grabar y cómo, o lo armamos animado desde cero.'],
        ['Edición', 'Montamos, subtitulamos y sumamos música.'],
        ['Revisión', 'Te mandamos una versión para ajustar.'],
        ['Entrega', 'Exportamos en cada formato, listo para publicar.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Un buen video en redes trae gente a tu web; uno en la web hace que se quede. Los pensamos para los dos lugares, con la misma identidad.'], recorrido: true },
    ],
    faq: [
      ['¿Graban ustedes?', 'Podemos trabajar con lo que grabes vos, con una guía simple para hacerlo con el celular, o armar el video animado desde cero. Si tu proyecto necesita una grabación profesional, lo vemos en la primera charla.'],
      ['¿Cuánto duran?', 'Para redes, en general entre 15 y 60 segundos. Para la web, loops cortos que no pesan.'],
      ['¿La música puede traer problemas?', 'Usamos música con licencia para que la red no silencie ni baje tu video.'],
      ['¿Me sirven para publicidad?', 'Sí. Te los entregamos en los formatos que piden las redes también para anuncios.'],
    ],
    relacionados: ['contenido-para-redes', 'redes-sociales'],
    cierre: '¿Hacemos tu próximo video?',
  },

  'bots-de-whatsapp': {
    titulo: 'Bots y agentes de WhatsApp para negocios | Maná',
    descripcion: 'Creamos bots y agentes de WhatsApp para tu negocio: responden preguntas frecuentes al instante, toman turnos, reservas y pedidos, y pasan la conversación a una persona cuando hace falta.',
    h1: 'Bots y agentes de WhatsApp para negocios',
    bajada: 'Un agente que responde por vos a cualquier hora: contesta las preguntas de siempre, toma turnos y pedidos, y te pasa la conversación cuando hace falta una persona.',
    wa: 'Hola Maná, quiero un bot de WhatsApp para mi negocio.',
    datos: DATOS_ALREDEDOR,
    bloques: [
      { h: '¿Para quién es?', p: ['Para negocios que reciben muchas consultas por WhatsApp y pierden clientes porque tardan en responder.'], checks: [
        'Respondés lo mismo veinte veces por día: precios, horarios, dirección.',
        'Te escriben a la noche o el fin de semana y contestás tarde.',
        'Los turnos, las reservas o los pedidos se anotan a mano y se pierden.',
      ] },
      { h: '¿Qué incluye?', lista: [
        ['Respuestas al instante', 'Precios, horarios, zonas de envío y todo lo que preguntan siempre, las 24 horas.'],
        ['Turnos, reservas y pedidos', 'El agente los toma en la misma conversación y los deja anotados donde los ves.'],
        ['Entrenado con tu negocio', 'Usa tu información y habla con tu tono. Lo que no sabe, no lo inventa.'],
        ['Pase a una persona', 'Cuando una consulta lo necesita, te avisa y te deja la conversación.'],
        ['Recordatorios', 'Avisos de turno y seguimiento a los clientes que aceptaron recibirlos.'],
      ] },
      { h: '¿Cómo trabajamos?', pasos: [
        ['Relevamiento', 'Juntamos las preguntas que más te hacen y cómo las respondés hoy.'],
        ['Conversación', 'Definimos qué resuelve el agente solo y cuándo pasa a una persona.'],
        ['Conexión', 'Lo conectamos a tu WhatsApp Business y a tu agenda, planilla o sistema.'],
        ['Pruebas', 'Lo probamos con conversaciones reales antes de activarlo.'],
        ['Mejora mensual', 'Leemos las conversaciones y lo afinamos cada mes.'],
      ] },
      { h: '¿Cómo se conecta con tu web?', p: ['Tu web, tus redes y tu ficha de Google terminan en un botón de WhatsApp. El agente es lo que pasa después: que esa consulta no espere hasta mañana.'], recorrido: true },
    ],
    faq: [
      ['¿Funciona con mi número actual?', 'En general sí: se conecta a tu número de WhatsApp Business. En la primera charla vemos cómo está configurado el tuyo.'],
      ['¿Va a responder como un robot?', 'No. Lo entrenamos con tu información y tu forma de hablar, y cuando no sabe algo no inventa: pasa la consulta a una persona.'],
      ['¿Puedo ver las conversaciones?', 'Sí. Ves todo lo que respondió el agente y podés tomar cualquier conversación cuando quieras.'],
      ['¿Se conecta con mi agenda o mi sistema?', 'Se puede conectar con tu agenda, una planilla o tu sistema de pedidos. Lo vemos según lo que uses.'],
    ],
    relacionados: ['tienda-online', 'perfil-de-google'],
    cierre: '¿Ponemos tu WhatsApp a responder?',
  },
};
