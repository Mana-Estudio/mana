// Arma los posteos de Instagram (1080×1350, 4:5) de cada proyecto con las capturas que ya hay, en la marca de Maná.
//
//   node herramientas/proyectos/posteos.mjs [slug ...]
//
// Usa assets/img/proyectos/<slug>/ (home, movil, antes-home) y redes/<slug>/ (secciones y páginas, de capturar.mjs
// --redes) y deja en redes/<slug>/posteos/:
//   01-portada.jpg       la web en la compu con el celular adelante
//   02-inicio.jpg        la primera pantalla
//   03-celular.jpg       la web en el celular
//   04-antes-ahora.jpg   la web vieja arriba y la nuestra abajo (si hay antes)
//   seccion-NN.jpg       cada sección grande de la home (hasta 6)
//   pagina-NN.jpg        otras páginas del sitio (hasta 3)
// y redes/<slug>/posteos.json con la lista, para el banco de posteos del admin (se suben con `npm --prefix ../mana-admin run banco`).

import { chromium } from 'playwright-core';
import { readFileSync, existsSync, readdirSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const IMG = path.join(RAIZ, 'assets', 'img', 'proyectos');
const { proyectos } = JSON.parse(readFileSync(path.join(RAIZ, 'proyectos', 'proyectos.json'), 'utf8'));
const pedidos = process.argv.slice(2);

// Las capturas elegidas a mano (sueltas en assets/img/proyectos/) ganan a las de la carpeta del proyecto.
const SUELTAS = { 'ac-logistica': 'aclogistica', aldara: 'aldara', 'clinica-odontal': 'odontal', 'inmobiliarias-encuentro': 'iencuentro', jarmauto: 'jarmauto', 'los-33': 'los33', madehome: 'madehome', 'nan-arquitectos': 'nan', solaro: 'solaro', 'bramanti-arquitectos': 'bramanti', 'florencia-passini': 'florpassini', ribbly: 'ribbly' };
const COLORES = { 'Construcción': '#D9922E', 'Arquitectura': '#A9825F', 'Energía solar': '#E2A21B', 'Energía': '#E2A21B', 'Automoción': '#3F6EA8', 'Software': '#4A58D0', 'Odontología': '#2E9C97', 'Regalos digitales': '#F44E63', 'Arte': '#D9567C', 'Inmobiliaria': '#7357B8', 'Logística': '#2F7A5A', 'Gastronomía': '#B0472D' };

const url = (f) => pathToFileURL(f).href;
const hay = (f) => (f && existsSync(f) ? f : null);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const lista = (dir, max) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.webp')).sort().slice(0, max).map((f) => path.join(dir, f)) : []);

const FUENTES = path.join(RAIZ, 'assets', 'fonts');
const CSS = `
@font-face{font-family:B;font-weight:400 700;src:url(${url(path.join(FUENTES, 'bricolage-grotesque-latin.woff2'))})}
@font-face{font-family:G;font-weight:400 600;src:url(${url(path.join(FUENTES, 'geist-latin.woff2'))})}
@font-face{font-family:M;font-weight:400 500;src:url(${url(path.join(FUENTES, 'geist-mono-latin.woff2'))})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;background:#EDF0F4;font-family:G;color:#0D1117;-webkit-font-smoothing:antialiased}
.post{position:relative;width:1080px;height:1350px;padding:80px 88px;display:flex;flex-direction:column;gap:44px}
.top,.foot{display:flex;justify-content:space-between;align-items:center;gap:24px}
.logo{font-family:B;font-weight:600;font-size:58px;letter-spacing:-.055em;line-height:1}
.aa{position:relative;display:inline-block}
.acc{position:absolute;left:.2em;top:.07em;width:.11em;height:.24em;border-radius:.05em;background:#56B3F2;transform:rotate(38deg);transform-origin:50% 100%}
.lbl{font-family:M;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#5A6472}
.mid{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;position:relative}
.win{width:100%;background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 50px 90px -50px rgba(13,17,23,.55),0 0 0 1px rgba(13,17,23,.06);display:flex;flex-direction:column;min-height:0}
.bar{flex:none;height:40px;display:flex;align-items:center;gap:10px;padding:0 20px;background:#F6F8FA;border-bottom:1px solid #E3E7EC}
.bar i{width:12px;height:12px;border-radius:50%;background:#D5DBE2}
.win img{display:block;width:100%;min-height:0;object-fit:cover;object-position:50% 0}
.phone{position:relative;border-radius:52px;background:#0D1117;padding:14px;box-shadow:0 50px 90px -40px rgba(13,17,23,.6)}
.phone img{display:block;width:100%;height:100%;border-radius:40px;object-fit:cover;object-position:50% 0}
.name{font-family:B;font-weight:500;font-size:60px;letter-spacing:-.04em;line-height:1}
.tags{display:flex;gap:12px;margin-top:18px}
.tag{display:inline-flex;align-items:center;gap:12px;height:46px;padding:0 20px;border-radius:999px;border:2px solid #D5DBE2;background:rgba(255,255,255,.65);font-family:M;font-size:18px;letter-spacing:.06em;text-transform:uppercase;color:#3D4550;white-space:nowrap}
.tag.c::before{content:"";width:12px;height:12px;border-radius:50%;background:var(--c)}
.go{flex:none;width:88px;height:88px;border-radius:50%;background:#56B3F2;display:grid;place-items:center}
.pill{position:absolute;left:24px;top:56px;z-index:2;height:44px;padding:0 18px;border-radius:999px;display:inline-flex;align-items:center;font-family:M;font-size:18px;letter-spacing:.08em;text-transform:uppercase}
`;

const logo = '<span class="logo">man<span class="aa">a<span class="acc"></span></span></span>';
const flecha = '<span class="go"><svg width="34" height="34" viewBox="0 0 16 16" fill="none"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="#0D1117" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const ventana = (img, alto, extra = '') => `<div class="win" style="${extra}"><div class="bar"><i></i><i></i><i></i></div><img src="${url(img)}" style="height:${alto}px"></div>`;

function post(p, etiqueta, medio) {
  const lugar = p.lugar || p.ciudad;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="post">
  <div class="top">${logo}<span class="lbl">${esc(etiqueta)}</span></div>
  <div class="mid">${medio}</div>
  <div class="foot"><div><div class="name">${esc(p.nombre)}</div><div class="tags"><span class="tag c" style="--c:${COLORES[p.rubro] || '#56B3F2'}">${esc(p.rubro)}</span>${lugar ? `<span class="tag">${esc(lugar.split(',')[0].split(' y ')[0])}</span>` : ''}</div></div>${flecha}</div>
  </div></body></html>`;
}

// Alto de la imagen dentro de la ventana de 904 px de ancho, sin pasarse del espacio del medio.
const alto = (w, h, max) => Math.min(max, Math.round((904 * h) / w));

const navegador = await (async () => {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try { return await chromium.launch({ channel, headless: true }); } catch (err) { if (channel === undefined) throw err; }
  }
})();
const page = await navegador.newPage({ viewport: { width: 1080, height: 1350 } });
// Desde about:blank no se leen archivos locales: se arranca en un archivo y setContent se queda en ese origen.
const vacia = path.join(RAIZ, 'redes', '_vacia.html');
mkdirSync(path.dirname(vacia), { recursive: true });
writeFileSync(vacia, '<!DOCTYPE html><title>.</title>');
await page.goto(url(vacia));
rmSync(vacia);
const medir = async (f) => page.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); return [i.naturalWidth, i.naturalHeight]; }, url(f));

let total = 0;
for (const p of proyectos) {
  if (p.visible === false || (pedidos.length && !pedidos.includes(p.slug))) continue;
  const s = p.slug, a = SUELTAS[s];
  const compu = hay(a && path.join(IMG, `${a}-1.webp`)) || hay(path.join(IMG, s, 'home.webp'));
  const celu = hay(a && path.join(IMG, `${a}-m1.webp`)) || hay(path.join(IMG, s, 'movil.webp'));
  const antes = hay(path.join(IMG, s, 'antes-home.webp'));
  const ahora = hay(path.join(IMG, s, 'home.webp')) || compu;
  if (!compu) continue;
  const dir = path.join(RAIZ, 'redes', s, 'posteos');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const hechos = [];
  const sacar = async (nombre, tipo, html) => {
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, nombre), type: 'jpeg', quality: 86 });
    hechos.push({ tipo, archivo: `posteos/${nombre}` });
  };

  const [cw, ch] = await medir(compu);
  if (celu) {
    await sacar('01-portada.jpg', 'Portada', post(p, '(Proyecto)', `<div style="position:relative;width:100%;padding-right:60px;margin-bottom:60px">${ventana(compu, alto(cw, ch, 560), 'width:820px')}<div class="phone" style="position:absolute;right:0;bottom:-80px;width:250px;height:${Math.round(222 * 1013 / 468) + 28}px">
      <img src="${url(celu)}"></div></div>`));
  }
  await sacar('02-inicio.jpg', 'Inicio', post(p, '(Inicio)', ventana(compu, alto(cw, ch, 860))));
  if (celu) await sacar('03-celular.jpg', 'Celular', post(p, '(En el celular)', `<div class="phone" style="height:100%;aspect-ratio:${468 + 28}/${1013 + 28}"><img src="${url(celu)}"></div>`));
  if (antes) {
    const [aw, ah] = await medir(antes);
    const [nw, nh] = await medir(ahora);
    const h = 390;
    const mitad = (img, w, hh, txt, fondo, color) => `<div style="position:relative;width:${Math.round(h * 1.6)}px"><span class="pill" style="background:${fondo};color:${color}">${txt}</span>${ventana(img, Math.min(h, Math.round((Math.round(h * 1.6) * hh) / w)))}</div>`;
    await sacar('04-antes-ahora.jpg', 'Antes y ahora', post(p, '(Antes y ahora)', `${mitad(antes, aw, ah, 'Antes', '#FFFFFF', '#3D4550')}${mitad(ahora, nw, nh, 'Ahora', '#56B3F2', '#0D1117')}`));
  }
  let n = 0;
  for (const f of lista(path.join(RAIZ, 'redes', s, 'secciones'), 6)) {
    const [w, h] = await medir(f);
    n += 1;
    await sacar(`seccion-${String(n).padStart(2, '0')}.jpg`, `Sección ${n}`, post(p, `(Sección ${String(n).padStart(2, '0')})`, ventana(f, alto(w, h, 860))));
  }
  n = 0;
  for (const f of lista(path.join(RAIZ, 'redes', s, 'paginas'), 3)) {
    const [w, h] = await medir(f);
    n += 1;
    await sacar(`pagina-${String(n).padStart(2, '0')}.jpg`, `Página ${n}`, post(p, `(Página ${String(n).padStart(2, '0')})`, ventana(f, alto(w, h, 860))));
  }
  writeFileSync(path.join(RAIZ, 'redes', s, 'posteos.json'), JSON.stringify(hechos, null, 2));
  total += hechos.length;
  console.log(`${s}: ${hechos.length} posteos`);
}
await navegador.close();
console.log(`Listo: ${total} posteos en redes/<slug>/posteos/`);
