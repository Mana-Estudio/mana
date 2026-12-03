// Busca en la org de GitHub las webs que todavía no están en /proyectos/.
//
//   node herramientas/proyectos/nuevos.mjs            lista legible
//   node herramientas/proyectos/nuevos.mjs --json     lo mismo en JSON (para la skill /proyectos)
//   node herramientas/proyectos/nuevos.mjs --dias 7   solo repos creados en los últimos 7 días
//
// Un repo cuenta como "ya subido" si su nombre está en el `repo` de algún proyecto de proyectos/proyectos.json, o si
// su web es la `url` de alguno. Los de `ignorar` (este sitio, el cerebro, herramientas) y las plantillas
// (repos que empiezan con "plantilla", que se muestran en /rubros/) no se listan nunca.
// Lee los repos con `gh` si está instalado (ve también los privados); si no, con la API pública de GitHub, que solo
// ve los públicos. Si un repo no tiene web en GitHub, prueba <repo>.manaestudio.ar.
// Con la variable GITHUB_TOKEN, la API también ve los privados.

import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const args = process.argv.slice(2);
const comoJson = args.includes('--json');
const iDias = args.indexOf('--dias');
const dias = iDias === -1 ? null : Number(args[iDias + 1]);

const datos = JSON.parse(await readFile(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
const ORG = process.env.MANA_ORG || datos.org || 'Mana-Estudio';
const ignorar = new Set((datos.ignorar || []).map((r) => r.toLowerCase()));
const limpiar = (u) => String(u || '').toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
const subidos = new Set();
for (const p of datos.proyectos) {
  for (const r of [].concat(p.repo || [])) subidos.add(r.toLowerCase().split('/').pop());
  for (const u of [p.url, ...(p.urls || [])]) if (u) subidos.add(limpiar(u));
}

// gh puede estar instalado y todavía no en el PATH de este proceso (en Windows, hasta reiniciar la app).
const GH = ['gh', 'C:\\Program Files\\GitHub CLI\\gh.exe'].find((b) => {
  try {
    execFileSync(b, ['--version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
});
const gh = (args) => execFileSync(GH, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 32 * 1024 * 1024 });

function conGh() {
  if (!GH) return null;
  try {
    return JSON.parse(gh(['api', `orgs/${ORG}/repos?per_page=100&type=all`, '--paginate']).replace(/\]\s*\[/g, ','));
  } catch {
    return null;
  }
}

async function conApi() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'mana-proyectos' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const todos = [];
  for (let pagina = 1; pagina < 10; pagina += 1) {
    const r = await fetch(`https://api.github.com/orgs/${ORG}/repos?per_page=100&type=all&page=${pagina}`, { headers });
    if (!r.ok) throw new Error(`GitHub respondió ${r.status} al listar los repos de ${ORG}`);
    const lote = await r.json();
    todos.push(...lote);
    if (lote.length < 100) break;
  }
  return todos;
}

// Lo que dice el repo de sí mismo: el CLAUDE.md de cada cliente apunta a su carpeta en el cerebro.
async function leerRaw(repo, rama, archivo) {
  if (GH) {
    try {
      return gh(['api', `repos/${ORG}/${repo}/contents/${archivo}?ref=${rama}`, '-H', 'Accept: application/vnd.github.raw']);
    } catch {
      return '';
    }
  }
  try {
    const r = await fetch(`https://raw.githubusercontent.com/${ORG}/${repo}/${rama}/${archivo}`);
    return r.ok ? await r.text() : '';
  } catch {
    return '';
  }
}

async function mirarWeb(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (mana-proyectos)' }, signal: AbortSignal.timeout(15000) });
    const html = await r.text();
    const robots = (html.match(/<meta[^>]+name=["']robots["'][^>]*>/i) || [''])[0];
    const titulo = (html.match(/<title>([^<]*)<\/title>/i) || [, ''])[1].trim();
    return { estado: r.status, titulo, noindex: /noindex/i.test(`${robots} ${r.headers.get('x-robots-tag') || ''}`) };
  } catch (err) {
    return { estado: 0, error: String(err.message || err) };
  }
}

const repos = conGh() || (await conApi());
const desde = dias ? Date.now() - dias * 86400000 : 0;
const candidatos = repos
  .filter((r) => !r.archived && !r.fork)
  .filter((r) => !ignorar.has(r.name.toLowerCase()) && !/^plantilla/i.test(r.name))
  .filter((r) => !subidos.has(r.name.toLowerCase()) && !(r.homepage && subidos.has(limpiar(r.homepage))))
  .filter((r) => !desde || new Date(r.created_at).getTime() >= desde)
  .sort((a, b) => b.created_at.localeCompare(a.created_at));

// Las demos de los repos privados no suelen tener "homepage": se publican en <repo>.manaestudio.ar.
const DEMOS = process.env.MANA_DEMOS || 'manaestudio.ar';
const resultado = [];
for (const r of candidatos) {
  const rama = r.default_branch || 'main';
  let web = r.homepage || '';
  let sitio = web ? await mirarWeb(web) : null;
  if (!web) {
    const supuesta = `https://${r.name.toLowerCase()}.${DEMOS}/`;
    const prueba = await mirarWeb(supuesta);
    if (prueba.estado === 200) {
      web = supuesta;
      sitio = { ...prueba, supuesta: true };
    }
  }
  const claude = await leerRaw(r.name, rama, 'CLAUDE.md');
  const carpeta = (claude.match(/`(04 Clientes\/[^`]+)`/) || [, ''])[1];
  const rubro = (claude.match(/rubro\s+([^)*\n]+)\)/i) || [, ''])[1].trim();
  resultado.push({
    repo: `${ORG}/${r.name}`,
    nombre: r.name,
    descripcion: r.description || '',
    web,
    privado: !!r.private,
    creado: r.created_at.slice(0, 10),
    actualizado: r.pushed_at.slice(0, 10),
    cerebro: carpeta,
    rubro,
    sitio,
  });
}

if (comoJson) {
  console.log(JSON.stringify({ org: ORG, revisados: repos.length, nuevos: resultado }, null, 2));
} else if (!resultado.length) {
  console.log(`Nada nuevo: los ${repos.length} repos de ${ORG} ya están en /proyectos/ o en "ignorar".`);
} else {
  console.log(`${resultado.length} web${resultado.length === 1 ? '' : 's'} sin subir en ${ORG}:\n`);
  for (const n of resultado) {
    const web = n.web ? `${n.web}${n.sitio && n.sitio.estado !== 200 ? ` (responde ${n.sitio.estado || 'nada'})` : ''}` : 'sin web en el repo';
    console.log(`- ${n.nombre}  ·  creado ${n.creado}  ·  ${web}`);
    if (n.descripcion) console.log(`    ${n.descripcion}`);
    if (n.cerebro) console.log(`    cerebro: ${n.cerebro}`);
  }
}
