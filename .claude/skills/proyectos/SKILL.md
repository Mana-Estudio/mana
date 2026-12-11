---
name: proyectos
description: Publica en el sitio de Maná cada cliente terminado de la org de GitHub Mana-Estudio, con su ficha en /proyectos/ y su nota de blog para posicionar en Google. Busca los clientes con repo en la org y demo publicada que todavía no están, saca las capturas, escribe la ficha (cómo estaba, qué le faltaba, qué resolvimos) y una nota que responde una búsqueda del rubro usando ese cliente de ejemplo, regenera el sitio y lo publica directo en main. Usala con /proyectos, en la corrida diaria programada, cuando se termina un cliente, y cada vez que alguien pida subir, actualizar o revisar los proyectos o el portfolio de Maná, escribir la nota de un cliente, sumar una web nueva al archivo o pregunte qué clientes faltan publicar, aunque no diga "skill".
---

# /proyectos: cada cliente terminado, publicado con su ficha y su nota

El archivo de proyectos (`/proyectos/`) se arma solo desde `proyectos/proyectos.json`, y el blog desde
`herramientas/sitio/blog/`. Esta skill busca los clientes terminados que faltan, junta el material de cada uno, escribe
su **ficha** y su **nota de blog** y los publica. Son dos cosas distintas:

- **La ficha** convence a quien ya nos está mirando: quién es el cliente, cómo estaba, qué le faltaba y qué resolvimos.
- **La nota** trae gente nueva desde Google: responde lo que busca una empresa del mismo rubro, con ese cliente de ejemplo.

Todo se corre desde la raíz del repo `mana`. Las herramientas están en `herramientas/proyectos/` (la sección
"Proyectos" del README del repo explica cada una).

## 0. Preparar

Se trabaja en una copia aparte del repo, así no se mezcla con lo que haya a medio hacer en la carpeta principal. El
remoto bueno es el de `Mana-Estudio/mana`, que no siempre se llama `origin` (en la PC de Damsh, `origin` es una copia
vieja):

```
R=$(git remote -v | awk '/Mana-Estudio\/mana/ {print $1; exit}')
git fetch "$R"
git worktree add --detach .claude/worktrees/publicar "$R/main"
cd .claude/worktrees/publicar
```

- Si `.claude/worktrees/publicar` ya existe, entrá y mirá `git status`. Limpia: `git checkout --detach "$R/main"`. Con
  cambios: es una corrida que se cortó; terminala desde ahí antes de empezar otra. Si `git status` lista archivos pero
  `git diff --stat` no muestra nada, son solo finales de línea: `git checkout -- .` y está limpia.
- Si no existe `herramientas/proyectos/node_modules`, `npm install --prefix herramientas/proyectos`
  (solo `playwright-core`: usa el Chrome o el Edge instalados, no baja navegadores).
- Si te piden un cambio puntual en una sesión normal, podés trabajar en la carpeta principal, sobre `main` al día.

## 1. Qué hay de nuevo

```
node herramientas/proyectos/nuevos.mjs --json
```

**Un cliente está terminado** cuando su repo está en la org, su demo responde y no está descartado. Lo decide
`nuevos.mjs` con la ficha de cada cliente en el cerebro (`repo:`, `demo:` y `etapa:`) y comprueba el repo con las
credenciales de git de la máquina. Si está `gh`, suma los repos de la org que el cerebro no nombra. Devuelve:

| Lista | Qué es | Qué se hace |
| --- | --- | --- |
| `nuevos` | Terminados y sin publicar | Ficha y nota |
| `sinNota` | Ya tienen ficha y les falta la nota | La nota |
| `casi` | Les falta un paso (subir el repo, publicar la demo) | Nada: van al resumen, con qué les falta |
| `descartados` | Siguen publicados y el cerebro los descartó | Nada: van al resumen, para que decidan |
| `avisos` | Lo que no se pudo comprobar | Al resumen |

- **Como mucho dos clientes por corrida**, primero los de `nuevos` y después los de `sinNota`. El resto queda para el día
  siguiente: es mejor una nota buena por día que ocho parecidas juntas, para quien lee y para Google.
