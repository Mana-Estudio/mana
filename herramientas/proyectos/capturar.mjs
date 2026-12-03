// Saca las capturas de una web para su ficha en /proyectos/ y guarda lo que dice la página, para escribir la ficha.
//
//   node herramientas/proyectos/capturar.mjs <slug> <url> [--antes <url>] [--solo home,completa,movil] [--espera ms]
//
// Deja en assets/img/proyectos/<slug>/:
//   home.webp      la primera pantalla en computadora (1440×900)
//   completa.webp  la página entera en computadora (a 1080 de ancho, hasta ~12000 de alto)
//   movil.webp     la primera pantalla en el celular (390×844, a 468 de ancho)
//   antes-home.webp y antes-completa.webp, si se pasa --antes (la web que tenía el cliente; siempre las dos)
// y en herramientas/proyectos/.cache/<slug>.json el título, la descripción, los títulos, si tiene noindex y el texto
// de la página (no se sube: es para leer al escribir la ficha). `--solo nada` saca solo el antes.
//
// Usa el Chrome o el Edge que ya están instalados (playwright-core no baja navegadores). La primera vez:
//   npm install --prefix herramientas/proyectos

import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');

const args = process.argv.slice(2);
const opcion = (nombre) => {
  const i = args.indexOf(`--${nombre}`);
  if (i === -1) return null;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const antes = opcion('antes');
const solo = (opcion('solo') || 'home,completa,movil').split(',').map((s) => s.trim());
// Milisegundos de más antes de capturar, para las webs con intro o pantalla de carga (ej. --espera 6000).
const ESPERA = Number(opcion('espera')) || 0;
const [slug, url] = args;
if (!slug || !url || !/^[a-z0-9-]+$/.test(slug) || !/^https?:\/\//.test(url)) {
  console.error('Uso: node herramientas/proyectos/capturar.mjs <slug> <url> [--antes <url>] [--solo home,completa,movil]');
  console.error('El slug va en minúsculas y con guiones (ej. bramanti-arquitectos).');
  process.exit(1);
}

const DESTINO = path.join(RAIZ, 'assets', 'img', 'proyectos', slug);
const CACHE = path.join(AQUI, '.cache');
const ALTO_MAX = 16000; // px de la página a 1440; más abajo no se captura

async function abrirNavegador() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch (err) {
      if (channel === undefined) {
        console.error('No encontré Chrome ni Edge. Instalá uno, o bajá el de Playwright con: npx playwright install chromium');
        throw err;
      }
    }
  }
}

// Abre la página. Algunas (las copias del Internet Archive, por ejemplo) tardan en terminar de cargar: se espera
// el DOM y, a lo sumo 30 s más, todo lo demás.
async function abrir(page, url) {
  const respuesta = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {});
  return respuesta;
}

// Recorre la página hasta abajo para que carguen las imágenes diferidas y corran las animaciones de entrada.
async function prepararPagina(page) {
  if (ESPERA) await page.waitForTimeout(ESPERA);
  await page.evaluate(async () => {
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    // Fuera avisos de cookies y chats flotantes: no son parte del diseño.
    document.querySelectorAll('#usercentrics-root, #usercentrics-cmp-ui, #CybotCookiebotDialog').forEach((el) => el.remove());
    const tapar = /cookie|consent|gdpr|cmp-|onetrust|didomi|crisp|tawk|intercom|whatsapp-float/i;
    for (const el of document.querySelectorAll('body *')) {
      const id = `${el.id} ${typeof el.className === 'string' ? el.className : ''}`;
      if (!tapar.test(id)) continue;
      const pos = getComputedStyle(el).position;
      if (pos === 'fixed' || pos === 'sticky') el.style.setProperty('display', 'none', 'important');
    }
    const paso = Math.max(400, Math.round(innerHeight * 0.7));
    for (let y = 0, i = 0; y < document.documentElement.scrollHeight && i < 60; y += paso, i += 1) {
      scrollTo(0, y);
      await espera(140);
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await espera(700);
    scrollTo(0, 0);
    await espera(900);
  });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
}

// Convierte la captura (PNG) a WebP con el mismo navegador, achicándola al ancho pedido.
async function aWebp(conversor, png, ancho, calidad) {
  const dataUrl = await conversor.evaluate(async ({ b64, ancho, calidad }) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const escala = Math.min(1, ancho / img.naturalWidth);
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * escala);
    c.height = Math.round(img.naturalHeight * escala);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return { url: c.toDataURL('image/webp', calidad), w: c.width, h: c.height };
  }, { b64: png.toString('base64'), ancho, calidad });
  return { buf: Buffer.from(dataUrl.url.split(',')[1], 'base64'), w: dataUrl.w, h: dataUrl.h };
}

