// Busca los clientes terminados que todavía no están en /proyectos/ y los proyectos que todavía no tienen su nota de blog.
//
//   node herramientas/proyectos/nuevos.mjs            lista legible
//   node herramientas/proyectos/nuevos.mjs --json     lo mismo en JSON (para la skill /proyectos)
//   node herramientas/proyectos/nuevos.mjs --dias 7   solo repos creados en los últimos 7 días (con gh)
//
// Un cliente está terminado cuando se cumplen las tres: su repo está en la org, su demo responde y no está descartado.
// La lista sale de dos lados que se suman:
//   1. El cerebro (la bóveda de Obsidian): repo, demo y etapa de la ficha de cada cliente. El repo se comprueba con
//      git y las credenciales que ya tiene la máquina, así que ve también los privados. Se busca en las carpetas de
//      siempre o en la variable MANA_CEREBRO.
//   2. GitHub: con `gh` si está instalado (ve los privados); si no, la API pública, que solo ve los públicos.
//
// Un repo cuenta como "ya subido" si su nombre está en el `repo` de algún proyecto de proyectos/proyectos.json, o si
// su web es la `url` de alguno. Los de `ignorar` (este sitio, el cerebro, herramientas) y las plantillas
// (repos que empiezan con "plantilla", que se muestran en /rubros/) no se listan nunca.

import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerNotas } from '../sitio/notas.mjs';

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

// ---------- El cerebro ----------
const CLIENTES = path.join('Maná', '04 Clientes');
const CEREBRO = [
  process.env.MANA_CEREBRO,
  path.join(os.homedir(), 'OneDrive', 'Documents', 'Obsidian Vault'),
  path.join(os.homedir(), 'Documents', 'Obsidian Vault'),
  path.resolve(RAIZ, '..', 'cerebro'),
].find((d) => d && existsSync(path.join(d, CLIENTES)));

const avisos = [];
const sinPreguntar = { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' };
const git = (a) => spawnSync('git', a, { encoding: 'utf8', env: sinPreguntar, timeout: 60000 });
const plano = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');

async function fichasDelCerebro() {
  if (!CEREBRO) {
    avisos.push('No encontré el cerebro en esta máquina (variable MANA_CEREBRO): no se sabe qué clientes están terminados ni descartados.');
    return [];
  }
  // Lo que subió el otro socio. Si no se puede adelantar sin mezclar, se sigue con lo que hay.
  if (git(['-C', CEREBRO, 'pull', '--ff-only', '-q']).status) avisos.push('No se pudo actualizar el cerebro (git pull): la lista sale de la copia local.');
  const base = path.join(CEREBRO, CLIENTES);
  const fichas = [];
  for (const rubro of await readdir(base, { withFileTypes: true })) {
    if (!rubro.isDirectory() || rubro.name.startsWith('_')) continue;
    for (const c of await readdir(path.join(base, rubro.name), { withFileTypes: true })) {
      const f = path.join(base, rubro.name, c.name, `${c.name}.md`);
      if (!c.isDirectory() || !existsSync(f)) continue;
      const cabeza = ((await readFile(f, 'utf8')).replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
      const campo = (k) => (cabeza.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm')) || [, ''])[1].replace(/^["']|["']$/g, '').trim();
      const demo = (campo('demo').match(/(?:https?:\/\/)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s)]*)?/i) || [''])[0];
      const etapa = (campo('etapa') || campo('estado')).toLowerCase();
      fichas.push({
        cliente: c.name,
        carpeta: `04 Clientes/${rubro.name}/${c.name}`,
        rubro: rubro.name,
        etapa,
        descartado: /descartad/.test(`${etapa} ${campo('estado')}`.toLowerCase()),
        // Nos contrató: la nota puede decir "la web que hicimos". Si no, es una propuesta y se dice así.
        contratado: /^(cliente|producci[oó]n|activo|terminado)/.test(etapa),
        repo: (campo('repo').match(new RegExp(`${ORG}/([\\w.-]+)`, 'i')) || [, ''])[1].replace(/\.git$|\.$/, ''),
        demo: demo && !/^https?:/.test(demo) ? `https://${demo}` : demo,
        dominio: campo('dominio'),
      });
    }
  }
  return fichas;
}

