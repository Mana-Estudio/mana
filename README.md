# Maná

El sitio de Maná. Vende dos cosas: el **plan mensual** (web incluida, Google, reseñas, redes y un agente; solo para Argentina)
y la **web sola**, para cualquier país. Sitio estático (HTML + CSS + JS), sin build.

- `index.html` — la home
- `rubros/index.html` — todos los rubros con diseños (`/rubros/`)
- `rubros/rubro.html` — un rubro (`/rubros/<rubro>`, por la regla de `vercel.json`)
- `proyectos/` — el archivo de proyectos (`/proyectos/`) y una ficha por proyecto, generados desde
  `proyectos/proyectos.json` por `herramientas/proyectos/` (abajo); `assets/js/proyectos.js` — su filtro por rubro (también con `?rubro=` en la dirección) y su recorrido
- `.claude/skills/proyectos/` — la skill `/proyectos`, que publica cada cliente terminado con su ficha y su nota (abajo)
- `.claude/skills/blog-servicios/` — la skill `/blog-servicios`, que publica una nota por día sobre los servicios de alrededor de la web (abajo)
- `assets/css/styles.css` — estilos
- `assets/js/main.js` — animaciones (GSAP + Motion)
- `assets/js/hero.js` — el hero y los proyectos destacados de "Qué hacemos" (abajo)
- `assets/img/proyectos/` — imágenes reales de los proyectos: sueltas, las elegidas a mano (la figura y el logo de
  Polackio, las capturas de Ribbly); en `<slug>/`, las capturas de cada ficha
- `plan-mensual/`, `marketing-odontologico/`, `servicios/`, `en/services/`, `blog/`, `404.html`, `sitemap.xml`, `robots.txt`,
  `llms.txt` — generados por `herramientas/sitio/` (abajo)
- `assets/js/contacto.js` — WhatsApp, Instagram y email de Maná, el botón flotante y el menú del celular (abajo)
- `assets/js/hablemos.js` — el formulario de contacto "Hablemos" (abajo)
- `assets/js/micro.js` — microinteracciones (abajo)
- `assets/js/medir.js` — Google Analytics y sus eventos (abajo)
- `legal/` — aviso legal, privacidad, cookies y botón de arrepentimiento; `assets/js/legal.js` — el aviso de cookies (abajo)
- `assets/js/catalogo.js`, `rubros.js`, `rubro.js`, `vitrina.js`, `mockup.js` — los rubros (abajo)

## Regenerar todo

```bash
node herramientas/generar.mjs
```

Corre, en orden, `herramientas/sitio/generar.mjs`, `scripts/traducir.mjs` y `herramientas/proyectos/generar.mjs`. Hace falta
después de tocar una página en español, un texto, un CSS o un JS (los assets llevan `?v=<huella>`). No necesita instalar nada.

## Servicios, blog, buscadores e IAs (`herramientas/sitio/`)