async function leerContexto(page, respuesta) {
  const datos = await page.evaluate(() => {
    const meta = (sel) => document.querySelector(sel)?.getAttribute('content') || '';
    const textos = (sel, max) => Array.from(document.querySelectorAll(sel)).map((el) => el.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, max);
    return {
      titulo: document.title,
      descripcion: meta('meta[name="description"]'),
      robots: meta('meta[name="robots"]'),
      idioma: document.documentElement.lang || '',
      ogImage: meta('meta[property="og:image"]'),
      h1: textos('h1', 5),
      h2: textos('h2', 30),
      h3: textos('h3', 40),
      menu: textos('header a, nav a', 30),
      texto: document.body.innerText.replace(/\n{3,}/g, '\n\n').slice(0, 8000),
    };
  });
  const xRobots = respuesta ? (await respuesta.allHeaders())['x-robots-tag'] || '' : '';
  return { ...datos, xRobots, noindex: /noindex/i.test(`${datos.robots} ${xRobots}`), urlFinal: page.url() };
}

async function capturar(navegador, conversor, url, prefijo, partes) {
  const hechas = {};
  let contexto = null;

  if (partes.includes('home') || partes.includes('completa')) {
    const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce', locale: 'es-AR' });
    const page = await ctx.newPage();
    const respuesta = await abrir(page, url);
    await prepararPagina(page);
    contexto = await leerContexto(page, respuesta);

    if (partes.includes('home')) {
      const { buf, w, h } = await aWebp(conversor, await page.screenshot({ type: 'png' }), 1440, 0.82);
      await writeFile(path.join(DESTINO, `${prefijo}home.webp`), buf);
      hechas[`${prefijo}home`] = `${w}×${h}`;
    }
    if (partes.includes('completa')) {
      const alto = Math.min(ALTO_MAX, await page.evaluate(() => document.documentElement.scrollHeight));
      const png = await page.screenshot({ type: 'png', fullPage: alto < ALTO_MAX, clip: alto < ALTO_MAX ? undefined : { x: 0, y: 0, width: 1440, height: alto } });
      const { buf, w, h } = await aWebp(conversor, png, 1080, 0.74);
      await writeFile(path.join(DESTINO, `${prefijo}completa.webp`), buf);
      hechas[`${prefijo}completa`] = `${w}×${h}`;
    }
    await ctx.close();
  }

  if (partes.includes('movil')) {
    const ctx = await navegador.newContext({
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.2, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: 'es-AR',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    });
    const page = await ctx.newPage();
    await abrir(page, url);
    await prepararPagina(page);
    const { buf, w, h } = await aWebp(conversor, await page.screenshot({ type: 'png' }), 468, 0.82);
    await writeFile(path.join(DESTINO, 'movil.webp'), buf);
    hechas.movil = `${w}×${h}`;
    await ctx.close();
  }

  return { hechas, contexto };
}

await mkdir(DESTINO, { recursive: true });
await mkdir(CACHE, { recursive: true });
const navegador = await abrirNavegador();
const conversor = await (await navegador.newContext()).newPage();
try {
  const ahora = await capturar(navegador, conversor, url, '', solo);
  const resultado = { slug, url, fecha: new Date().toISOString().slice(0, 10), capturas: ahora.hechas, contexto: ahora.contexto };
  if (antes) {
    const previo = await capturar(navegador, conversor, antes, 'antes-', ['home', 'completa']);
    resultado.antes = { url: antes, capturas: previo.hechas, contexto: previo.contexto };
  }
  await writeFile(path.join(CACHE, `${slug}.json`), JSON.stringify(resultado, null, 2));
  const listas = Object.entries({ ...ahora.hechas, ...(resultado.antes ? resultado.antes.capturas : {}) }).map(([k, v]) => `${k} ${v}`).join(', ');
  console.log(`${slug}: ${listas || 'nada'}${ahora.contexto && ahora.contexto.noindex ? ' · OJO: la web tiene noindex' : ''}`);
} finally {
  await navegador.close();
}