// Con git, sin gh: true si el repo está en la org, false si no existe, null si no se pudo saber.
function repoEnLaOrg(nombre) {
  const r = git(['ls-remote', '--heads', `https://github.com/${ORG}/${nombre}.git`]);
  if (r.status === 0) return r.stdout.trim() !== '';
  return /not found/i.test(r.stderr || '') ? false : null;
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
const fichas = await fichasDelCerebro();
const fichaDe = new Map(fichas.filter((f) => f.repo).map((f) => [f.repo.toLowerCase(), f]));
const nombres = new Set(datos.proyectos.flatMap((p) => [plano(p.nombre), plano(p.slug)]));
const yaSubido = (f) => (f.repo && subidos.has(f.repo.toLowerCase())) || (f.demo && subidos.has(limpiar(f.demo))) || nombres.has(plano(f.cliente));

const resultado = [];
const casi = []; // les falta un paso para estar terminados
const vistos = new Set();
const delCerebro = (f) => (f ? { cliente: f.cliente, cerebro: f.carpeta, rubro: f.rubro, etapa: f.etapa, contratado: f.contratado, dominio: f.dominio } : {});

// 1. Los clientes del cerebro.
for (const f of fichas) {
  if (f.repo) vistos.add(f.repo.toLowerCase());
  if (dias || f.descartado || yaSubido(f) || ignorar.has(f.repo.toLowerCase()) || (!f.repo && !f.demo)) continue;
  const sitio = f.demo ? await mirarWeb(f.demo) : null;
  const viva = !!sitio && sitio.estado === 200;
  const enOrg = f.repo ? repoEnLaOrg(f.repo) : false;
  if (enOrg === null) avisos.push(`No se pudo comprobar el repo ${ORG}/${f.repo} (${f.cliente}).`);
  if (viva && enOrg) {
    resultado.push({ repo: `${ORG}/${f.repo}`, nombre: f.repo, web: f.demo, sitio, ...delCerebro(f) });
  } else if (viva || enOrg) {
    casi.push({ cliente: f.cliente, web: f.demo, falta: viva ? `subir el repo a ${ORG}` : 'que responda la demo' });
  }
}

// 2. Los repos de la org que el cerebro no nombra.
for (const r of candidatos) {
  const ficha = fichaDe.get(r.name.toLowerCase());
  if (vistos.has(r.name.toLowerCase()) && !dias) continue;
  if (ficha && ficha.descartado) continue;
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
  resultado.push({
    repo: `${ORG}/${r.name}`,
    nombre: r.name,
    descripcion: r.description || '',
    web,
    privado: !!r.private,
    creado: r.created_at.slice(0, 10),
    actualizado: r.pushed_at.slice(0, 10),
    cerebro: (claude.match(/`(04 Clientes\/[^`]+)`/) || [, ''])[1],
    rubro: (claude.match(/rubro\s+([^)*\n]+)\)/i) || [, ''])[1].trim(),
    sitio,
    ...delCerebro(ficha),
  });
}

// 3. Lo que ya está en el archivo: proyectos sin su nota de blog, y clientes descartados que siguen a la vista.
// Las notas arrancan con los proyectos sumados desde `notasDesde` (proyectos.json).
const conNota = new Set((await leerNotas()).map((n) => n.proyecto).filter(Boolean));
const fichaDelProyecto = (p) => fichas.find((f) => [].concat(p.repo || []).some((r) => r.split('/').pop().toLowerCase() === f.repo.toLowerCase())
  || (p.url && f.demo && limpiar(p.url) === limpiar(f.demo)) || [plano(p.nombre), plano(p.slug)].includes(plano(f.cliente)));
const visibles = datos.proyectos.filter((p) => p.visible !== false);
const sinNota = visibles
  .filter((p) => datos.notasDesde && p.fecha >= datos.notasDesde && !conNota.has(p.slug))
  .map((p) => ({ slug: p.slug, nombre: p.nombre, fecha: p.fecha, ...delCerebro(fichaDelProyecto(p)) }));
const descartados = visibles.filter((p) => (fichaDelProyecto(p) || {}).descartado).map((p) => p.slug);

if (comoJson) {
  console.log(JSON.stringify({ org: ORG, revisados: { github: repos.length, cerebro: fichas.length }, nuevos: resultado, sinNota, casi, descartados, avisos }, null, 2));
} else {
  if (!resultado.length) console.log('Nada nuevo: todos los clientes terminados ya están en /proyectos/.');
  else console.log(`${resultado.length} cliente${resultado.length === 1 ? '' : 's'} para subir a /proyectos/:`);
  for (const n of resultado) {
    const web = n.web ? `${n.web}${n.sitio && n.sitio.estado !== 200 ? ` (responde ${n.sitio.estado || 'nada'})` : ''}` : 'sin web en el repo';
    console.log(`- ${n.cliente || n.nombre}  ·  ${n.repo}  ·  ${web}${n.etapa ? `  ·  ${n.etapa}` : ''}`);
    if (n.cerebro) console.log(`    cerebro: ${n.cerebro}`);
  }
  if (sinNota.length) console.log(`\nEn el archivo y sin nota de blog: ${sinNota.map((p) => p.slug).join(', ')}`);
  if (casi.length) console.log(`\nCasi terminados:\n${casi.map((c) => `- ${c.cliente}: falta ${c.falta}`).join('\n')}`);
  if (descartados.length) console.log(`\nDescartados que siguen publicados: ${descartados.join(', ')}`);
  for (const a of avisos) console.log(`\nAviso: ${a}`);
}