- Si `nuevos` y `sinNota` están vacías, terminá ahí: una línea, sin commit y sin leer nada más.
- Si avisa que no encontró el cerebro, pará y decilo: sin él no se sabe qué está terminado ni descartado.
- Un repo que no es una web de un cliente (herramientas, librerías, el cerebro, pruebas) va a `ignorar` en
  `proyectos.json`, así no vuelve a salir. Anotalo en el resumen.
- **Las plantillas no van al archivo**: los diseños propios para vender por rubro (como la de abogados) ya se ven en
  `/rubros/`. `nuevos.mjs` ya saltea los repos que empiezan con `plantilla`; si aparece otra con otro nombre, va a
  `ignorar`.
- Un repo sin web que responda no está terminado: no se sube, aunque `gh` lo liste. No inventes una portada.

## 2. Juntar el contexto de cada web

Antes de escribir una sola línea de la ficha, leé las fuentes. En orden de valor:

1. **El cerebro**: `Maná/04 Clientes/<Rubro>/<Cliente>/` en `Mana-Estudio/cerebro` (privado). Si la skill
   `cerebro-mana` está disponible, usala. Si no, buscá un clon local; si no hay, `git clone --depth 1` del cerebro en
   una carpeta temporal (git usa las credenciales que ya tiene la máquina; nunca saques ni copies tokens). Lo que sirve:
   - `<Cliente>.md`: `demo:` y `dominio:` arriba, y "Qué es" en el resumen (de ahí sale `cliente`).
   - `Auditoría web.md`: "Puntos débiles" es "qué le faltaba" y "Su nueva web hecha por Maná" es "qué resolvimos".
     Pasalos a frases cortas, sin teléfonos, CIF, facturación ni nombres de personas.
   - `<Rubro>/01 Funcionalidades <rubro>.md`: qué vende el rubro y qué no puede faltar en su web (para la home, paso 4).
2. **El repo**: `README.md`, `CLAUDE.md`, `AGENTS.md`, `PLAN.md`, `PENDIENTES.md`, `docs/`. Un `PLAN.md` suele traer
   la auditoría ("qué le faltaba") y el plan ("qué resolvimos") casi listos.
3. **La web**: lo que guarda `capturar.mjs` en `herramientas/proyectos/.cache/<slug>.json` (títulos, menú, texto).
4. **La web vieja del cliente**, si la hay (ver el paso 3).

Si una fuente contradice a otra, gana la más reciente del cerebro. Si un dato no aparece en ninguna, no va.

## 3. Capturas

```
node herramientas/proyectos/capturar.mjs <slug> <url-de-la-web> [--antes <url-de-la-web-vieja>]
```

Deja en `assets/img/proyectos/<slug>/` `home.webp` (1440×900), `completa.webp` (la página entera) y `movil.webp`
(390×844), y con `--antes`, `antes-home.webp` y `antes-completa.webp`. Oculta avisos de cookies y chats.

**El antes.** Si el dominio del cliente todavía muestra su web vieja, usalo. Si ya muestra la nuestra u otra nueva,
buscá una copia en el Internet Archive: `https://archive.org/wayback/available?url=<dominio>&timestamp=<AAAAMMDD>`
da la más cercana a una fecha; usá la anterior a nuestro trabajo, con `if_` después del número para que no salga la
barra del archivo (`https://web.archive.org/web/20250505053331if_/https://www.ejemplo.com/`). Con `--solo nada` se
saca solo el antes.

**Miralas siempre** (abrí los `.webp` con Read) antes de usarlas. Se descartan y se vuelven a sacar, o se borran, si:
están en blanco o a medio cargar, las tapa un cartel (cookies, edad, mantenimiento), el Archive las rompió (sin logo,
sin estilos, sin la foto principal) o muestran datos de prueba vergonzosos. Un antes roto no se usa: queda solo el
texto de "Cómo estaba" con el link a la web.

**Material para redes** (la corrida diaria no lo hace). Cuando una web la cierra Santiago o Damián, además de las capturas
de la ficha se sacan las de redes y se arman sus posteos de Instagram:

```
node herramientas/proyectos/capturar.mjs <slug> <url-de-la-web> --solo secciones,paginas
node herramientas/proyectos/posteos.mjs <slug>
```

