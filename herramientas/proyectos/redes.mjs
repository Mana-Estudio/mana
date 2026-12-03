// Saca las capturas para redes (secciones y páginas) de todos los proyectos visibles, de a 3 a la vez.
//   node herramientas/proyectos/redes.mjs [slug ...]
// Sin slugs, hace todos los de proyectos/proyectos.json que tienen web. Deja todo en redes/<slug>/.
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const { proyectos } = JSON.parse(readFileSync(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
const pedidos = process.argv.slice(2);
const cola = proyectos.filter((p) => p.visible !== false && p.url && (!pedidos.length || pedidos.includes(p.slug)));

const correr = (p) => new Promise((ok) => {
  const hijo = spawn(process.execPath, [path.join(AQUI, 'capturar.mjs'), p.slug, p.url, '--solo', 'secciones,paginas'], { cwd: RAIZ });
  let salida = '';
  hijo.stdout.on('data', (d) => { salida += d; });
  hijo.stderr.on('data', (d) => { salida += d; });
  hijo.on('close', (code) => { console.log(code ? `ERROR ${p.slug}: ${salida.trim().split('\n').pop()}` : salida.trim()); ok(); });
});

const trabajadores = Array.from({ length: 3 }, async () => { while (cola.length) await correr(cola.shift()); });
await Promise.all(trabajadores);
