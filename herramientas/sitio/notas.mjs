// Las notas del blog: leerlas (blog/<slug>.html) y revisarlas antes de publicar.
//
// Una nota con `"proyecto": "<slug>"` en sus datos es una nota de caso: cuenta la web que se armó para ese cliente. La
// escribe la skill /proyectos sin que nadie la mire antes, así que acá está el control: si algo falla, generar.mjs no
// escribe nada y dice qué corregir. Cómo se escribe una: .claude/skills/proyectos/references/nota.md
//
// Una nota con `"servicio": "<slug>"` es una nota de servicio: responde una búsqueda sobre uno de los
// servicios de alrededor de la web (perfil de Google, SEO local, reseñas, redes…), y lleva a /servicios/<slug>/. La escribe la skill /blog-servicios, también sola,
// y pasa por el mismo control. Cómo se escribe: .claude/skills/blog-servicios/SKILL.md

import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');

export const sinHtml = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const plano = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// Las palabras que cuentan de una búsqueda, sin acentos, plurales ni conectores: "Páginas web para constructoras" y
// "pagina web constructora" son la misma.
const CONECTORES = new Set(['para', 'de', 'del', 'la', 'el', 'las', 'los', 'en', 'una', 'un', 'que', 'y', 'a', 'con', 'por', 'como']);
const raiz = (w) => w.replace(/(es|s)$/, '').replace(/[aeo]$/, '');
export const palabrasClave = (t) => plano(t).split(' ').filter((w) => w && !CONECTORES.has(w)).map(raiz);
export const claveBusqueda = (t) => [...new Set(palabrasClave(t))].sort().join(' ');

export async function leerNotas({ borradores = false } = {}) {
  const dir = path.join(AQUI, 'blog');
  const notas = [];
  for (const f of (await readdir(dir)).filter((x) => x.endsWith('.html')).sort()) {
    const crudo = (await readFile(path.join(dir, f), 'utf8')).replace(/\r\n/g, '\n');
    const m = crudo.match(/^<!--\s*([\s\S]*?)\s*-->\n?/);
    if (!m) throw new Error(`${f}: faltan los datos (JSON) en el comentario de arriba.`);
    let e;
    try { e = JSON.parse(m[1]); } catch (err) { throw new Error(`${f}: los datos de arriba no son JSON válido (${err.message}).`); }
    if (e.borrador && !borradores) continue;
    notas.push({ ...e, slug: f.replace(/\.html$/, ''), html: crudo.slice(m[0].length).trim(), ruta: `/blog/${f.replace(/\.html$/, '')}/` });
  }
  return notas.sort((a, b) => b.fecha.localeCompare(a.fecha) || a.slug.localeCompare(b.slug));
}

// ---------- Revisión de las notas de caso y de servicio ----------
// Frases que no dicen nada (Pautas de contenido del cerebro) y resultados que nadie midió.
const VACIAS = /diseños? que inspira|espacios que|soluciones integrales|creamos experiencias|experiencias? únicas?|pasión por|más que un[a]?\b|calidad y compromiso|excelencia|líder(?:es)? (?:en|del)|hecho realidad|con alma|de vanguardia|innovador|potenciar? tu|llevar? .{0,30} al siguiente nivel|presencia digital|mundo digital|en la era digital|hoy en día|en conclusión|marca la diferencia|sinergia|robust[oa]/i;
const SIN_MEDIR = /\b(?:duplic|triplic|multiplic)(?:ó|amos|aron)|aument(?:ó|aron|amos) (?:las|sus) (?:ventas|consultas|visitas)|más (?:ventas|consultas) (?:desde|gracias)|resultados garantizados|primer(?:os)? (?:puesto|lugar)(?:es)? (?:de|en) google (?:garant|asegur)/i;
// Lo que no se puede decir de una empresa que no nos contrató.
const CONTRATADO = /nuestr[oa]s? client|nos (?:contrat|elig|busc|llam|pid|confi)(?:ó|ió|aron|ieron)|confi(?:ó|aron) en (?:maná|nosotros)|trabaj(?:amos|ó) (?:junto a|con) (?:su equipo|ellos)|el cliente (?:aprobó|nos)|(?:ya )?está publicada en su dominio/i;

// Cuánto del texto `a` está copiado de `b`: tramos de 7 palabras seguidas.
function copiado(a, b) {
  const tramos = (t) => { const w = plano(t).split(' '); return w.length < 7 ? [] : w.slice(0, -6).map((_, i) => w.slice(i, i + 7).join(' ')); };
  const deB = new Set(tramos(b));
  const deA = tramos(a);
  return deA.length ? deA.filter((x) => deB.has(x)).length / deA.length : 0;
}

