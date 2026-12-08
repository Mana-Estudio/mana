# La nota de blog de un cliente

Cada cliente que se sube lleva una nota en `/blog/`. La ficha responde «¿qué hicieron para esta empresa?». La nota
responde lo que busca en Google **otra empresa del mismo rubro**, y usa al cliente como ejemplo. Si la nota cuenta lo
mismo que la ficha, sobra: Google ve dos páginas iguales y no muestra ninguna.

El modelo para copiar la forma es `herramientas/sitio/blog/pagina-web-para-constructoras.html` (OHA).

## 1. Elegir la búsqueda

```
node herramientas/sitio/busquedas.mjs constructoras "empresa constructora"
node herramientas/sitio/busquedas.mjs --pais es arquitectos          (si el cliente es de España)
```

Le pasás el rubro, en singular y en plural, y muestra qué completa Google. Elegí una que la escriba **alguien que
necesita una web** para su negocio («paginas web para arquitectos»), no alguien que busca a ese negocio.

- **Dos notas nunca van por la misma búsqueda**, y el generador lo frena. Con varios clientes de un rubro, cada nota
  toma lo que ese cliente tiene de distinto: casas llave en mano, bodegas, aberturas, edificios en pozo, catálogo
  industrial.
- Si Google no completa nada para lo que hace único a ese cliente, sirve igual una pregunta concreta que alguien de ese
  rubro se haría («cómo mostrar obras en la web», «cotizador online para ferretería»).
- Si no queda ningún ángulo propio, **no se escribe la nota**. Se sube la ficha y se avisa en el resumen. Muchas notas
  casi iguales le bajan el valor a todo el sitio.

La dirección (el nombre del archivo) es la búsqueda con guiones, corta, sin el nombre del cliente ni el año.

## 2. Los datos de arriba (JSON en un comentario)

| Campo | Qué va |
| --- | --- |
| `proyecto` | El `slug` del proyecto. Con esto es una nota de caso: se revisa sola y se enlaza con la ficha |
| `busqueda` | La búsqueda elegida, como la escribe la gente |
| `titulo` | Para Google: la búsqueda y qué se va a encontrar. Hasta 60 caracteres, termina en `\| Maná` |
| `h1` | El título de la página. Tiene la búsqueda y puede ser más largo |
| `descripcion` | Entre 110 y 155 caracteres: qué responde y con qué ejemplo |
| `bajada` | Una o dos oraciones debajo del título |
| `fecha` | Hoy. Si después se cambia algo de fondo, `actualizado` |
| `tema` | El rubro, como en la ficha |
| `contratado` | `true` **solo** si la ficha del cerebro está en `etapa: cliente` o en producción (`nuevos.mjs` lo dice en `contratado`). Si no, no se pone |
| `hablemos` | Con qué arranca el formulario: `rediseno`, `cero`, `landing`, `tienda`, `plataforma` o `nose` |
| `cta` | El cierre de la página: una pregunta para alguien del rubro |
| `faq` | De 3 a 5 preguntas con su respuesta, de las que hace alguien antes de contratar |

## 3. El texto

Entre 650 y 1.500 palabras. Esta estructura funciona, pero no hace falta repetirla igual en todas:

1. **La respuesta corta** (`<div class="bl-corta">`): dos o tres oraciones que contestan la búsqueda. Es lo que levantan
   Google y las IAs.
2. Por qué importa en ese rubro, y quién es la empresa del ejemplo.
3. Lo que necesita esa web, sacado de `01 Funcionalidades <rubro>.md` del cerebro: quién entra, qué busca, qué página lo
   resuelve. Una tabla ayuda.
4. **Qué cambiamos**: tres a cinco cambios concretos de este cliente, contados con otras palabras que en la ficha.
5. Cómo aparecer en Google en ese rubro.
6. Algo que el lector pueda hacer hoy con su propia web (una lista para revisarla).

Las capturas van solas en su línea: `{{home|epígrafe}}`, `{{celular|epígrafe}}` y `{{antes-despues|epígrafe}}` (este
último solo si la ficha tiene el antes). Como mínimo, dos. El epígrafe dice qué hay que mirar.

**Links:** a la ficha (`/proyectos/<slug>/`), a una página de `/servicios/`, a otra nota del blog (mejor si es del mismo
rubro) y, cuando hay un dato público, a su fuente oficial. El texto del link dice a dónde lleva.

Cada `<h2>` lleva su `id` y dice algo por sí solo: es lo que se lee en el índice y en Google.

## 4. Cómo se escribe

Valen todas las reglas de [ficha.md](ficha.md) y las «Pautas de contenido» del cerebro: rioplatense con voseo, frases
cortas, nada de frases vacías, datos que se puedan señalar. Además:

- **Se dice lo que es.** Si la empresa no nos contrató, la web es una **propuesta que armamos**: la nota lo dice y nunca
  da a entender que es cliente, que nos eligió, que la aprobó o que está publicada en su dominio. La aclaración de que
  no es el sitio oficial la pone sola el generador.
- **Sin resultados inventados.** Ni más consultas, ni puestos en Google, ni citas de nadie.
- **Con respeto.** La empresa puede leer la nota, y quizás es lo primero que sale cuando la buscan. Se cuenta qué
  cambiamos y por qué sirve, no una lista de lo que hacen mal. **No se publica**: el puntaje de Google si es menor a 4,
  reseñas malas, fallas de seguridad que siguen abiertas, conflictos, ni nada que el cerebro diga que no se mencione.
- **Sin datos privados ni de contacto:** teléfonos, mails, CUIT, nombres de personas, facturación, precios nuestros.
- **Nada del lenguaje interno:** prospecto, auditoría con puntaje, prioridad, gancho. El repo es público: tampoco va en
  los commits.
- **Rubros regulados:** clínicas y abogados, sin promesas de resultado ni superlativos.
- Los precios de mercado salen de la nota `cuanto-cuesta-una-pagina-web-en-argentina`, con su fecha. Si ya pasaron más de
  seis meses de esa fecha, no se citan números: se enlaza la nota.

## 5. La revisión

`node herramientas/generar.mjs` revisa cada nota de caso antes de escribir nada: largo de título y descripción, que la
búsqueda esté donde tiene que estar, que no se repita, links, capturas, frases vacías, resultados sin medir, datos de
contacto, que no diga que nos contrataron y que no esté copiada de la ficha ni de otra nota. Si algo falla, dice qué es
y el sitio queda como estaba. **Se corrige el texto, nunca la revisión.** Si frena algo que está bien, reescribí la
frase y contalo en el resumen.

Pasar la revisión es el mínimo. Antes de publicar, releela como si tuvieras una empresa de ese rubro: ¿aprendiste algo
que no sabías?, ¿cada afirmación sobre el cliente se puede señalar en la demo, en el cerebro o en una fuente?
