// Qué nota de servicio toca hoy (skill /blog-servicios). Rota los servicios de alrededor de la web (los ocho con
// `grupo: 'alrededor'` en datos.mjs). Toca el que tiene menos notas y, si empatan, el que sigue al de la
// última nota. El ángulo se alterna en cada servicio: la primera nota es una guía general, la segunda va por rubro, y así.
//
//   node herramientas/sitio/turno.mjs                    el turno de hoy
//   node herramientas/sitio/turno.mjs --servicio videos  forzar un servicio
//   node herramientas/sitio/turno.mjs --json             para leerlo desde la skill
//
// No necesita internet ni instalar nada. Si ya hay una nota de servicio con la fecha de hoy, lo dice y sale con código 3:
// así una corrida repetida (la app estaba cerrada y la tarea corrió dos veces) no publica dos.

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { RAIZ } from './marco.mjs';
import { SERVICIOS } from './datos.mjs';
import { PAGINAS } from './servicios.mjs';
import { leerNotas } from './notas.mjs';

const args = process.argv.slice(2);
const json = args.includes('--json');
const iServ = args.indexOf('--servicio');
const forzado = iServ === -1 ? null : args[iServ + 1];

// Frases para arrancar a buscar en Google (busquedas.mjs --tal-cual) y temas que suelen dar una guía propia.
const SEMILLAS = {
  'perfil-de-google': ['perfil de google', 'google business', 'ficha de google', 'aparecer en google maps'],
  'seo-local': ['seo local', 'como aparecer en google', 'posicionamiento web local', 'aparecer primero en google maps', 'palabras clave para mi negocio'],
  'anuncios-en-google-y-meta': ['google ads para', 'publicidad en instagram', 'anuncios en google', 'meta ads', 'cuanto cuesta publicitar en google'],
  'resenas-de-google': ['reseñas en google', 'como pedir reseñas', 'qr reseñas google', 'responder reseñas google', 'link para reseñas de google'],
  'redes-sociales': ['gestion de redes sociales', 'community manager', 'redes sociales para empresas', 'instagram para negocios', 'cuanto cobra un community manager'],
  'contenido-para-redes': ['contenido para redes', 'ideas de contenido', 'carrusel instagram', 'que publicar en instagram', 'calendario de contenido'],
  'videos': ['reels para', 'videos para redes', 'como hacer reels', 'videos para instagram', 'tiktok para empresas'],
  'bots-de-whatsapp': ['bot de whatsapp', 'chatbot whatsapp', 'whatsapp business', 'respuestas automaticas whatsapp', 'agente de ia whatsapp'],
};

const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
const alrededor = SERVICIOS.filter((s) => s.grupo === 'alrededor');
const notas = await leerNotas({ borradores: true });
const deServicio = notas.filter((n) => n.servicio);
const deHoy = deServicio.filter((n) => n.fecha === hoy);

if (forzado && !alrededor.some((s) => s.slug === forzado)) {
  console.error(`"${forzado}" no es un servicio de alrededor. Son: ${alrededor.map((s) => s.slug).join(', ')}.`);
  process.exit(1);
}

const cuenta = (slug) => deServicio.filter((n) => n.servicio === slug).length;
const ultima = deServicio[0]; // leerNotas las ordena de la más nueva a la más vieja
const desde = ultima ? alrededor.findIndex((s) => s.slug === ultima.servicio) : -1;
const distancia = (s) => (alrededor.indexOf(s) - desde + alrededor.length - 1) % alrededor.length; // 0 = el que sigue
const orden = [...alrededor].sort((a, b) => cuenta(a.slug) - cuenta(b.slug) || distancia(a) - distancia(b));
const s = forzado ? alrededor.find((x) => x.slug === forzado) : orden[0];
const previas = deServicio.filter((n) => n.servicio === s.slug);
const angulo = previas.length % 2 === 0 ? 'general' : 'rubro';

// Los rubros que trabajamos, con cuántos proyectos tienen y sus notas de caso: de ahí sale el rubro de una nota por rubro.
const datos = JSON.parse(await readFile(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
const rubroDe = new Map(datos.proyectos.filter((p) => p.visible !== false).map((p) => [p.slug, p.rubro]));
const rubros = {};
for (const r of rubroDe.values()) if (r) rubros[r] = rubros[r] || { proyectos: 0, notasDeCaso: [], notasDeServicio: [] };
for (const r of rubroDe.values()) if (r) rubros[r].proyectos++;
for (const n of notas) {
  if (n.proyecto && rubroDe.get(n.proyecto)) rubros[rubroDe.get(n.proyecto)].notasDeCaso.push(n.ruta);
  if (n.servicio && n.rubro && rubros[n.rubro]) rubros[n.rubro].notasDeServicio.push(`${n.servicio}: ${n.ruta}`);
}
const listaRubros = Object.entries(rubros).sort((a, b) => b[1].proyectos - a[1].proyectos).map(([nombre, r]) => ({ nombre, ...r }));

const salida = {
  hoy,
  yaHayNotaDeHoy: deHoy.map((n) => n.slug),
  servicio: { slug: s.slug, nombre: s.es.nombre, tema: s.es.menu, pagina: `/servicios/${s.slug}/`, busquedaDeLaPagina: PAGINAS[s.slug].h1, hablemos: s.hablemos },
  angulo,
  semillas: SEMILLAS[s.slug] || [s.es.menu.toLowerCase()],
  notasDelServicio: previas.map((n) => ({ slug: n.slug, busqueda: n.busqueda, rubro: n.rubro || null, fecha: n.fecha })),
  otrasNotasDeServicio: deServicio.filter((n) => n.servicio !== s.slug).map((n) => ({ servicio: n.servicio, ruta: n.ruta, busqueda: n.busqueda })),
  rubros: angulo === 'rubro' ? listaRubros : undefined,
  cuantasPorServicio: Object.fromEntries(alrededor.map((x) => [x.slug, cuenta(x.slug)])),
};

if (json) console.log(JSON.stringify(salida, null, 2));
else {
  if (deHoy.length) console.log(`Ya hay una nota de servicio de hoy (${hoy}): ${deHoy.map((n) => n.slug).join(', ')}.`);
  console.log(`Hoy toca: ${s.es.nombre} (${salida.servicio.pagina}), nota ${angulo === 'general' ? 'general' : 'por rubro'}.`);
  console.log(`Semillas para busquedas.mjs --tal-cual: ${salida.semillas.map((x) => `"${x}"`).join(' ')}`);
  console.log(previas.length ? `Notas que ya tiene:\n${previas.map((n) => `  - ${n.slug} ("${n.busqueda}"${n.rubro ? `, ${n.rubro}` : ''})`).join('\n')}` : 'Todavía no tiene notas.');
  if (angulo === 'rubro') console.log(`Rubros (proyectos · notas de caso):\n${listaRubros.slice(0, 8).map((r) => `  - ${r.nombre}: ${r.proyectos} · ${r.notasDeCaso.length}${r.notasDeServicio.length ? ` · ya tiene de servicio: ${r.notasDeServicio.join(', ')}` : ''}`).join('\n')}`);
}
if (deHoy.length && !forzado) process.exit(3);