| Archivo | Qué tiene |
| --- | --- |
| `datos.mjs` | Dirección del sitio, WhatsApp, email, Instagram, los planes (`PLANES`, `PLAN`), los servicios (los cinco de la web y los ocho de alrededor), las direcciones en inglés (`RUTAS_EN`), las etapas del recorrido, las preguntas de la home en los dos idiomas y los posteos que se muestran |
| `servicios.mjs`, `servicios.en.mjs` | El contenido de cada página de `/servicios/<slug>/` y de `/en/services/<slug>/`, con las mismas claves |
| `paginas.mjs` | Las páginas de venta que no son un servicio: `/plan-mensual/` y `/marketing-odontologico/`, en los dos idiomas |
| `home.mjs` | La portada de la home, la sección del plan (en inglés, las tres formas de trabajar), las tarjetas de los planes y sus condiciones (`.pn-`), y la lista de webs por rubro |
| `alrededor.mjs` | Los servicios que rodean a la web: sus ilustraciones (HTML y CSS, clases `.ms-`), el recorrido del cliente (`.jr`), las tarjetas (`.sx-`) y el bloque de la home (`<!-- marco:alrededor -->`) |
| `blog/<slug>.html` | Una nota: arriba, un comentario con sus datos en JSON; abajo, el HTML |
| `notas.mjs` | Lee las notas y revisa las de caso y las de servicio (abajo): si una no pasa, no se genera nada |
| `busquedas.mjs <rubro>` | Qué completa Google para la web de un rubro, para elegir la búsqueda de una nota (con `--tal-cual`, para cualquier frase) |
| `turno.mjs [--json]` | Qué nota de servicio toca hoy: el servicio, el ángulo (general o por rubro), las semillas para buscar y las notas que ya tiene |
| `marco.mjs` | Lo que se repite en todas las páginas: menú, pie, tarjeta para compartir y datos de schema.org |
| `generar.mjs` | Arma `/servicios/`, `/blog/`, `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt` y el RSS, y pone al día las páginas a mano |
| `imagenes.mjs` | Las imágenes para compartir (`compartir.jpg` y `compartir-en.jpg`), el logo, los íconos y los posteos de la home (`assets/img/marca/`) |

- **Una nota nueva:** copiar `blog/cuanto-cuesta-una-pagina-web-en-argentina.html` con otro nombre (es la dirección),
  cambiar los datos y el texto y regenerar. El índice sale de los `<h2 id="…">`. Con `"borrador": true` no se publica. Si
  se actualiza una nota, cambiar también `actualizado`.
- **Notas de caso:** con `"proyecto": "<slug>"` la nota cuenta la web de un cliente. Se enlaza sola con su ficha, usa sus
  capturas (`{{home|…}}`, `{{celular|…}}`, `{{antes-despues|…}}`) y sale en el blog en «Webs por rubro, explicadas». Si no
  tiene `"contratado": true`, aclara arriba que es una propuesta y no el sitio oficial. Cómo se escriben:
  `.claude/skills/proyectos/references/nota.md`.
- **Notas de servicio:** con `"servicio": "<slug>"` (uno de los ocho de alrededor) la nota responde una búsqueda sobre
  ese servicio y lleva a su página. Sale en el blog en «Google, redes y WhatsApp» y en la página del servicio, en «Del
  blog». Pasa por la misma revisión que las de caso, más: sin promesas, sin precios nuestros, sin casos de clientes y sin
  copiar la página del servicio. Las escribe `/blog-servicios`, una por día, rotando los servicios.
- **En las páginas a mano** (`index.html`, `rubros/`, `legal/`), lo que está entre `<!-- marco:x -->` y `<!-- /marco:x -->`
  lo escribe el generador. Lo que está entre `<!-- solo-es -->` no pasa a inglés.
- **El plan mensual:** la fuente es el Plan de venta del admin (`mana-admin`, `src/plan-venta.js`); si cambia allá, cambia
  `PLANES` acá. En el sitio **no van** precios, cantidades de posteos y reels ni el plan sin redes. Cada vez que se nombra el
  agente por WhatsApp se aclara que depende de que Meta apruebe el número (`AGENTE_DONDE`). La web va «incluida», nunca
  «gratis», y no se prometen clientes ni el primer lugar en Google.
- **Una búsqueda por página:** cada página apunta a una sola, en el título, la descripción y el H1. Al generar se avisa si un
  título pasa los 60 caracteres, si una descripción queda fuera de 110–155 o si alguna se repite.
- **Direcciones en inglés:** `slugEn` de cada servicio y `RUTAS_EN`. De ahí salen el botón ES/EN, los hreflang, el sitemap y la
  lista de `middleware.js` (entre `// rutas:inicio` y `// rutas:fin`, la escribe el generador).
