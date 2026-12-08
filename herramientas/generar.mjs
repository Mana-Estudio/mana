// Regenera todo el sitio, en orden: node herramientas/generar.mjs
//   1. herramientas/sitio/generar.mjs       servicios, blog, 404, sitemap, robots, llms.txt y el marco de las páginas a mano
//   2. scripts/traducir.mjs                 /en/ a partir de las páginas en español
//   3. herramientas/proyectos/generar.mjs   /proyectos/ y /en/proyectos/, y el carrusel de las dos homes
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const f of ['herramientas/sitio/generar.mjs', 'scripts/traducir.mjs', 'herramientas/proyectos/generar.mjs']) {
  console.log(`\n— ${f}`);
  const r = spawnSync(process.execPath, [path.join(RAIZ, f)], { stdio: 'inherit' });
  if (r.status) process.exitCode = r.status;
  // Una nota del blog que no pasa la revisión frena todo: no queda el sitio a medio generar.
  if (r.status && f.startsWith('herramientas/sitio/')) break;
}
