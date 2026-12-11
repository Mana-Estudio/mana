// Arma los posteos de Instagram (1080×1350, 4:5) de los servicios que rodean a la web, en la marca de Maná y con las
// mismas ilustraciones del sitio (herramientas/sitio/alrededor.mjs). El texto sale de servicios.mjs: si cambia una
// página, se vuelve a correr y los posteos dicen lo mismo.
//
//   node herramientas/proyectos/posteos-servicios.mjs
//
// Deja en redes/servicios/:
//   posteos/01-recorrido.jpg   la web en el medio y los cinco pasos del recorrido del cliente
//   posteos/02-servicios.jpg   las seis ilustraciones juntas
//   <slug>/posteos/            un carrusel por servicio: portada (su ilustración), para quién es, qué incluye y cómo
//                              trabajamos (en la tienda: qué incluye y la gestión)
// y un posteos.json en cada carpeta, para el banco de posteos del admin (se suben con `npm --prefix ../mana-admin run banco`). Los textos para acompañarlos
// están en redes/servicios/textos.md (a mano).

import { chromium } from 'playwright-core';
import { readFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SERVICIOS, ETAPAS } from '../sitio/datos.mjs';
import { PAGINAS } from '../sitio/servicios.mjs';
import { escenario, CON_TARJETA, ico, ICONO_SERVICIO } from '../sitio/alrededor.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const SALIDA = path.join(RAIZ, 'redes', 'servicios');
const url = (f) => pathToFileURL(f).href;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// En el sitio algunos textos llevan links: en el posteo va solo el texto.
const plano = (s) => esc(String(s).replace(/<[^>]+>/g, ''));
const dos = (n) => String(n).padStart(2, '0');
const etapa = (s) => ETAPAS.find((e) => e.clave === s.etapa);