- **La web primero, y lo que la rodea:** los servicios con `grupo: 'alrededor'` (perfil de Google, SEO local, anuncios,
  redes, contenido, videos, reseñas y agente de IA) tienen su página, su ilustración (`mockup`) y su paso en el recorrido (`etapa`). La tienda
  online es de la web pero también lleva ilustración y etapa («Te compran»). Para sumar uno: una entrada en `SERVICIOS`,
  su página en `PAGINAS` y en `PAGINAS_EN` y, si es un dibujo nuevo, su caso en `maqueta()` de `alrededor.mjs`. En el formulario
  (`hablemos.js`) `hablemos` es la clave del servicio: abre con «Otra cosa» y ese servicio marcado. Radar todavía no
  guarda esas claves: viajan al principio del mensaje («Servicios: …»).
- El blog y las páginas legales están solo en español: ahí el botón EN lleva a `/en/`.
- La dirección oficial es `https://www.manaestudio.ar` (`SITIO` en `datos.mjs`): de ahí salen canonical, hreflang y sitemap.

## Contacto

`contacto.js` va en todas las páginas, antes de `hablemos.js` y de `micro.js`. Arma el botón flotante (WhatsApp, mensaje
directo de Instagram y el formulario) y el menú del celular. El mensaje de WhatsApp dice qué estaba mirando la persona
(`data-wa` en el `<body>` lo cambia). El número, el email y el Instagram están en `contacto.js`, en `datos.mjs` y escritos
en `index.html`, `legal/` y `hablemos.js`: si cambia uno, buscarlo en todo el repo.

## El hero y "Qué hacemos"

- **Hero**: ocupa toda la pantalla, con el encabezado encima. Atrás corre una pared de capturas de nuestros sitios
  (Ribbly, Florencia Passini, Bramanti) en tono azul; en pantallas verticales usa las capturas de celular. Solo se
  mueve mientras se ve, y se queda quieta con "reducir movimiento" o con el formulario abierto. Mientras el hero está
  debajo, el encabezado es transparente con letras blancas (`on-dark` en `hero.js`); después vuelve a ser el de siempre.
  El título, el texto y los tres datos de abajo se cambian en `portadaHome()` de `herramientas/sitio/home.mjs`, en los dos
  idiomas; el número de proyectos lo pone `generar.mjs`.
- **Proyectos**: los destacados, uno por vez y enteros: la primera pantalla en una ventana de compu y el
  celular adelante, cada captura con su proporción (sin recortes). A la izquierda, la lista con el nombre y el rubro;
  el abierto muestra su resumen y una línea que marca cuánto falta para pasar al siguiente. Se elige con un clic, con
  las flechas o dejando el mouse sobre un nombre, y espera mientras el mouse o el foco están adentro. Son los proyectos
  con `"home": true` en `proyectos/proyectos.json` (usa `capturas.home` y la primera de `capturas.movil`), y los escribe
  `generar.mjs` entre `<!-- proyectos:destacados -->` y `<!-- /proyectos:destacados -->`. Debajo de la lista, "Ver los N
  proyectos" lleva a `/proyectos/`; el número (`data-proyectos-total`) también lo pone `generar.mjs`.

## Proyectos: el archivo y las fichas

`/proyectos/` es la grilla de todo lo que hicimos: los destacados van en una tarjeta ancha (dos columnas) y el más
nuevo de la semana lleva el cartel "Destacado de la semana". Van todos como clientes y las plantillas no entran (se ven
en `/rubros/`). Cada tarjeta abre `/proyectos/<slug>/`, la ficha: qué es, la web en computadora y en el celular, **el
cliente, cómo estaba, qué le faltaba y qué resolvimos**, un recorrido por la página entera (en computadora baja sola
mientras se lee el texto de al lado) y, si hay captura de la web vieja, el antes y después.

Todo sale de `proyectos/proyectos.json` (los campos están en
`.claude/skills/proyectos/references/ficha.md`). Las páginas son HTML estático: después de tocar el JSON, se
regeneran con

```bash
node herramientas/proyectos/generar.mjs
```

