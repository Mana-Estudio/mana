// Qué busca la gente en Google cuando quiere una web para su rubro: prueba el rubro con las formas de siempre ("pagina
// web para…", "diseño web para…") y muestra lo que completa Google. Sirve para elegir la búsqueda de una nota.
//
//   node herramientas/sitio/busquedas.mjs constructoras "empresa constructora"
//   node herramientas/sitio/busquedas.mjs --pais es arquitectos
//   node herramientas/sitio/busquedas.mjs --tal-cual "departamentos en pozo"      la frase sola, sin las formas
//
// Que una frase aparezca en el autocompletado quiere decir que se busca; no dice cuánto. Al final marca las que ya usa
// otra nota: dos notas nunca van por la misma búsqueda. No necesita instalar nada.

import { leerNotas, claveBusqueda } from './notas.mjs';

const args = process.argv.slice(2);
const iPais = args.indexOf('--pais');
const pais = iPais === -1 ? 'ar' : args.splice(iPais, 2)[1];
const iTal = args.indexOf('--tal-cual');
if (iTal !== -1) args.splice(iTal, 1);
if (!args.length) {
  console.log('Uso: node herramientas/sitio/busquedas.mjs [--pais ar] [--tal-cual] constructoras "empresa constructora" …');
  process.exit(1);
}

async function sugerencias(q) {
  const r = await fetch(`https://suggestqueries.google.com/complete/search?${new URLSearchParams({ client: 'firefox', hl: 'es', gl: pais, oe: 'utf8', ie: 'utf8', q })}`, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`Google respondió ${r.status}`);
  return JSON.parse(await r.text())[1] || [];
}

const usadas = new Map((await leerNotas({ borradores: true })).filter((n) => n.busqueda).map((n) => [claveBusqueda(n.busqueda), n.slug]));
for (const base of args) {
  const vistas = new Set();
  const r = base.normalize('NFD').replace(/[̀-ͯ]/g, '');
  for (const q of iTal !== -1 ? [r, `${r} `] : [`pagina web para ${r}`, `paginas web para ${r}`, `pagina web ${r}`, `web para ${r}`, `diseño web para ${r}`, `diseño web ${r}`, `sitio web para ${r}`, `marketing para ${r}`]) {
    for (const s of await sugerencias(q)) vistas.add(s);
  }
  console.log(`\n${base}`);
  if (!vistas.size) console.log('  (Google no completa nada: probá más corto o con otras palabras)');
  for (const s of vistas) console.log(`  - ${s}${usadas.has(claveBusqueda(s)) ? `   ← ya la usa ${usadas.get(claveBusqueda(s))}` : ''}`);
}