El primero deja en `redes/<slug>/secciones/` cada sección grande de la home (después del hero) y en
`redes/<slug>/paginas/` la primera pantalla de hasta 4 páginas del menú. El segundo arma en `redes/<slug>/posteos/`
los posteos de 1080×1350 en la marca de Maná: portada (compu y celular), inicio, celular, antes y ahora (si hay
antes), hasta 6 secciones y 3 páginas. `node herramientas/proyectos/redes.mjs` saca las capturas de todos los
proyectos de una vez. `redes/` no se publica en el sitio (está en `.vercelignore` y `.assetsignore`). Miralos igual
que las capturas: una sección vacía, cortada o tapada por un cartel se borra de `redes/<slug>/secciones/` y se vuelve
a correr `posteos.mjs`. Después se suben al banco de posteos del admin (admin.manaestudio.ar › Marca › Banco de
posteos), que es donde la community manager busca todo el material:

```
npm --prefix ../mana-admin run banco -- <slug>
```

Sube solo lo nuevo o lo que cambió y liga el grupo al cliente del admin con el mismo nombre (si no existe, queda sin
cliente y se liga desde «Editar» en el banco). Los posteos ya no van al artifact del manual de marca: el manual
también vive en el admin.

Para que la tarjeta de la home no tenga una mala primera impresión, el `home` de la ficha puede ser una captura más
cuidada que ya exista en `assets/img/proyectos/` (por ejemplo `ribbly-1.webp`).

## 4. Escribir la ficha

Agregá cada proyecto **al principio** de `proyectos` en `proyectos/proyectos.json` (el orden del archivo es el orden
de la grilla: lo nuevo arriba). Los campos, qué va en cada uno y cómo escribirlo están en
[references/ficha.md](references/ficha.md): leelo antes de escribir la primera.

Lo esencial:

- **En la ficha, todos van como clientes.** No se pone `estado` (sin él, la ficha dice "Cliente") y ningún texto dice
  "propuesta", "demo" ni "prospecto": el resumen arranca por lo que es ("Web para…", "Web nueva para…").
  La nota de blog es al revés: si la empresa no nos contrató, dice que es una propuesta (paso 5). En esas fichas el
  generador saca solo la línea «Estado: Cliente», para que las dos páginas no se contradigan.
- `fecha`: hoy. `destacado`: la mejor web de la semana (tarjeta ancha y el cartel "Destacado de la semana"); como
  mucho una por semana (mirá si ya hay una de los últimos 7 días), y que sea la más linda, no la más grande.
- `home: true` solo si está entre las más lindas de todo el archivo: entra al carrusel de la home. La home tiene que
  quedar con 4 a 6; si sumás una, sacale `home` a la más floja.
- **Nada inventado.** Cada problema y cada solución tiene que poder señalarse en una fuente (el cerebro, el `PLAN.md`,
  la captura del antes). Si no hay material para "qué le faltaba", se omite el campo: la ficha se arma igual.
- Una web con `noindex` se publica igual (todas las nuestras lo tienen mientras están en revisión), pero si el cerebro
  dice que no se muestre, o que el cliente pidió reserva, va con `"visible": false`.

**En inglés también.** El sitio tiene versión en inglés (`/en/proyectos/`): cada proyecto nuevo lleva su bloque `"en"`
con los mismos textos traducidos (ver "En inglés" en [references/ficha.md](references/ficha.md)). Si falta, la ficha en
inglés sale en español y `generar.mjs` lo avisa al final: no lo dejes así.

Al terminar, `actualizado` (arriba del archivo) va con la fecha de hoy.

**Rubros de la home.** La sección Rubros de `index.html` lista, a mano, los rubros que trabajamos, con hasta dos
referencias cada uno (un `.rbx-item`, como los que ya están). Si la web nueva es de un rubro que todavía no está,
sumalo: el nombre del cerebro, una frase de qué necesita la web y cuatro etiquetas sacadas de su `01 Funcionalidades`,
un color (`--rb-c`) distinto de los demás y la referencia con la captura `home.webp`. Si el rubro ya está y tiene una
sola referencia, o la nueva es claramente mejor, sumala o cambiala. Subí el número de `data-rubros-count`. Si tocaste
`index.html`, corré `node scripts/traducir.mjs` y sumá a `i18n/en.json` los textos nuevos que liste (la home en
inglés se arma de ahí).