| Script | Qué hace |
| --- | --- |
| `nuevos.mjs [--json]` | Lista los clientes terminados que faltan en el archivo, los proyectos sin nota de blog y los que están a un paso. Sale del cerebro (se busca solo, o en la variable `MANA_CEREBRO`) y de GitHub |
| `capturar.mjs <slug> <url> [--antes <url>]` | Saca la home, la página entera y el celular (y la web vieja, con `--antes`) a `assets/img/proyectos/<slug>/`, en WebP. Usa el Chrome instalado; la primera vez, `npm install --prefix herramientas/proyectos` |
| `generar.mjs` | Arma `/proyectos/`, las fichas y el carrusel de la home; borra las fichas de proyectos que ya no están |
| `capturar.mjs <slug> <url> --solo secciones,paginas` | Para redes: cada sección grande de la home y hasta 4 páginas del menú, en `redes/<slug>/` |
| `redes.mjs [slug ...]` | Lo mismo para todos los proyectos (o los que se pasen), de a 3 |
| `posteos.mjs [slug ...]` | Arma los posteos de Instagram (1080×1350) en la marca de Maná, en `redes/<slug>/posteos/` |
| `posteos-servicios.mjs` | Los posteos de los servicios que rodean a la web (1080×1350), con las ilustraciones del sitio y el texto de `/servicios/`, en `redes/servicios/`. Los textos para Instagram están en `redes/servicios/textos.md` |
| `plan-mensual.mjs [serie ...]` | Las imágenes del plan mensual: ocho series con 5 posteos (1080×1350) y 5 historias (1080×1920) cada una (el plan completo lleva 10 informativas y su portada, para una destacada del perfil), en `redes/servicios/plan-*/`, y sus textos en `redes/servicios/textos-plan-mensual.md`. Los textos se cambian en el mismo archivo; las maquetas están en `plan-mensual-maquetas.mjs` |

`redes/` es material para la community manager: no se publica en el sitio (`.vercelignore`, `.assetsignore`).

- **Ocultar un proyecto** sin borrarlo: `"visible": false`. **Que no vuelva a salir como nuevo** un repo que no es una
  web: su nombre en `ignorar`.
- **La skill `/proyectos`** (en Claude Code, desde este repo) hace todo: busca los clientes terminados (repo en la org,
  demo publicada y sin descartar en el cerebro), saca las capturas, escribe la ficha y la nota de blog sin inventar nada,
  regenera y publica directo en `main`. Publica dos clientes por corrida como mucho.
- **`notasDesde`** en `proyectos.json`: desde qué fecha los proyectos llevan nota. Los anteriores no la necesitan.

## Rubros de la home: los que trabajamos

La sección **Rubros** de la home lista, a mano en `index.html`, los rubros que trabajamos según el cerebro
(`Mana-Estudio/cerebro`, `Maná/04 Clientes/`): Arquitectura, Jurídico, Arte, Regalos digitales, Construcción, Energía
solar, Automoción, Odontología, Inmobiliaria, Logística, Gastronomía y Software. Cada uno lleva qué necesita la web (de
su documento de funcionalidades) y hasta dos **referencias**: webs nuestras que se pueden recorrer, con la captura de
su ficha de `/proyectos/`. La skill `/proyectos` suma un rubro cuando entra la primera web de uno nuevo.

- Para sumar un rubro: otro `.rbx-item` con su color (`--rb-c`) y `data-rubro-keys` con las claves de Radar que le
  corresponden (por ejemplo `legal` para jurídico). Si Radar tiene diseños de ese rubro, aparece solo el link "Ver N
  diseños del rubro"; si no responde, la lista queda igual.
- Para sumar una referencia: otro `<li>` en su `.rbx-refs`, con una captura de 1200×750 en `assets/img/proyectos/`.

## Inglés

El sitio está en español (`/`) y en inglés (`/en/`): `/en/`, `/en/rubros/`, `/en/rubros/<rubro>`, `/en/proyectos/` y cada
ficha, `/en/services/` y cada servicio, `/en/monthly-plan/` y `/en/dental-website-design/`. Las páginas legales y el blog
están solo en español.

