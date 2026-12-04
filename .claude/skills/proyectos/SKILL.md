---
name: proyectos
description: Sube a /proyectos/ del sitio de Maná las webs nuevas de la org de GitHub Mana-Estudio. Busca los repos que todavía no están, saca captura de la home, de la página entera y del celular (y de la web vieja del cliente si la hay), escribe la ficha con el contexto del cliente, cómo estaba, qué le faltaba y qué resolvimos, regenera la grilla, las fichas y el carrusel de la home, y sube los cambios con un resumen de la semana. Usala con /proyectos, en la corrida semanal programada, y cada vez que alguien pida subir, actualizar o revisar los proyectos o el portfolio de Maná, sumar una web nueva al archivo, o pregunte qué webs se hicieron esta semana, aunque no diga "skill".
---

# /proyectos: las webs de la semana, al archivo de Maná

El archivo de proyectos (`/proyectos/`) se arma solo desde `proyectos/proyectos.json`. Esta skill busca lo que falta,
junta el material de cada web nueva, escribe su ficha y deja todo publicado o listo para publicar. Lo que importa es
que cualquiera que entre a una ficha entienda **quién es el cliente, cómo estaba, qué le faltaba y qué resolvimos**,
con datos reales: es lo que convence a un cliente nuevo y lo primero que se lee.

Todo se corre desde la raíz del repo `mana`. Las herramientas están en `herramientas/proyectos/` (la sección
"Proyectos" del README del repo explica cada una).

## 0. Preparar

1. `git status`: si hay cambios sin commitear que no son de esta skill, no los mezcles. Avisá y seguí en una rama
   aparte o pará si se pisan con `proyectos/` o `index.html`.
2. `git pull` en `main` y después `git switch -c proyectos/AAAA-MM-DD` (la fecha de hoy).
3. Si no existe `herramientas/proyectos/node_modules`, `npm install --prefix herramientas/proyectos`
   (solo `playwright-core`: usa el Chrome o el Edge instalados, no baja navegadores).

## 1. Qué hay de nuevo

```
node herramientas/proyectos/nuevos.mjs --json
```

Devuelve los repos de la org que no están en el archivo: nombre, descripción, web, si responde, título, si tiene
`noindex`, y la carpeta del cerebro si su `CLAUDE.md` la nombra. Casi todos los repos son privados: hace falta `gh`
con sesión iniciada (`gh auth status`). Sin `gh` usa la API pública, que solo ve los públicos; si pasa eso, decilo en
el resumen, porque se van a escapar casi todas las webs nuevas.

La web de cada demo casi nunca está en GitHub: `nuevos.mjs` prueba `<repo>.manaestudio.ar`. Si no responde, la
dirección buena está en el cerebro, en el archivo principal del cliente (`demo:`), y la web vieja en `dominio:`.

- Si no hay nada nuevo, el resumen es una línea ("Esta semana no hubo webs nuevas en Mana-Estudio") y no se commitea
  nada.
- Un repo que no es una web de un cliente (herramientas, librerías, el cerebro, pruebas) va a `ignorar` en
  `proyectos.json`, así no vuelve a salir. Anotalo en el resumen.
- **Las plantillas no van al archivo**: los diseños propios para vender por rubro (como la de abogados) ya se ven en
  `/rubros/`. `nuevos.mjs` ya saltea los repos que empiezan con `plantilla`; si aparece otra con otro nombre, va a
  `ignorar`.
- Un repo sin web publicada todavía: se puede sumar sin capturas, con un dibujo de `mockups/` (solo si hay algo que
  contar), o dejarlo para la semana que viene. No inventes una portada.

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

**Material para redes.** Cuando una web se da por terminada (la cierra Santiago o Damián), además de las capturas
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
a correr `posteos.mjs`. Después, el banco de imágenes del manual de marca se actualiza con los posteos nuevos.

Para que la tarjeta de la home no tenga una mala primera impresión, el `home` de la ficha puede ser una captura más
cuidada que ya exista en `assets/img/proyectos/` (por ejemplo `ribbly-1.webp`).

## 4. Escribir la ficha

Agregá cada proyecto **al principio** de `proyectos` en `proyectos/proyectos.json` (el orden del archivo es el orden
de la grilla: lo nuevo arriba). Los campos, qué va en cada uno y cómo escribirlo están en
[references/ficha.md](references/ficha.md): leelo antes de escribir la primera.

Lo esencial:

- **Todos van como clientes.** No se pone `estado` (sin él, la ficha dice "Cliente") y ningún texto dice
  "propuesta", "demo" ni "prospecto": el resumen arranca por lo que es ("Web para…", "Web nueva para…").
- `fecha`: hoy. `destacado`: la mejor web de la semana (tarjeta ancha y el cartel "Destacado de la semana"); como
  mucho una por semana, y que sea la más linda, no la más grande.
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

## 5. Generar y revisar

```
node herramientas/proyectos/generar.mjs
```

Arma `/proyectos/`, las fichas `/proyectos/<slug>/` y las tarjetas del carrusel de la home, en español y en inglés
(`/en/proyectos/` y `en/index.html`), y borra las fichas de proyectos que ya no están. Si el JSON tiene un error, lo
dice y no toca nada. Si al final lista proyectos "Sin inglés", completá su bloque `"en"` y volvé a correrlo.

Después mirá el resultado de verdad: `python -m http.server 5173` (o el preview del entorno) y revisá `/proyectos/`
y cada ficha nueva, en computadora y en celular. Fijate en que las capturas carguen, que los textos no tengan errores
y que la tarjeta ancha no deje huecos raros en la grilla.

## 6. Subir

1. `git add proyectos/ en/ assets/img/proyectos/ index.html i18n/`. Nada de
   `herramientas/proyectos/.cache` ni `node_modules`, que están ignorados.
2. Commit: `Proyectos: suma N webs de la semana (A, B, C)`, con la línea de coautoría que pida el entorno.
3. `git push -u origin proyectos/AAAA-MM-DD` y abrí un PR contra `main` con el mismo resumen del paso 7 y el link a
   la vista previa del PR. Un push a `main` publica en producción (Vercel): solo se va directo a `main` si el usuario
   lo pidió en esta conversación o lo dejó escrito en este archivo.

## 7. Avisar

Terminá con un resumen corto, en este formato:

```
Esta semana se subieron N webs a Mana-Estudio y ya están en /proyectos/:
- Nombre (rubro): link a la ficha
- ...
Destacado de la semana: Nombre.
En la home: Nombre (si cambió).
Para revisar: lo que no se pudo confirmar, capturas descartadas, repos privados que no se vieron, repos ignorados.
PR: link.
```

## Correrla sola cada semana

Se puede programar como tarea en la app de Claude (por ejemplo, los domingos a la mañana) con el texto `/proyectos`.
Conviene que sea una tarea local, en esta máquina: necesita el Chrome instalado para las capturas y las credenciales de
git para leer el cerebro y subir la rama. Si una semana no corrió, la siguiente encuentra igual todo lo que falta,
porque compara contra el archivo y no contra una fecha (`--dias N` sirve solo para mirar lo más reciente).