// Lo que no se publica en una nota de servicio: promesas, precios nuestros ni trabajos de clientes que no se pueden mostrar.
const PROMESAS = /\bgarantizamos\b|\bte aseguramos\b|\bte prometemos\b|(?:salís|vas a salir|aparecés|vas a aparecer) (?:primero|en el primer lugar)|\b100 ?% (?:de )?(?:efectiv|segur|garant)/i;
const PRECIO_PROPIO = /\bcobramos\b|nuestr[oa]s? (?:precios?|tarifas?|abonos?|planes)\b|con (?:maná|nosotros) (?:sale|cuesta)|\b(?:te|les) sale (?:usd|\$)/i;

// El texto de una página de /servicios/ (servicios.mjs), para que la nota no lo repita.
const textoPagina = (g) => [g.descripcion, g.bajada, ...(g.bloques || []).flatMap((b) => [b.h, ...(b.p || []), ...(b.checks || []), ...(b.lista || []).flat(), ...(b.pasos || []).flat()]), ...(g.faq || []).flat()].filter(Boolean).join(' . ');

// Devuelve la lista de problemas. `proyecto` es un Map slug → proyecto visible; `servicios`, la lista de direcciones;
// `paginas`, lo que dice cada página de servicio (PAGINAS de servicios.mjs).
export function revisarNotas(notas, { proyecto, servicios, paginas = {} }) {
  const errores = [];
  const buscadas = new Map();
  const deProyecto = new Map();
  const rutas = new Set(['/', '/servicios/', '/blog/', '/proyectos/', '/rubros/', ...servicios, ...notas.map((n) => n.ruta), ...[...proyecto.keys()].map((s) => `/proyectos/${s}/`)]);

  for (const n of notas) {
    const mal = (t) => errores.push(`blog/${n.slug}.html: ${t}`);
    // En todas: que los links internos existan y que dos notas no vayan por la misma búsqueda.
    for (const [, h] of n.html.matchAll(/href="(\/[^"#?]*)/g)) {
      if (!rutas.has(h) && !existsSync(path.join(RAIZ, h, h.endsWith('/') ? 'index.html' : ''))) mal(`el link ${h} no existe.`);
    }
    if (n.busqueda) {
      const k = claveBusqueda(n.busqueda);
      if (buscadas.has(k)) mal(`va por la misma búsqueda que ${buscadas.get(k)} ("${n.busqueda}"). Elegí otra.`);
      buscadas.set(k, n.slug);
    }
    if (n.proyecto && n.servicio) { mal('lleva "proyecto" y "servicio": una nota es de caso o de servicio, no las dos.'); continue; }
    if (!n.proyecto && !n.servicio) continue;

    // Nota de caso (/proyectos) o de servicio (/blog-servicios): las dos se escriben solas, así que se revisan igual.
    let p, g;
    if (n.proyecto) {
      p = proyecto.get(n.proyecto);
      if (!p) { mal(`el proyecto "${n.proyecto}" no está en proyectos.json (o está oculto).`); continue; }
      if (deProyecto.has(p.slug)) mal(`${p.nombre} ya tiene su nota (${deProyecto.get(p.slug)}).`);
      deProyecto.set(p.slug, n.slug);
    } else {
      g = paginas[n.servicio];
      if (!g || !servicios.includes(`/servicios/${n.servicio}/`)) { mal(`el servicio "${n.servicio}" no tiene página en /servicios/.`); continue; }
    }
    for (const c of ['titulo', 'h1', 'descripcion', 'bajada', 'fecha', 'tema', 'busqueda', 'cta', 'faq', ...(p ? ['hablemos'] : [])]) if (!n[c]) mal(`falta "${c}" en los datos.`);
    if (!n.busqueda || !n.titulo || !n.h1 || !n.descripcion || !n.faq) continue;

    // Lo que lee Google.
    if (n.titulo.length > 60) mal(`el "titulo" tiene ${n.titulo.length} caracteres (máximo 60).`);
    if (!n.titulo.endsWith('| Maná')) mal('el "titulo" termina con "| Maná".');
    if (n.descripcion.length < 110 || n.descripcion.length > 155) mal(`la "descripcion" tiene ${n.descripcion.length} caracteres (entre 110 y 155).`);
    const clave = palabrasClave(n.busqueda);
    const tiene = (t) => { const w = new Set(palabrasClave(t)); return clave.every((c) => w.has(c)); };
    const texto = sinHtml(n.html.replace(/\{\{[^}]*\}\}/g, ' '));
    const subtitulos = [...n.html.matchAll(/<h2 id="[^"]+">([\s\S]*?)<\/h2>/g)].map((x) => sinHtml(x[1]));
    for (const [donde, t] of [['el "titulo"', n.titulo], ['el "h1"', n.h1], ['la "descripcion"', n.descripcion], ['las primeras 120 palabras', texto.split(' ').slice(0, 120).join(' ')]]) {
      if (!tiene(t)) mal(`la búsqueda "${n.busqueda}" no está en ${donde}.`);
    }
    if (subtitulos.length < 4) mal(`tiene ${subtitulos.length} subtítulos <h2 id="…"> (mínimo 4).`);
    if ((n.html.match(/<h1/g) || []).length) mal('el <h1> sale del campo "h1": sacalo del texto.');
    if (n.faq.length < 3) mal(`tiene ${n.faq.length} preguntas frecuentes (mínimo 3).`);
    const largo = texto.split(' ').length;
    if (largo < 650 || largo > 1500) mal(`tiene ${largo} palabras (entre 650 y 1.500).`);
    if (p && (n.html.match(/\{\{[^}]*\}\}/g) || []).length < 2) mal('lleva al menos 2 capturas ({{home|…}}, {{celular|…}}, {{antes-despues|…}}).');
    if (g && /\{\{[^}]*\}\}/.test(n.html)) mal('las capturas ({{home|…}}) son de las notas de caso: una nota de servicio no las usa.');

    // Los links que llevan a la ficha o al servicio, a lo que vendemos y a otra nota.
    const links = [...n.html.matchAll(/href="([^"#?]*)/g)].map((x) => x[1]);
    if (p && !links.includes(`/proyectos/${p.slug}/`)) mal(`falta el link a la ficha, /proyectos/${p.slug}/.`);
    if (p && !links.some((h) => servicios.includes(h))) mal('falta un link a una página de /servicios/.');
    if (g && !links.includes(`/servicios/${n.servicio}/`)) mal(`falta el link a la página del servicio, /servicios/${n.servicio}/.`);
    if (!links.some((h) => /^\/blog\/.+/.test(h) && h !== n.ruta)) mal('falta un link a otra nota del blog.');
    if (/<a\b[^>]*>\s*(?:acá|aquí|click|clic|este link|ver más|más info)[^<]*<\/a>/i.test(n.html)) mal('hay un link con texto vacío ("acá", "ver más"): que diga a dónde lleva.');

    // Que sea cierto, propio y sin datos privados.
    const todo = [n.titulo, n.h1, n.descripcion, n.bajada, n.cta, texto, ...n.faq.flat()].join(' · ');
    const frase = (re) => { const m = todo.match(re); return m && todo.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).trim(); };
    for (const [re, que] of [[VACIAS, 'una frase vacía'], [SIN_MEDIR, 'un resultado que no se midió'], [/\[[^\]]+\]|\bTODO\b|\b[Aa] confirmar\b|[Ll]orem ipsum/, 'algo sin completar'], [/[\w.+-]+@[\w-]+\.\w|(?:\+\d|\(0?\d{2,4}\)|\b0?\d{2,4})[ -]\d{3,4}[ -]\d{4}\b|\bCUIT\b/i, 'un dato de contacto'], [/\b(?:prospecto|auditoría \d|prioridad alta|\d{1,2}\/40)\b/i, 'lenguaje interno del cerebro']]) {
      const f = frase(re);
      if (f) mal(`tiene ${que}: «…${f}…».`);
    }
    if (p && !n.contratado) {
      const f = frase(CONTRATADO);
      if (f) mal(`${p.nombre} no nos contrató y el texto lo da a entender: «…${f}…».`);
      if (!/propuesta/i.test(texto)) mal('es una propuesta y el texto no lo dice.');
    }
    if (g) {
      for (const [re, que] of [[PROMESAS, 'una promesa que nadie puede cumplir'], [PRECIO_PROPIO, 'un precio nuestro (no se publican)'], [CONTRATADO, 'un trabajo con un cliente que no se puede mostrar']]) {
        const f = frase(re);
        if (f) mal(`tiene ${que}: «…${f}…».`);
      }
    }
    const base = p ? [p.resumen, p.cliente, p.antes && p.antes.texto, ...(p.problemas || []), ...(p.soluciones || [])].filter(Boolean).join(' . ') : textoPagina(g);
    const c = copiado(texto, base);
    if (c > 0.04) mal(`el ${Math.round(c * 100)} % está copiado de ${p ? 'la ficha' : `la página /servicios/${n.servicio}/`}: Google vería dos páginas iguales. Reescribilo.`);
    for (const o of notas) {
      if (o === n || o.fecha > n.fecha || (o.fecha === n.fecha && o.slug > n.slug)) continue;
      const k = copiado(texto, sinHtml(o.html));
      if (k > 0.04) mal(`el ${Math.round(k * 100)} % está copiado de la nota ${o.slug}.`);
    }
  }
  return errores;
}