- **No dicen lo mismo.** En español se vende el plan; en inglés, el estudio de diseño web de Argentina que trabaja a distancia,
  porque el plan es solo para negocios de Argentina.

- **Las páginas en español son la fuente.** `en/` se genera: después de tocar `index.html`, `rubros/index.html` o
  `rubros/rubro.html`, correr `node scripts/traducir.mjs`. Traduce con `i18n/en.json` (texto en español → inglés) y avisa
  qué textos nuevos no tienen traducción (quedan en español hasta que se suman ahí). Nunca editar `en/` a mano.
- **Proyectos.** `generar.mjs` arma `/proyectos/` y `/en/proyectos/` en la misma pasada, y el carrusel de las dos homes
  (`traducir.mjs` no lo toca). Los textos en inglés de cada ficha van en su bloque `"en"` de `proyectos.json` (ver
  `.claude/skills/proyectos/references/ficha.md`); si falta, sale en español y `generar.mjs` lo avisa.
- **Los textos de los scripts** (Hablemos, el aviso de cookies, el visor de diseños, los rubros) están en cada archivo como
  `L('español', 'English')`. `assets/js/i18n.js` dice en qué idioma está la página (por `<html lang>`), arma los links
  (`path('/rubros/')` → `/en/rubros/`) y tiene los nombres de rubros y categorías de Radar en inglés: un rubro o una
  categoría nueva en Radar sale en español hasta que se agrega ahí.
- **Según desde dónde te conectes.** `middleware.js` (Vercel) manda a `/en/…` a quien entra a una página en español desde
  fuera de los países de habla hispana (`x-vercel-ip-country`). No lo hace si ya eligió idioma con el botón ES/EN (cookie
  `mana_lang`, un año), si el link es para un cliente (`?para=`), si es un buscador, un asistente de IA o una vista previa
  de link, o si no se sabe el país. Una dirección `/en/` nunca vuelve a español.
- En inglés, los diseños de ejemplo usan un negocio de EE. UU. (`pais=US`) si el link no dice otro país, y el formulario
  arranca con EE. UU. como país. Los diseños de Radar en sí siguen en su idioma (en general, español).

## Rubros: los diseños de Radar, solos

