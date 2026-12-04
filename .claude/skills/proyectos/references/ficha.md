# La ficha de un proyecto: campos y cómo escribirlos

Cada proyecto es un objeto en `proyectos` de `proyectos/proyectos.json`. `generar.mjs` arma con él la tarjeta de la
grilla, la ficha y (si va en la home) las tarjetas del carrusel. Los ejemplos más completos para copiar la forma:
`nan-arquitectos` (con antes, problemas y soluciones), `ribbly` (con videos) y `fitcore` (sin web, con dibujo).

## Campos

| Campo | Qué va | Ejemplo |
| --- | --- | --- |
| `slug` | La dirección de la ficha (`/proyectos/<slug>/`) y la carpeta de las capturas. Minúsculas y guiones | `nan-arquitectos` |
| `nombre` | Como lo escribe el cliente | `NAN Arquitectos` |
| `tipo` | Qué hicimos, en dos o tres palabras | `Web corporativa`, `Rediseño de web`, `Web + reservas`, `Plataforma` |
| `rubro` | El rubro del cliente, con el mismo nombre que los demás del archivo: es el filtro de `/proyectos/` | `Arquitectura` |
| `lugar` | Ciudad o país, si se sabe | `Pontevedra` |
| `fecha` | Cuándo se sumó al archivo (`AAAA-MM-DD`) | `2026-12-03` |
| `destacado` | `true`: tarjeta ancha en la grilla; si además es de los últimos 7 días, "Destacado de la semana" | `true` |
| `home` | `true`: entra al carrusel de la home | `true` |
| `visible` | `false` la saca de todos lados sin borrarla | `false` |
| `url` | La web publicada. Sin `url`, la ficha no tiene "Ver la web" | `https://...` |
| `urls` | Otras direcciones de la misma web, para que `nuevos.mjs` no la vuelva a listar | `["https://..."]` |
| `repo` | `Mana-Estudio/<repo>` (o una lista, si son varios) | `Mana-Estudio/nanarquitectos` |
| `color` | Fondo de la tarjeta y de la portada: un tono muy claro sacado de la paleta de la web | `#ECE8E1` |
| `resumen` | Una o dos oraciones: qué es la web y qué la hace buena. Es la bajada de la ficha y la descripción para buscadores | |
| `cliente` | Quién es: a qué se dedica, dónde, para quién trabaja. Sin adjetivos de venta | |
| `antes` | `{ url, texto, home, completa }`: la web que tenía. `texto` dice qué era y de cuándo es la captura | |
| `problemas` | Lista: qué le faltaba o qué andaba mal. Va en "Qué le faltaba" | |
| `soluciones` | Lista: qué hicimos, en el mismo orden que los problemas cuando se puede. Va en "Qué resolvimos" | |
| `funcionalidades` | Lista corta de lo que tiene la web, en palabras del cliente | `Filtro por categoría` |
| `stack` | Con qué está hecha | `["Astro", "GSAP"]` |
| `capturas` | `{ home, completa, movil: [...] }`. `movil` acepta `{ src, texto }` para que la tarjeta del carrusel diga otra cosa que el rubro | |
| `portada` | Opcional: `video` y `videoMovil` (webm, se reproducen al verse), `poster`, o `mockup` (un dibujo de `herramientas/proyectos/mockups/<nombre>.html` cuando no hay web) | |

| `en` | Los mismos textos en inglés, para `/en/proyectos/` (abajo, "En inglés") | |

Los campos vacíos se omiten: la ficha muestra solo los bloques que tienen contenido.

## En inglés

Cada proyecto lleva un bloque `"en"` con la traducción de sus textos: `tipo`, `rubro`, `lugar`, `resumen`,
`cliente`, `antes` (solo el texto, como string), `problemas`, `soluciones`, `funcionalidades` y, si alguna captura
de `movil` tiene `texto`, `movil` (una lista alineada con `capturas.movil`, con `null` donde no hay texto). Lo que
no esté sale en español en la ficha en inglés y `generar.mjs` lo avisa.

- Las listas van con la misma cantidad y el mismo orden que en español.
- `rubro` y `tipo` usan los nombres en inglés que ya tienen los demás proyectos (`Architecture`, `Construction`,
  `Company website`, `Website redesign`…): son el filtro de `/en/proyectos/`.
