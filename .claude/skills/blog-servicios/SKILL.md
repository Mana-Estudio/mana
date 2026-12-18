---
name: blog-servicios
description: Escribe y publica en el blog de Maná una nota por día sobre los ocho servicios de alrededor de la web (perfil de negocio en Google, SEO local, anuncios en Google y Meta, gestión de redes sociales, contenido para redes, videos para redes y webs, reseñas de Google y agente de IA para WhatsApp y web), rotándolos, para traer gente desde Google a /servicios/. Elige una búsqueda real que todavía no tenga nota, escribe una guía útil (general o aplicada a un rubro que trabajamos), regenera el sitio y lo publica directo en main. Usala con /blog-servicios, en la corrida diaria programada, y cuando pidan una nota sobre alguno de esos servicios, aunque no diga "skill".
---

# /blog-servicios: una nota por día sobre lo que rodea a la web

Las notas de `/proyectos` cuentan webs de clientes. Estas responden lo que busca en Google alguien que tiene un negocio y
quiere ordenar su ficha de Google, sus redes, su contenido, sus videos o su WhatsApp, y lo llevan a la página del
servicio. **Una nota por corrida.** Es mejor una nota buena por día que varias parecidas.

Todo se corre desde la raíz del repo `mana`. Cada nota es un archivo en `herramientas/sitio/blog/` con
`"servicio": "<slug>"` en sus datos: así `generar.mjs` la revisa, la pone en el blog en «Google, redes y WhatsApp» y la
enlaza desde `/servicios/<slug>/` (en «Del blog»).

## 0. Preparar

Se trabaja en una copia aparte, así no se mezcla con lo que haya a medio hacer en la carpeta principal. El remoto bueno
es el de `Mana-Estudio/mana`, que no siempre se llama `origin`:

```
R=$(git remote -v | awk '/Mana-Estudio\/mana/ {print $1; exit}')
git fetch "$R"
```

- **Si ya estás en `.claude/worktrees/blog-servicios`** (la tarea programada corre ahí): mirá `git status`. Limpia:
  `git checkout --detach "$R/main"`. Si `git status` lista archivos pero `git diff --ignore-cr-at-eol --stat` no muestra
  nada, son finales de línea: `git checkout -- .` y está limpia. Con cambios de verdad: es una corrida que se cortó;
  terminala (o descartala si la nota quedó a medias) antes de empezar otra.
- Si no: `git worktree add --detach .claude/worktrees/blog-servicios "$R/main"` y `cd` ahí. Si ya existe, entrá y hacé
  lo del punto anterior.
- Después de actualizar, **releé este archivo**: puede haber cambiado en `main`.

## 1. Qué toca hoy

```
node herramientas/sitio/turno.mjs --json
```

Devuelve el servicio que toca (el que tiene menos notas; si empatan, el que sigue al de la última), el ángulo
(`general` o `rubro`, se alternan en cada servicio), las semillas para buscar, las notas que ya tiene ese servicio y,
si el ángulo es `rubro`, los rubros que trabajamos con sus notas de caso.

- **Sale con código 3** si ya hay una nota de servicio con la fecha de hoy: terminá ahí, una línea, sin commit.
- Si te piden un servicio puntual: `--servicio <slug>`.

## 2. Elegir la búsqueda

```
node herramientas/sitio/busquedas.mjs --tal-cual "perfil de google" "reseñas en google" ...
```

Usá las `semillas` del turno y probá variantes (con "cómo", "qué es", "para negocios", "gratis", "costo"). Para el
ángulo `rubro`, elegí uno de los primeros rubros de la lista (los que más proyectos tienen) que todavía no tenga nota de
este servicio, y probá el servicio con el rubro: `"google maps constructora"`, `"instagram para arquitectos"`,
`"reels para inmobiliarias"`, `"whatsapp para estudio de arquitectura"`.

Elegí **una** búsqueda que:

- La escriba **el dueño o el encargado de un negocio** que quiere resolver eso, no un usuario común (fuera "perfil de
  google scholar", "google play juegos", "reseñas en google comprar").
- No sea la de la página del servicio (`busquedaDeLaPagina` del turno) ni la de otra nota: el generador frena las
  repetidas, y dos notas por lo mismo se pisan en Google.
- Tenga una respuesta que podamos dar bien y con fuentes. Las que piden algo que no hacemos o que no se puede prometer
  («comprar reseñas», «salir primero en Google») no van.
- Si Google no completa nada para el rubro, sirve una pregunta concreta que alguien de ese rubro se haría
  («qué fotos subir a la ficha de Google de una constructora»).

**Si no queda ninguna búsqueda con ángulo propio** para ese servicio, probá con el siguiente de `cuantasPorServicio`
(`--servicio <slug>`). Si no queda para ninguno, no se escribe nada: terminá y avisalo en el resumen.

La dirección (el nombre del archivo) es la búsqueda con guiones, corta, sin año: `que-es-google-business-profile.html`.

## 3. Juntar los datos

Lo que se afirma tiene que poder señalarse. Antes de escribir:

- **Cómo funciona la plataforma, hoy:** cada dato concreto (límites de caracteres, cómo se verifica una ficha, qué se
  puede automatizar en WhatsApp, cuánto cobra Meta por conversación, duración de un reel, qué se puede publicar) se
  comprueba en la **ayuda oficial** con una búsqueda o abriendo la página, y se enlaza: `support.google.com/business`,
  `business.whatsapp.com`, `developers.facebook.com/docs/whatsapp`, `help.instagram.com`, `facebook.com/business/help`,
  `support.tiktok.com`, `support.google.com/youtube`. Si no lo encontrás en una fuente oficial, no lo pongas.
- **Ninguna estadística sin fuente** («el 80 % de las personas…»). Si vale la pena citar un número, va con su fuente,
  enlazada, y el año del estudio.
- **Lo que dice nuestra página del servicio** (`herramientas/sitio/servicios.mjs`, la entrada del slug): qué incluye y
  cómo trabajamos. La nota no lo repite (el generador frena si copia más del 4 %); lo usa para no contradecirlo.
- **Ángulo `rubro`:** del cerebro (`Mana-Estudio/cerebro`, usá la skill `cerebro-mana` si está; si no, un clon local o
  `git clone --depth 1` en una carpeta temporal), solo `Maná/04 Clientes/<Rubro>/01 Funcionalidades <rubro>.md`: quién
  es el cliente de ese rubro, qué mira antes de contratar y qué le preguntan. No leas los clientes uno por uno.

## 4. Escribir la nota

Archivo nuevo en `herramientas/sitio/blog/<busqueda-con-guiones>.html`. Arriba, los datos en un comentario JSON (copiá
la forma de una nota que ya exista); abajo, el HTML.

| Campo | Qué va |
| --- | --- |
| `servicio` | El slug: `perfil-de-google`, `seo-local`, `anuncios-en-google-y-meta`, `redes-sociales`, `contenido-para-redes`, `videos`, `resenas-de-google` o `bots-de-whatsapp` |
| `rubro` | Solo en el ángulo `rubro`: el nombre como en `proyectos.json` («Construcción», «Arquitectura») |
| `busqueda` | La búsqueda elegida, como la escribe la gente |
| `titulo` | Para Google: la búsqueda y qué se va a encontrar. Hasta 60 caracteres, termina en `\| Maná` |
| `h1` | El título de la página. Tiene la búsqueda y puede ser más largo |
| `descripcion` | Entre 110 y 155 caracteres: qué responde y qué se lleva el lector |
| `bajada` | Una o dos oraciones debajo del título |
| `fecha` | Hoy (hora de Argentina). Si después se cambia algo de fondo, `actualizado` |
| `tema` | El `tema` del turno («Perfil de Google», «Redes sociales», «Videos»…) |
| `cta` | El cierre de la página: una pregunta para quien leyó («¿Ordenamos tu ficha de Google?») |
| `faq` | De 3 a 5 preguntas con su respuesta, de las que se hace alguien con ese problema |

`hablemos` (con qué arranca el formulario) y el texto del WhatsApp del cierre salen solos del servicio.

**El texto:** entre 650 y 1.500 palabras. Esta estructura funciona, sin repetirla igual en todas:

1. **La respuesta corta** (`<div class="bl-corta"><p class="mono">La respuesta corta</p><p>…</p></div>`): dos o tres
   oraciones que contestan la búsqueda. Es lo que levantan Google y las IAs. La búsqueda tiene que estar en las primeras
   120 palabras.
2. Qué es o por qué importa, en concreto (para el ángulo `rubro`: por qué en ese rubro, con lo que mira su cliente).
3. El paso a paso o la lista de lo que hay que hacer, con lo que dice la ayuda oficial. Una tabla ayuda.
4. Los errores comunes y cómo evitarlos.
5. **Algo que el lector pueda hacer hoy**, solo, sin contratar a nadie: una lista para revisar lo suyo.
6. Cuándo conviene que lo haga alguien más: ahí, una vez y sin vender de más, el link a `/servicios/<slug>/`.

Cada `<h2>` lleva su `id` y dice algo por sí solo (mínimo cuatro). Sin `<h1>` en el texto: sale del campo `h1`.

**Links:** a la página del servicio (`/servicios/<slug>/`, obligatorio), a otra nota del blog (obligatorio: una del
mismo servicio si hay, o en el ángulo `rubro` una nota de caso de ese rubro, que está en `rubros[].notasDeCaso`) y a la
fuente oficial de cada dato. El texto del link dice a dónde lleva; nunca «acá» ni «ver más». Los externos con
`target="_blank" rel="noopener"`.

**Cómo se escribe** (las «Pautas de contenido» del cerebro, resumidas):

- Rioplatense con voseo (tenés, mirá, fijate), frases cortas, sin relleno. Le habla al dueño del negocio.
- **Le sirve aunque nunca nos contrate.** El servicio es la salida para quien no quiere hacerlo solo, no el tema.
- **Nada de frases vacías** («presencia digital», «potenciá tu marca», «hoy en día», «en la era digital»): cada frase dice
  qué hacer, dónde, cuánto tarda o qué cambia.
- **Sin promesas:** nadie puede garantizar salir primero en Google, más seguidores, ventas ni viralidad. Se dice qué
  depende de vos y qué no.
- **Sin precios nuestros** (no se publican). Los de las plataformas (por ejemplo, lo que cobra Meta por mensaje) van con
  su fuente y su fecha.
- **Sin casos inventados:** no hay clientes de estos servicios publicados, así que nada de «a un cliente le hicimos…»,
  «nuestros clientes», resultados ni testimonios. Una web de `/proyectos/` se puede nombrar como ejemplo de una web del
  rubro, pero nunca como si le hubiéramos hecho este servicio.
- **Sin datos privados ni lenguaje interno** (prospecto, auditoría, gancho, prioridad). El repo es público: tampoco en
  los commits.
- Rubros regulados (salud, abogados): sin promesas ni superlativos; si la plataforma tiene reglas para ellos (las reseñas
  de salud, por ejemplo), se dicen.

## 5. Generar y revisar

```
node herramientas/generar.mjs
```

Revisa todas las notas y, si están bien, arma el blog, las páginas de servicio, el RSS, el sitemap y `llms.txt`. Si una
nota no pasa, dice qué corregir y no toca nada. **Se corrige el texto, nunca la revisión.**

Pasar la revisión es el mínimo. Releé la nota como el dueño de un negocio: ¿aprendiste algo que no sabías?, ¿cada dato
tiene su fuente?, ¿lo podrías hacer con lo que dice? Si no, reescribila.

Después miralo de verdad: serví la carpeta (`npx --yes serve -l 5173 .` o el preview del entorno) y revisá la nota en
computadora y en celular (1440 y 390 px), `/blog/` y la página del servicio, que ahora la lista en «Del blog».

## 6. Publicar

Un push a `main` de `Mana-Estudio/mana` publica en https://www.manaestudio.ar (Vercel). Santiago pidió el 2026-12-18 que
estas notas se publiquen directo, como las de `/proyectos`.

1. `git add -A` y mirá `git status`: solo la nota nueva y las páginas que generó `generar.mjs` (`blog/`,
   `servicios/`, `sitemap.xml`, `llms.txt`, `index.html` y las que ponga al día). Nada del cerebro.
2. Commit: `Blog: suma la nota «<búsqueda>» (<servicio>)`, con la línea de coautoría que pida el entorno.
3. `git push "$R" HEAD:main`. Si lo rechaza porque alguien subió algo (la corrida de `/proyectos` corre a las 19):
   `git fetch "$R"`, `git rebase "$R/main"`, volvé a correr `generar.mjs`, commiteá lo que cambie y probá de nuevo.
   **Nunca** `--force`. Si el push queda frenado por permisos, dejá el commit y pasá el comando.
4. Esperá el deploy (uno o dos minutos) y comprobá en vivo que respondan 200 la nota y `/sitemap.xml`, y que el sitemap
   la nombre.
5. En la carpeta principal del repo, solo si está en `main` y sin cambios: `git merge --ff-only "$R/main"`.

Esta corrida no escribe en el cerebro: la nota y el commit ya quedan en el repo.

## 7. Avisar

Un resumen corto:

```
Publicado en manaestudio.ar: <h1> (<servicio>, <general o rubro>) · link a la nota
Búsqueda: "…" · otras que quedaron para próximas notas: "…", "…"
Para revisar: datos que no se pudieron confirmar, búsquedas agotadas, avisos del generador.
```

## Correrla sola todos los días

Corre como tarea programada en la app de Claude de la PC de Santiago, **«Publicar nota de servicios en el blog de
Maná»**, todos los días a la mañana, en la carpeta `.claude/worktrees/blog-servicios` del repo `mana`. Tiene que ser una
tarea local porque usa las credenciales de git de la máquina. Corre con la app abierta; si la PC estaba apagada, corre
al abrirla, y si corre dos veces el mismo día, `turno.mjs` la frena.