## 5. Escribir la nota del blog

Una nota por cliente, en `herramientas/sitio/blog/<busqueda-con-guiones>.html`. Leé
[references/nota.md](references/nota.md) antes de escribirla: cómo se elige la búsqueda, los datos, la estructura y qué
no se publica. Lo esencial:

- Va por **una búsqueda que todavía no tenga otra nota** (`node herramientas/sitio/busquedas.mjs <rubro>`).
- Le sirve a una empresa del rubro aunque nunca contrate a Maná. El cliente es el ejemplo, no el tema.
- Si no nos contrató, es **la propuesta que armamos**, y se dice.
- No repite las frases de la ficha.
- Si no hay material o ángulo propio para una nota buena, se publica solo la ficha y se avisa.

## 6. Generar y revisar

```
node herramientas/generar.mjs
```

Revisa las notas y, si están bien, arma todo: `/proyectos/` y las fichas en los dos idiomas, el carrusel de la home, el
blog, el RSS, el sitemap y `llms.txt`. Si una nota no pasa, dice qué corregir y no toca nada. Si al final lista proyectos
"Sin inglés", completá su bloque `"en"` y volvé a correrlo.

Después mirá el resultado de verdad: serví la carpeta (`npx --yes serve -l 5173 .` o el preview del entorno) y revisá
`/proyectos/`, `/blog/`, cada ficha y cada nota nueva, en computadora y en celular. Fijate en que las capturas carguen, que los textos no tengan errores
y que la tarjeta ancha no deje huecos raros en la grilla.

## 7. Publicar

Damsh pidió el 2026-12-08 que cada cliente terminado se publique directo, sin PR. Un push a `main` de
`Mana-Estudio/mana` publica en https://www.manaestudio.ar (Vercel).

1. `git add -A` y mirá `git status`: solo tienen que estar las páginas generadas, `proyectos.json`, las capturas, la nota
   y, si tocaste los rubros, `index.html` e `i18n/`. El repo es público: nada del cerebro.
2. Commit: `Proyectos: suma A y B, con su nota`, con la línea de coautoría que pida el entorno.
3. `git push "$R" HEAD:main`. Si lo rechaza porque alguien subió algo, `git fetch "$R"`, `git rebase "$R/main"`, volvé a
   generar y probá de nuevo. **Nunca** `--force`. Si el push queda frenado por permisos, dejá el commit y pasá el comando.
4. Esperá el deploy (uno o dos minutos) y comprobá en vivo que respondan 200 la ficha, la nota y `/sitemap.xml`, y que
   el sitemap las nombre.
5. En la carpeta principal, si está en `main` y sin cambios: `git merge --ff-only "$R/main"`.
6. En el cerebro, una línea en la bitácora del cliente («publicado en la web de Maná: ficha y nota», con los links) y
   commit, como indica la skill `cerebro-mana`.

## 8. Avisar

Terminá con un resumen corto, en este formato:

```
Publicado en manaestudio.ar:
- Nombre (rubro): link a la ficha · link a la nota (búsqueda: "…")
Quedan para mañana: los que pasaron el tope de dos.
Casi terminados: Nombre (falta subir el repo), ...
Para revisar: lo que no se pudo confirmar, capturas descartadas, descartados que siguen publicados, avisos.
```

## Correrla sola todos los días

Está pensada para una tarea diaria en la app de Claude, **«Publicar clientes terminados en la web de Maná»**. Si no
aparece entre las tareas programadas, todavía no se creó: hasta entonces se corre a mano con `/proyectos`. Tiene que ser
una tarea local porque necesita el Chrome instalado, el cerebro y las credenciales de git. Corre con la app
abierta; si la PC estaba apagada, corre al abrirla. Nunca se pierde un cliente: compara contra el archivo, no contra una
fecha. Ve los clientes de los dos socios, porque primero actualiza el cerebro.

Para que un cliente salga solo alcanza con dos cosas: su repo subido a `Mana-Estudio`, y `repo:` y `demo:` completos en
su ficha del cerebro. Para que **no** salga, `etapa: descartado` en el cerebro o su repo en `ignorar` (`proyectos.json`).