// Los estilos del sitio (las ilustraciones son .ms-), con las fuentes apuntando a los archivos.
const SITIO_CSS = readFileSync(path.join(RAIZ, 'assets', 'css', 'styles.css'), 'utf8')
  .replace(/url\("\/assets\/fonts\//g, `url("${url(path.join(RAIZ, 'assets', 'fonts'))}/`);

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{--mana:#56B3F2;width:1080px;height:1350px;overflow:hidden;background:#EDF0F4;font-family:'Geist',sans-serif;color:#0D1117;-webkit-font-smoothing:antialiased}
.post{position:relative;width:1080px;height:1350px;padding:80px 88px;display:flex;flex-direction:column;gap:44px}
.top,.foot{display:flex;justify-content:space-between;align-items:center;gap:24px}
.foot{align-items:flex-end}
.logo{font-family:'Bricolage Grotesque';font-weight:600;font-size:58px;letter-spacing:-.055em;line-height:1}
.aa{position:relative;display:inline-block}
.acc{position:absolute;left:.2em;top:.07em;width:.11em;height:.24em;border-radius:.05em;background:#56B3F2;transform:rotate(38deg);transform-origin:50% 100%}
.lbl{font-family:'Geist Mono';font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#5A6472}
.mid{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:28px;position:relative}
.name{font-family:'Bricolage Grotesque';font-weight:500;font-size:60px;letter-spacing:-.04em;line-height:1}
.tags{display:flex;gap:12px;margin-top:18px}
.tag{display:inline-flex;align-items:center;gap:12px;height:46px;padding:0 20px;border-radius:999px;border:2px solid #D5DBE2;background:rgba(255,255,255,.65);font-family:'Geist Mono';font-size:18px;letter-spacing:.06em;text-transform:uppercase;color:#3D4550;white-space:nowrap}
.tag.c::before{content:"";width:12px;height:12px;border-radius:50%;background:#56B3F2}
.go{flex:none;width:88px;height:88px;border-radius:50%;background:#56B3F2;display:grid;place-items:center}

/* Portada: la ilustración del sitio, grande */
.ilus{width:904px;border-radius:28px;overflow:hidden;box-shadow:0 50px 90px -50px rgba(13,17,23,.55),0 0 0 1px rgba(13,17,23,.06)}
.ilus .ms-stage{width:904px}

/* Texto */
.lead{font-family:'Bricolage Grotesque';font-weight:500;font-size:56px;letter-spacing:-.035em;line-height:1.08;text-wrap:balance}
.lead.sm{font-size:44px;line-height:1.12}
.checks{display:flex;flex-direction:column;margin-top:24px}
.checks li{list-style:none;display:flex;gap:24px;align-items:flex-start;padding:26px 0;border-top:2px solid #D5DBE2;font-size:31px;line-height:1.35;color:#1F2630;text-wrap:pretty}
.ok{flex:none;width:44px;height:44px;margin-top:-2px;border-radius:50%;background:#56B3F2;display:grid;place-items:center}
.items{display:flex;flex-direction:column}
.items li{list-style:none;display:grid;grid-template-columns:20px 1fr;column-gap:26px;padding:24px 0;border-top:2px solid #D5DBE2}
.items li:first-child{border-top:0;padding-top:0}
.items li::before{content:"";grid-row:1/3;width:14px;height:14px;margin-top:14px;border-radius:50%;background:#56B3F2}
.items b{font-family:'Bricolage Grotesque';font-weight:500;font-size:40px;letter-spacing:-.03em;line-height:1.1}
.items span{margin-top:8px;font-size:26px;line-height:1.38;color:#3D4550;text-wrap:pretty}
.items.n6 li{padding:18px 0}.items.n6 b{font-size:36px}.items.n6 span{font-size:24px}
.items.after{margin-top:12px}
.steps{position:relative;display:flex;flex-direction:column}
.steps::before{content:"";position:absolute;left:35px;top:36px;bottom:60px;width:2px;background:linear-gradient(#56B3F2,#D5DBE2)}
.steps li{position:relative;list-style:none;display:grid;grid-template-columns:72px 1fr;column-gap:32px;padding:0 0 34px}
.steps li:last-child{padding-bottom:0}
.num{grid-row:1/3;width:72px;height:72px;border-radius:50%;background:#FFFFFF;box-shadow:0 0 0 2px #D5DBE2;display:grid;place-items:center;font-family:'Geist Mono';font-size:22px;letter-spacing:.04em;color:#0D1117}
.steps li:first-child .num{background:#56B3F2;box-shadow:none}
.steps b{padding-top:6px;font-family:'Bricolage Grotesque';font-weight:500;font-size:40px;letter-spacing:-.03em;line-height:1.1}
.steps span{margin-top:6px;font-size:26px;line-height:1.38;color:#3D4550;text-wrap:pretty}

/* El recorrido, de noche */
.night{background:radial-gradient(70% 55% at 30% 52%,rgba(86,179,242,.2),rgba(86,179,242,0) 70%),#07182B;color:#FFFFFF}
.night .lbl{color:rgba(255,255,255,.62)}
.night .tag{border-color:rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:rgba(255,255,255,.86)}
.big{font-family:'Bricolage Grotesque';font-weight:500;font-size:92px;letter-spacing:-.04em;line-height:.98;text-wrap:balance}
.route{position:relative;display:flex;flex-direction:column;gap:26px;margin-top:34px}
.route::before{content:"";position:absolute;left:43px;top:30px;bottom:30px;width:2px;background:linear-gradient(rgba(255,255,255,.16),rgba(86,179,242,.85) 50%,rgba(255,255,255,.16))}
.st{position:relative;display:grid;grid-template-columns:88px 1fr;column-gap:34px;align-items:center}
.node{justify-self:center;width:60px;height:60px;border-radius:50%;background:#0F2A45;box-shadow:0 0 0 2px rgba(255,255,255,.14);display:grid;place-items:center;color:rgba(255,255,255,.9)}
.st.web .node{width:88px;height:88px;background:#56B3F2;color:#0D1117;box-shadow:0 0 0 10px rgba(86,179,242,.18),0 0 56px rgba(86,179,242,.5)}
.st i{display:block;font-style:normal;font-family:'Geist Mono';font-size:20px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.st b{display:block;margin-top:6px;font-family:'Bricolage Grotesque';font-weight:500;font-size:38px;letter-spacing:-.03em;line-height:1.1}
.st.web b{font-size:52px;color:#56B3F2}

/* Los seis */
.grid{display:grid;grid-template-columns:repeat(3,288px);gap:36px 20px;margin-top:40px}
.tile .ms-stage{width:288px;border-radius:18px;box-shadow:0 30px 50px -34px rgba(13,17,23,.5),0 0 0 1px rgba(13,17,23,.06)}
.tile>.tn{display:block;margin-top:16px;font-family:'Bricolage Grotesque';font-weight:500;font-size:28px;letter-spacing:-.025em;line-height:1.1}
.tile>.te{display:block;margin-top:6px;font-family:'Geist Mono';font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:#5A6472}
`;

const logo = '<span class="logo">man<span class="aa">a<span class="acc"></span></span></span>';
const flecha = (color = '#0D1117') => `<span class="go"><svg width="34" height="34" viewBox="0 0 16 16" fill="none"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
const tilde = '<span class="ok"><svg width="22" height="22" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5l3 3 6-7" stroke="#0D1117" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

function post({ etiqueta, medio, nombre, tags = [], clase = '' }) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${SITIO_CSS}${CSS}</style></head><body class="${clase}"><div class="post ${clase}">
  <div class="top">${logo}<span class="lbl">(${esc(etiqueta)})</span></div>
  <div class="mid">${medio}</div>
  <div class="foot"><div><div class="name">${esc(nombre)}</div>${tags.length ? `<div class="tags">${tags.map(([t, c]) => `<span class="tag${c ? ' c' : ''}">${esc(t)}</span>`).join('')}</div>` : ''}</div>${flecha()}</div>
  </div></body></html>`;
}

// ---------- Lo que va en cada carrusel ----------
const bloque = (g, re) => g.bloques.find((b) => re.test(b.h));
const lista = (items) => `<ul class="items${items.length > 5 ? ' n6' : ''}">${items.map(([t, d]) => `<li><b>${plano(t)}</b><span>${plano(d)}</span></li>`).join('')}</ul>`;

function carrusel(s) {
  const g = PAGINAS[s.slug];
  const e = etapa(s);
  const nuevo = s.grupo === 'alrededor';
  const pie = { nombre: s.es.nombre, tags: [[e ? e.nombre : 'Servicio', true], [nuevo ? 'Servicio nuevo' : 'Ahora con gestión']] };
  const pieCorto = { nombre: s.es.nombre, tags: [[e ? e.nombre : 'Servicio', true]] };
  const posteos = [['01-portada.jpg', 'Portada', post({ etiqueta: 'Servicio', medio: `<div class="ilus">${escenario(s)}</div>`, ...pie })]];

  const quien = bloque(g, /Para quién/);
  if (quien) {
    posteos.push(['02-para-quien.jpg', 'Para quién es', post({ etiqueta: 'Para quién es', ...pieCorto, medio: `<p class="lead">${plano(quien.p[0])}</p>
<ul class="checks">${quien.checks.map((c) => `<li>${tilde}<span>${plano(c)}</span></li>`).join('')}</ul>` })]);
  }
  const incluye = bloque(g, /Qué incluye/);
  if (incluye) posteos.push([`${dos(posteos.length + 1)}-incluye.jpg`, 'Qué incluye', post({ etiqueta: 'Qué incluye', ...pieCorto, medio: lista(incluye.lista) })]);
  const pasos = bloque(g, /Cómo trabajamos/);
  if (pasos) {
    posteos.push([`${dos(posteos.length + 1)}-proceso.jpg`, 'Cómo trabajamos', post({ etiqueta: 'Cómo trabajamos', ...pieCorto, medio: `<ol class="steps">${pasos.pasos.map(([t, d], i) => `<li><span class="num">${dos(i + 1)}</span><b>${plano(t)}</b><span>${plano(d)}</span></li>`).join('')}</ol>` })]);
  }
  const gestion = bloque(g, /gestionamos/);
  if (gestion) {
    posteos.push([`${dos(posteos.length + 1)}-gestion.jpg`, 'La gestión', post({ etiqueta: 'Después, la gestionamos', ...pieCorto, medio: `<p class="lead sm">${plano(gestion.p[0])}</p>${lista(gestion.lista).replace('class="items', 'class="items after')}` })]);
  }
  return posteos;
}

function recorrido() {
  const filas = ETAPAS.map((e) => {
    const esWeb = e.clave === 'eligen';
    const servicios = SERVICIOS.filter((s) => s.etapa === e.clave);
    const icono = esWeb ? 'web' : ICONO_SERVICIO[(servicios[0] || {}).mockup] || 'web';
    // "Redes sociales, contenido para redes y videos"
    const nombres = servicios.map((s, i) => (i ? s.es.menu.charAt(0).toLowerCase() + s.es.menu.slice(1) : s.es.menu));
    const que = esWeb ? 'Tu web' : nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}` : nombres[0];
    return `<div class="st${esWeb ? ' web' : ''}"><span class="node">${ico(icono, esWeb ? 38 : 28)}</span><span><i>${esc(e.nombre)}</i><b>${esc(que)}</b></span></div>`;
  }).join('');
  return post({
    etiqueta: 'Servicios', clase: 'night',
    nombre: 'Un equipo para cada paso', tags: [['Coordinado por Santiago y Damián', true]],
    medio: `<h1 class="big">Tu web, y todo lo que la rodea.</h1><div class="route">${filas}</div>`,
  });
}

function losSeis() {
  const tiles = CON_TARJETA().map((s) => `<div class="tile">${escenario(s)}<span class="tn">${esc(s.es.menu)}</span><span class="te">${esc(etapa(s).nombre)}</span></div>`).join('');
  return post({
    etiqueta: 'Servicios', nombre: 'manaestudio.ar/servicios',
    medio: `<h1 class="big" style="font-size:80px">Además de tu web, nos ocupamos de esto.</h1><div class="grid">${tiles}</div>`,
  });
}

// ---------- Sacar las fotos ----------
const navegador = await (async () => {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try { return await chromium.launch({ channel, headless: true }); } catch (err) { if (channel === undefined) throw err; }
  }
})();
const page = await navegador.newPage({ viewport: { width: 1080, height: 1350 } });
// Desde about:blank no se leen archivos locales: se arranca en un archivo y setContent se queda en ese origen.
mkdirSync(SALIDA, { recursive: true });
const vacia = path.join(SALIDA, '_vacia.html');
writeFileSync(vacia, '<!DOCTYPE html><title>.</title>');
await page.goto(url(vacia));
rmSync(vacia);

async function carpeta(dir, lista) {
  rmSync(path.join(dir, 'posteos'), { recursive: true, force: true });
  mkdirSync(path.join(dir, 'posteos'), { recursive: true });
  const hechos = [];
  for (const [nombre, tipo, html] of lista) {
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, 'posteos', nombre), type: 'jpeg', quality: 88 });
    hechos.push({ tipo, archivo: `posteos/${nombre}` });
  }
  writeFileSync(path.join(dir, 'posteos.json'), JSON.stringify(hechos, null, 2));
  return hechos.length;
}

let total = await carpeta(SALIDA, [['01-recorrido.jpg', 'Recorrido', recorrido()], ['02-servicios.jpg', 'Los servicios', losSeis()]]);
for (const s of CON_TARJETA()) {
  const n = await carpeta(path.join(SALIDA, s.slug), carrusel(s));
  console.log(`${s.slug}: ${n} posteos`);
  total += n;
}
await navegador.close();
console.log(`Listo: ${total} posteos en redes/servicios/`);