- Inglés claro y neutro (de EE. UU.), con el mismo criterio que en español: concreto, del lado del cliente y sin
  inventar. Los nombres propios, marcas y lugares quedan como están ("Madrid y Sevilla" → "Madrid and Seville").

```json
"en": {
  "tipo": "Website redesign",
  "rubro": "Architecture",
  "lugar": "Pontevedra",
  "resumen": "New website for an architecture and interior design studio in Pontevedra: the work full screen, editorial project pages and a site with nothing to hack.",
  "cliente": "Architecture and interior design studio in Pontevedra (Galicia). It designs clinics, hospitality venues, shops, offices and homes.",
  "antes": "A WordPress site on the 2018 Total theme. This is how it looked in May 2025 (Internet Archive copy).",
  "problemas": ["…"],
  "soluciones": ["…"],
  "funcionalidades": ["Full-screen work", "Category filter"]
}
```

## Cómo escribir

El sitio habla en español rioplatense, con voseo, frases cortas y sin palabras de agencia. La ficha la lee un posible
cliente: tiene que reconocer su propio problema en "Qué le faltaba" y entender en "Qué resolvimos" qué cambia para él.

- **Concreto y verificable.** "Miniaturas de 500×350 que se veían blandas en pantallas retina", no "imágenes de baja
  calidad". "Seis ítems de menú con submenús", no "navegación confusa". Si hay un número, va el número.
- **Del lado del cliente.** "El aviso de cookies tapaba media pantalla" se entiende sin saber de webs; "CLS alto" no.
  Lo técnico va si el cliente lo puede sentir (seguridad, velocidad, Google), dicho en simple.
- **Sin inventar ni exagerar.** Nada de resultados que no se midieron ("duplicó las consultas"), ni citas del cliente
  que no están escritas, ni plazos o precios. Si la web todavía no está publicada en el dominio del cliente,
  no se escribe como si lo estuviera.
- **Sin repetir.** Cada problema dice una cosa; cada solución, también. Entre 3 y 6 de cada uno alcanza.
- **Respetuoso con la web vieja.** Se describe lo que se ve, sin burlas: alguien la hizo y el cliente la eligió.
- **Datos privados afuera.** Ni precios, ni nombres de personas que no figuran en la web, ni nada que el cerebro
  marque como interno.

## Ejemplo

```json
{
  "slug": "nan-arquitectos",
  "nombre": "NAN Arquitectos",
  "tipo": "Rediseño de web",
  "rubro": "Arquitectura",
  "lugar": "Pontevedra",
  "fecha": "2026-12-03",
  "destacado": true,
  "url": "https://nan-arquitectos.vercel.app/nanarquitectura/",
  "repo": "Mana-Estudio/nanarquitectos",
  "color": "#ECE8E1",
  "resumen": "Web nueva para un estudio de arquitectura e interiorismo de Pontevedra: la obra a pantalla completa, fichas editoriales y un sitio sin nada que hackear.",
  "cliente": "Estudio de arquitectura e interiorismo en Pontevedra (Galicia). Hace clínicas, hostelería, comercio, oficinas y vivienda.",
  "antes": {
    "url": "https://www.nanarquitectos.com/",
    "texto": "Un WordPress con el tema Total de 2018. Así se veía en mayo de 2025 (copia del Internet Archive).",
    "home": "/assets/img/proyectos/nan-arquitectos/antes-home.webp",
    "completa": "/assets/img/proyectos/nan-arquitectos/antes-completa.webp"
  },
  "problemas": [
    "La home tenía spam de casinos inyectado: decenas de enlaces en otros idiomas dentro del contenido, típico de un WordPress hackeado o sin actualizar.",
    "Abría directo en una grilla de miniaturas, sin una foto protagonista ni un mensaje, y el aviso de cookies tapaba media pantalla."
  ],
  "soluciones": [
    "Sitio estático en Astro: sin base de datos, sin plugins y sin panel que hackear.",
    "La mejor obra a pantalla completa al abrir, con el nombre del estudio y una frase."
  ],
  "funcionalidades": ["Obra a pantalla completa", "Filtro por categoría", "Ficha por proyecto"],
  "stack": ["Astro", "GSAP", "Lenis"],
  "capturas": {
    "home": "/assets/img/proyectos/nan-arquitectos/home.webp",
    "completa": "/assets/img/proyectos/nan-arquitectos/completa.webp",
    "movil": ["/assets/img/proyectos/nan-arquitectos/movil.webp"]
  }
}
```
