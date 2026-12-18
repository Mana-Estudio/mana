// Las imágenes de marca: la tarjeta para compartir (1200×630), el logo, los íconos y los posteos de Instagram de la home.
//
//   cd herramientas/proyectos && npm install      (una vez: usa su playwright-core y el Chrome de la PC)
//   node herramientas/sitio/imagenes.mjs
//
// Solo hace falta correrlo si cambia la marca, el texto de la tarjeta o los posteos elegidos (POSTEOS).

import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { RAIZ } from './marco.mjs';
import { POSTEOS } from './datos.mjs';

const require = createRequire(path.join(RAIZ, 'herramientas', 'proyectos', 'package.json'));
const { chromium } = require('playwright-core');
const DEST = path.join(RAIZ, 'assets', 'img', 'marca');
await mkdir(DEST, { recursive: true });

const b64 = async (f, tipo) => `data:${tipo};base64,${(await readFile(path.join(RAIZ, f))).toString('base64')}`;
const fuentes = `@font-face{font-family:B;src:url(${await b64('assets/fonts/bricolage-grotesque-latin.woff2', 'font/woff2')});font-weight:200 800}
@font-face{font-family:G;src:url(${await b64('assets/fonts/geist-latin.woff2', 'font/woff2')});font-weight:100 900}`;
const logo = (px, color) => `<span style="font:600 ${px}px/1 B;letter-spacing:-.055em;color:${color};white-space:nowrap">man<span style="position:relative;display:inline-block">a<i style="position:absolute;left:.2em;top:.07em;width:.11em;height:.24em;border-radius:.05em;background:#56B3F2;transform:rotate(38deg);transform-origin:50% 100%"></i></span></span>`;
const letra = (px) => `<span style="font:600 ${px}px/1 B;color:#fff;position:relative;display:inline-block;transform:translateY(-.06em)">a<i style="position:absolute;left:.22em;top:.02em;width:.13em;height:.28em;border-radius:.05em;background:#56B3F2;transform:rotate(38deg);transform-origin:50% 100%"></i></span>`;

const nav = await chromium.launch({ channel: 'chrome' });
const pag = await nav.newPage();
async function foto(w, h, html, salida, opciones = {}) {
  await pag.setViewportSize({ width: w, height: h });
  await pag.setContent(`<style>${fuentes}*{box-sizing:border-box}body{margin:0;width:${w}px;height:${h}px;overflow:hidden}</style>${html}`);
  await pag.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]));
  const buf = await pag.screenshot({ type: 'png', omitBackground: true, ...opciones });
  if (salida) await writeFile(path.join(DEST, salida), buf);
  return buf;
}
// Chrome convierte de PNG/JPG a WebP con un canvas.
async function webp(dataUrl, w, h, salida) {
  const r = await pag.evaluate(async ([src, W, H]) => {
    const i = new Image(); i.src = src; await i.decode();
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, W, H);
    return c.toDataURL('image/webp', 0.82);
  }, [dataUrl, w, h]);
  await writeFile(path.join(DEST, salida), Buffer.from(r.split(',')[1], 'base64'));
}

// Tarjetas para compartir: una en español y otra en inglés.
const caps = await Promise.all(['ribbly-1', 'bramanti-1', 'florpassini-1'].map((c) => b64(`assets/img/proyectos/${c}.webp`, 'image/webp')));
const compartir = (titulo, bajada, salida) => foto(1200, 630, `<div style="position:absolute;inset:0;background:#0D1117;overflow:hidden">
<div style="position:absolute;right:-70px;top:-60px;width:560px;display:grid;gap:22px;transform:rotate(-6deg)">${caps.map((c) => `<img src="${c}" style="width:100%;border-radius:16px;display:block">`).join('')}</div>
<div style="position:absolute;inset:0;background:linear-gradient(90deg,#0D1117 48%,rgba(13,17,23,.72) 64%,rgba(13,17,23,.1))"></div>
<div style="position:absolute;left:72px;top:64px">${logo(64, '#fff')}</div>
<div style="position:absolute;left:72px;bottom:68px;width:690px;color:#fff">
<p style="margin:0;font:500 80px/.96 B;letter-spacing:-.045em">${titulo}</p>
<p style="margin:24px 0 0;font:400 27px/1.4 G;color:rgba(255,255,255,.8)">${bajada}</p>
<p style="margin:26px 0 0;font:500 25px/1 G;color:#56B3F2">www.manaestudio.ar</p></div></div>`, salida, { type: 'jpeg', quality: 86, omitBackground: false });
await compartir('Web, Google y redes<br>para tu negocio', 'Un plan por mes, con la web incluida', 'compartir.jpg');
await compartir('Web design studio<br>from Argentina', 'Websites, Google, ads and AI agents', 'compartir-en.jpg');

// Logo (buscadores) e íconos.
await foto(512, 512, `<div style="width:512px;height:512px;background:#FAFBFC;display:grid;place-items:center">${logo(172, '#0D1117')}</div>`, 'logo-512.png');
await foto(180, 180, `<div style="width:180px;height:180px;background:#0D1117;display:grid;place-items:center">${letra(150)}</div>`, 'apple-touch-icon.png');
const ico = await foto(48, 48, `<div style="width:48px;height:48px;border-radius:12px;background:#0D1117;display:grid;place-items:center">${letra(40)}</div>`);
// Un .ico es un encabezado y el PNG adentro.
const cab = Buffer.alloc(22);
cab.writeUInt16LE(1, 2); cab.writeUInt16LE(1, 4); cab[6] = 48; cab[7] = 48; cab.writeUInt16LE(1, 10); cab.writeUInt16LE(32, 12); cab.writeUInt32LE(ico.length, 14); cab.writeUInt32LE(22, 18);
await writeFile(path.join(RAIZ, 'favicon.ico'), Buffer.concat([cab, ico]));

// Posteos de Instagram de la home (salen de redes/, que no se publica).
for (const p of POSTEOS) await webp(await b64(`redes/${p.archivo}`, 'image/jpeg'), 720, 900, `ig-${p.slug}.webp`);

await nav.close();
console.log(`Listo: assets/img/marca/ (tarjeta, logo, íconos y ${POSTEOS.length} posteos) y favicon.ico.`);