`/rubros/` y cada `/rubros/<rubro>` se arman con las plantillas que están cargadas y
activas ("Usarla en las demos") en [Radar Panel](https://github.com/Damsh-bit/radar-panel). No hay nada que tocar acá:
una plantilla nueva aparece al minuto, en su rubro, y un rubro aparece apenas tiene una. `rubro.html` es un solo archivo para
todos: el título, la descripción, el canonical y los hreflang de cada rubro los pone `rubro.js`. Radar las publica en
`GET https://radar-panel-sandy.vercel.app/api/plantillas` (ver "Vitrina en Maná" en su README).

- `/rubros/` lista los rubros. En computadora, al pasar el mouse sale un abanico con tres de sus diseños
  reales: el del frente se mueve y se recorre solo, los de los costados quedan quietos. En el celular, miniaturas
  dibujadas en los colores de cada diseño.
- Cada vista previa es el sitio entero, así que se cargan de a dos, corren su entrada y se congelan (sin cuadros ni
  animaciones) hasta que se les pasa el mouse; las chicas van a 30 cuadros por segundo y con el 3D a 1x. Con el visor
  abierto, todo lo de atrás queda congelado y sin dibujarse (`bridge` y `createPreview` en `vitrina.js`).
- `/rubros/<rubro>` muestra cada diseño **en vivo** (la página real, achicada) y lo abre a pantalla completa, en
  computadora o en celular. Se adapta con el mismo `adaptarPlantilla` de las demos de Radar, con un negocio de ejemplo.
  Los botones de WhatsApp, llamar y email no llaman a nadie: avisan qué harían en la web del cliente (y muestran el
  mensaje que se armó).

### El link para un cliente

`https://www.manaestudio.ar/rubros/<rubro>` con, si se quiere:

| Parámetro | Qué hace | Ejemplo |
| --- | --- | --- |
| `para` | Su nombre en el título y en cada diseño (sin reseñas de ejemplo) | `?para=Estudio%20Pérez` |
| `pais` | Precios, moneda y palabras de su país: `AR` (por defecto), `ES`, `MX`, `US`, `CA` | `&pais=ES` |
| `color` | Los diseños pasan al color de su marca (hex, sin `#`) | `&color=2a6f97` |
| `ver` | Abre directo un diseño (el id de la plantilla) | `&ver=pl-arquitectura-estudio` |

Las claves de rubro son las de Radar (`lib/config.js`): `arquitectura`, `construccion`, `salud`, etc. Un link con
`para` no se indexa.

## Hablemos: el formulario de contacto

Todo lo que lleva a `#contacto` (el botón "Hablemos" de arriba, "Contanos tu proyecto", "Escribinos", "Quiero esta" en el
visor de diseños) abre un popup de cinco pasos en vez de bajar a la sección: **proyecto** (qué tipo de web), **negocio**
(empresa, rubro, dónde está y su web), **objetivos** (lo principal y qué funciones quiere), **alcance** (presupuesto
orientativo en USD, para cuándo y qué contenido ya tiene) y **contacto** (nombre, por dónde prefiere que le escriban,
WhatsApp o teléfono, email y un mensaje). Después, un resumen para revisar y editar, y el envío.

- Cada consulta llega a [Radar Panel](https://github.com/Damsh-bit/radar-panel) como un **referido de Maná**
  (`POST /api/referidos`, ver "Referidos de Maná" en su README): aparece en la pestaña "Referidos de Maná" de Seguimiento y
  como próximo paso en Hoy. Las opciones del formulario usan las claves de `lib/referidos.js` de Radar: si se suma una
  opción acá, va también allá.
- **Si Radar no la recibe** (caído, pausado o sin permiso para el dominio), la última pantalla ofrece mandar la misma
  consulta por WhatsApp o por email, ya escrita. Solo un error 400 (un dato mal) vuelve al formulario. Para que Radar
  reciba desde `www.manaestudio.ar`, ese dominio va en su variable `MANA_ORIGENES`.
- Toma el contexto de la página: en `/rubros/<rubro>` el rubro ya viene elegido, el diseño que se estaba mirando (`ver`) y
  el link para un cliente (`para` y `pais`) completan la empresa y el país, y viajan con la consulta.
- **El plan mensual** (`plan`) es una opción solo de acá: Radar no conoce esa clave, así que viaja como `nose`, con «Plan
  mensual» al principio del mensaje y el presupuesto en «Prefiero charlarlo». No pide presupuesto, porque el plan tiene su precio.
- `data-hablemos="<proyecto>"` en un link abre el formulario con ese tipo de proyecto elegido (los de Servicios lo usan), y
  `/#hablemos` lo abre al cargar.
- Si en el aviso de cookies se aceptaron las "preferencias", lo respondido se guarda en el navegador hasta enviarlo:
  cerrar no pierde nada y al volver sigue donde quedó. Con "solo lo necesario", no se guarda.
- Para enviar hay que marcar la casilla de la política de privacidad (no se guarda en el borrador). Viaja
  `privacidad: { acepta, version }` y Radar rechaza la consulta sin ella; la versión es `PRIVACIDAD` en `hablemos.js`.
- Contra robots: un campo trampa y un tiempo mínimo; Radar además limita los envíos por conexión.

## Microinteracciones

`micro.js` y el final de `styles.css`: el menú hace rodar sus letras, los botones brillan al pasar y sueltan chispas al
tocarlos, las etiquetas de sección se decodifican al aparecer, las tarjetas de proyectos se inclinan hacia el mouse con un
reflejo, los retratos tienen profundidad, "Hablemos." se agranda letra por letra bajo el puntero, el cursor saluda sobre lo
que abre el formulario, el encabezado se achica al bajar y el logo del pie se sacude. Con "reducir movimiento" no corre
nada, y lo que sigue al mouse solo corre con mouse.

## Medición (Google)

- **Search Console:** propiedad de dominio `manaestudio.ar`, verificada por DNS (Cloudflare), con `https://www.manaestudio.ar/sitemap.xml`.
- **Google Analytics:** propiedad `manaestudio.ar` (cuenta "Stack Mana"), ID `G-MGFPZB2CT9`, en `assets/js/medir.js`. Se carga solo
  si la persona acepta la analítica en el aviso de cookies, y solo en manaestudio.ar (ni en local ni en las vistas previas).
- **Eventos:** `generate_lead` (consulta enviada por Hablemos), `abrir_formulario`, `clic_whatsapp`, `clic_email`,
  `clic_instagram`; los clics llevan `lugar` (botón flotante, menú, formulario, pie…) y los del formulario, `proyecto`.
- **No prender** en Analytics "Clics de salida" ni "Interacciones con formularios": los links de WhatsApp y email que arman
  Hablemos y el botón de arrepentimiento llevan nombre, email o DNI en la dirección, y Google los recibiría.

## Legal (Argentina)

Páginas en `/legal/`, enlazadas desde el pie de todas las páginas junto con la leyenda de la AAIP (Resolución AAIP 14/2018):

| Página | Qué cubre |
| --- | --- |
| `/legal/aviso-legal/` | Titular, atención de consultas y reclamos (Disposición 954/2025, art. 6), uso del sitio, propiedad intelectual, consumidores, ley y jurisdicción |
| `/legal/privacidad/` | Ley 25.326: responsable, datos, finalidad, consentimiento, proveedores, transferencia a Brasil/EE. UU., plazos, derechos |
| `/legal/cookies/` | Lo que se guarda en el navegador (la cookie del idioma y, si se aceptan, las de Google Analytics) y el panel para cambiar la elección |
| `/legal/arrepentimiento/` | Botón de arrepentimiento y de baja (Disposición 954/2025): arma la solicitud con un código y la manda por email o WhatsApp |

- **Aviso de cookies** (`legal.js`): sale una vez por navegador (y de nuevo al año). "Solo lo necesario" o "Aceptar";
  lo opcional es el borrador de Hablemos (`preferencias`) y Google Analytics (`analitica`). "Preferencias de cookies", en el pie, lo vuelve a abrir. Si se suma algo
  que guarde datos o mida visitas, va en la tabla de `/legal/cookies/`, con su categoría en `OPTIONAL` y subiendo
  `VERSION` en `legal.js`, y no se activa hasta que lo acepten (`window.ManaConsent.allows('categoria')`).
- **Datos del titular (falta completar)**: el nombre y apellido o razón social, el CUIT y el domicilio legal van en
  `legal/aviso-legal/`, `legal/privacidad/` (buscar «Completar:») y en el resumen de `hablemos.js`.
- **Si cambia la política de privacidad**: fecha y versión en la página, y `PRIVACIDAD` en `hablemos.js`.
- Fuera del sitio: registrar la base "Consultas y clientes de Maná" en el Registro Nacional de Bases de Datos (AAIP) y,
  si corresponde, poner el QR de Data Fiscal de ARCA (formulario 960/D) en el pie.

## Local

```bash
python -m http.server 5173
```

Sin la regla de Vercel, un rubro se abre en `/rubros/rubro.html?r=<rubro>` (los links del sitio ya lo hacen solos en
localhost).

## Deploy

Vercel, como sitio estático (sin framework ni build command): cada push a `main` de
`Mana-Estudio/mana` publica en https://www.manaestudio.ar. Lo que no se publica está en `.vercelignore`.
