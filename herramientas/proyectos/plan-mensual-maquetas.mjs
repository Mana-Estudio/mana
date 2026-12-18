// Las piezas con las que se arman las imágenes del plan mensual (plan-mensual.mjs): la hoja de estilos, el marco de cada
// formato y una maqueta por cosa que se muestra (chat, ficha de Google, agenda, calendario…). Todo es HTML y CSS en la
// marca de Maná: nada de stock ni de imágenes hechas con IA. Los negocios y las personas de las maquetas son inventados.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const url = (f) => pathToFileURL(f).href;
const FUENTES = readFileSync(path.join(RAIZ, 'assets', 'css', 'styles.css'), 'utf8')
  .match(/@font-face\s*\{[^}]*\}/g)
  .join('\n')
  .replace(/url\("\/assets\/fonts\//g, `url("${url(path.join(RAIZ, 'assets', 'fonts'))}/`);

export const TAMANO = { post: [1080, 1350], historia: [1080, 1920] };

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#777;font-family:'Geist',sans-serif;color:#0D1117;-webkit-font-smoothing:antialiased}
ul,ol{list-style:none}
i,em{font-style:normal}
.c{--fondo:#EDF0F4;--tinta:#0D1117;--texto:#3D4550;--suave:#5A6472;--linea:#D5DBE2;position:relative;width:1080px;overflow:hidden;display:flex;flex-direction:column;background:var(--fondo);color:var(--tinta)}
.c.post{height:1350px;padding:80px 88px 72px}
/* En la historia, 250 px libres arriba y abajo: ahí van los íconos de Instagram. */
.c.historia{height:1920px;padding:256px 88px 262px}
.papel{--fondo:#FAFBFC}
.azul{--fondo:#56B3F2;--texto:#0D1117;--suave:#0D1117;--linea:rgba(13,17,23,.22)}
.noche{--fondo:#07182B;--tinta:#FFFFFF;--texto:rgba(255,255,255,.8);--suave:rgba(255,255,255,.66);--linea:rgba(255,255,255,.18);background:radial-gradient(75% 55% at 78% 78%,rgba(86,179,242,.24),rgba(86,179,242,0) 70%),#07182B}
.tinta{--fondo:#0D1117;--tinta:#FFFFFF;--texto:rgba(255,255,255,.78);--suave:rgba(255,255,255,.62);--linea:rgba(255,255,255,.18)}

.top{position:relative;z-index:5;display:flex;justify-content:space-between;align-items:center;flex:none}
.logo{font-family:'Bricolage Grotesque';font-weight:600;font-size:62px;letter-spacing:-.055em;line-height:1}
.historia .logo{font-size:72px}
.aa{position:relative;display:inline-block}
.acc{position:absolute;left:.2em;top:.07em;width:.11em;height:.24em;border-radius:.05em;background:#56B3F2;transform:rotate(38deg);transform-origin:50% 100%}
.azul .acc{background:#FFFFFF}
.lbl{font-family:'Geist Mono';font-size:23px;letter-spacing:.08em;text-transform:uppercase;color:var(--suave)}
.historia .lbl{font-size:26px}
.foot{position:relative;z-index:5;flex:none;display:flex;justify-content:space-between;align-items:center;font-family:'Geist Mono';font-size:22px;letter-spacing:.06em;text-transform:uppercase;color:var(--suave)}
.historia .foot{font-size:25px}
.foot span:first-child{display:inline-flex;align-items:center;gap:14px}
.foot span:first-child::before{content:"";width:14px;height:14px;border-radius:50%;background:#56B3F2}
.azul .foot span:first-child::before{background:#0D1117}

h1{position:relative;z-index:4;font-family:'Bricolage Grotesque';font-weight:500;letter-spacing:-.048em;line-height:.96;text-wrap:balance}
h1 u{white-space:nowrap;text-decoration:none;background:linear-gradient(#56B3F2,#56B3F2) 0 88%/100% .26em no-repeat;padding:0 .04em;margin:0 -.04em}
.azul h1 u{background-image:linear-gradient(#FFFFFF,#FFFFFF)}
.noche h1 u,.tinta h1 u{background:none;color:#56B3F2}
.lead{position:relative;z-index:4;font-size:37px;line-height:1.42;color:var(--texto);text-wrap:pretty}
.historia .lead{font-size:43px;line-height:1.38}
.lead b{font-weight:600;color:var(--tinta)}
.tit{flex:none;display:flex;flex-direction:column;gap:30px}
.historia .tit{gap:38px}
.mid{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center}
.mid>*{flex:none}
.mid.abajo{justify-content:flex-end}.mid.arriba{justify-content:flex-start}

/* Tarjetas */
.card{background:#FFFFFF;color:#0D1117;border-radius:36px;box-shadow:0 2px 6px rgba(13,17,23,.05),0 44px 80px -36px rgba(13,17,23,.34)}
.noche .card,.tinta .card{box-shadow:0 44px 90px -30px rgba(0,0,0,.6)}
.abs{position:absolute}
.gris{color:#5A6472}
.ok{color:#1F7A50}.mal{color:#B3392F}
.mono{font-family:'Geist Mono';letter-spacing:.04em}
.est{display:inline-flex;gap:.1em;vertical-align:-.12em}
.est svg{width:1em;height:1em}

/* Chat */
.chat{overflow:hidden;display:flex;flex-direction:column}
.chat header{display:flex;align-items:center;gap:24px;padding:28px 34px;background:#0F2A45;color:#FFFFFF}
.av{flex:none;width:76px;height:76px;border-radius:50%;background:#56B3F2;color:#0D1117;display:grid;place-items:center;font-weight:600;font-size:28px}
.chat header b{display:block;font-size:34px;font-weight:600;line-height:1.2}
.chat header em{font-size:26px;color:#9FD8C4}
.chat .cu{display:flex;flex-direction:column;gap:20px;padding:34px;background:#EEF3F7;flex:1}
.bub{max-width:84%;padding:22px 28px;border-radius:32px;font-size:35px;line-height:1.34;align-self:flex-start;background:#FFFFFF;border-bottom-left-radius:8px;box-shadow:0 2px 4px rgba(13,17,23,.05);color:#0D1117;text-wrap:pretty}
.bub.n{align-self:flex-end;background:#D2EAFC;border-radius:32px;border-bottom-right-radius:8px}
.bub time{display:block;margin-top:8px;text-align:right;font:400 23px/1 'Geist Mono';color:#5A6472}
.bts{display:flex;gap:14px;align-self:flex-end;flex-wrap:wrap;justify-content:flex-end}
.bts span{padding:17px 30px;border-radius:99px;border:3px solid #1E73B8;background:#FFFFFF;color:#1E73B8;font-size:31px;font-weight:500}
.bts .on{background:#1E73B8;color:#FFFFFF}

/* Aviso del celular */
.noti{display:grid;grid-template-columns:84px 1fr auto;column-gap:26px;align-items:start;padding:30px 34px;border-radius:40px;background:rgba(255,255,255,.96);color:#0D1117;box-shadow:0 30px 60px -28px rgba(13,17,23,.45)}
.noti .ic{grid-row:1/3;width:84px;height:84px;border-radius:22px;display:grid;place-items:center;background:#56B3F2;color:#0D1117}
.noti b{font-size:33px;font-weight:600;line-height:1.25}
.noti time{font:400 24px/1.7 'Geist Mono';color:#5A6472}
.noti p{grid-column:2/4;margin-top:5px;font-size:34px;line-height:1.34;color:#262E38;text-wrap:pretty}
.noti.opaca{opacity:.55}
.pila{display:flex;flex-direction:column;gap:22px}

/* Buscador y resultados */
.busca{display:flex;align-items:center;gap:28px;height:128px;padding:0 44px;border-radius:99px;background:#FFFFFF;color:#0D1117;font-size:45px;white-space:nowrap;box-shadow:0 2px 6px rgba(13,17,23,.05),0 34px 64px -34px rgba(13,17,23,.4)}
.busca svg{flex:none;color:#5A6472}
.cur{display:inline-block;width:5px;height:1.15em;margin-left:6px;background:#1E73B8;vertical-align:-.2em;border-radius:3px}
.res{display:grid;grid-template-columns:72px 1fr;column-gap:28px;align-items:center;padding:30px 36px}
.res+.res{border-top:2px solid #E3E7EC}
.res .n{font:400 30px/1 'Geist Mono';color:#5A6472}
.res b{font-size:38px;font-weight:600;line-height:1.2}
.res p{margin-top:8px;font-size:29px;color:#3D4550}
.barra{display:block;height:20px;border-radius:99px;background:#DDE3EA}
.barra+.barra{margin-top:16px}

/* Ficha de Google */
.ficha{overflow:hidden}
.ficha .inf{padding:36px 42px 42px}
.ficha h3{font-family:'Bricolage Grotesque';font-weight:600;font-size:56px;letter-spacing:-.03em;line-height:1.05}
.ficha .ren{display:flex;align-items:center;gap:14px;margin-top:16px;font-size:34px}
.ficha .ren b{font-weight:600}
.ficha .bt{display:flex;gap:14px;margin-top:30px}
.ficha .bt span{display:inline-flex;align-items:center;gap:12px;padding:18px 26px;border-radius:99px;border:2px solid #C9D1DA;font-size:29px;font-weight:500;white-space:nowrap}
.ficha .bt .on{background:#0D1117;border-color:#0D1117;color:#FFFFFF}
.ficha .bt .no{border-style:dashed;color:#5A6472}
.mapa{position:relative;overflow:hidden;background:#DCE8F1}
.mapa svg.r{position:absolute;inset:0;width:100%;height:100%}
.pin{position:absolute;width:26px;height:26px;margin:-13px;border-radius:50%;background:#7C8794;box-shadow:0 0 0 8px rgba(255,255,255,.92)}
.yo{position:absolute;width:0;height:0;z-index:2}
.yo::before{content:"";position:absolute;left:-58px;top:-140px;width:116px;height:116px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#0D1117;box-shadow:0 16px 34px rgba(13,17,23,.3)}
.yo::after{content:"";position:absolute;left:-22px;top:-104px;width:44px;height:44px;border-radius:50%;background:#56B3F2}
.yo em{position:absolute;left:76px;top:-112px;padding:13px 26px;border-radius:99px;background:#0D1117;color:#FFFFFF;font-size:32px;font-weight:500;white-space:nowrap}

/* Reseña */
.rs{padding:38px 42px}
.rs .q{display:flex;align-items:center;gap:22px;font-size:34px;font-weight:600}
.rs .q .av{width:72px;height:72px;background:#E3E7EC}
.rs .est{font-size:46px;margin-top:22px}
.rs p{margin-top:16px;font-size:36px;line-height:1.38;text-wrap:pretty}
.rs .rp{margin-top:26px;padding:26px 30px;border-radius:24px;background:#EEF3F7;font-size:33px;line-height:1.38;color:#262E38}
.rs .rp b{display:block;margin-bottom:6px;font-weight:600;color:#0D1117}

/* Agenda */
.ag{padding:18px 40px}
.ag li{display:grid;grid-template-columns:150px 1fr auto;align-items:center;padding:26px 0;font-size:36px}
.ag li+li{border-top:2px solid #E3E7EC}
.ag .h{font-family:'Geist Mono';font-size:33px;color:#3D4550}
.ag b{font-weight:500}
.ag .e{display:inline-flex;align-items:center;gap:10px;padding:10px 22px;border-radius:99px;font-size:27px;font-weight:500;background:#DDF1E7;color:#17613F}
.ag .e.p{background:#EEF1F4;color:#3D4550}
.ag .e.l{background:#D2EAFC;color:#124D7D}
.ag li.vac{margin:0 -22px;padding:26px 22px;border-radius:22px;border:3px dashed #B3392F!important;background:#FCF1EF}
.ag li.vac b{color:#B3392F}
.ag li.vac+li{border-top:0}
.ag .e.v{background:transparent;color:#B3392F;padding-right:0}

/* Notas con tildes */
.nt{padding:20px 44px}
.nt h4{padding:24px 0 12px;font-family:'Bricolage Grotesque';font-weight:600;font-size:44px;letter-spacing:-.03em}
.nt li{display:flex;align-items:center;gap:28px;padding:25px 0;font-size:40px;line-height:1.25}
.nt li+li{border-top:2px solid #E3E7EC}
.nt i{flex:none;width:52px;height:52px;border-radius:50%;border:4px solid #AEB8C3;display:grid;place-items:center}
.nt .on i{border-color:#56B3F2;background:#56B3F2}

/* Listas de texto */
.li{display:flex;flex-direction:column}
.li li{display:grid;grid-template-columns:34px 1fr;column-gap:22px;padding:27px 0;border-top:2px solid var(--linea)}
.li li:first-child{border-top:0;padding-top:0}.li li:last-child{padding-bottom:0}
.li li::before{content:"";width:12px;height:30px;margin:10px 0 0 8px;border-radius:5px;background:#56B3F2;transform:rotate(38deg)}
.azul .li li::before{background:#FFFFFF}
.li b{font-family:'Bricolage Grotesque';font-weight:500;font-size:45px;letter-spacing:-.03em;line-height:1.1}
.li span{grid-column:2;margin-top:8px;font-size:32px;line-height:1.36;color:var(--texto);text-wrap:pretty}
.historia .li b{font-size:54px}.historia .li span{font-size:38px}
.li.ap li{padding:19px 0}.li.ap b{font-size:42px}.li.ap span{font-size:30px;margin-top:4px}

/* Días */
.dias li{display:grid;grid-template-columns:256px 1fr;align-items:baseline;padding:25px 0;border-top:3px solid rgba(13,17,23,.85)}
.dias i{font-family:'Geist Mono';font-size:30px;text-transform:uppercase;letter-spacing:.04em}
.dias b{font-weight:500;font-size:38px;line-height:1.28;text-wrap:pretty}

/* Calendario del mes */
.cal{padding:36px 38px 34px}
.cal .cb{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
.cal h4{font-family:'Bricolage Grotesque';font-weight:600;font-size:46px;letter-spacing:-.03em}
.cal .ref{display:flex;gap:26px;font-size:28px;color:#3D4550}
.cal .ref span{display:inline-flex;align-items:center;gap:12px}
.cal .ref i{width:26px;height:26px;border-radius:8px;background:#56B3F2}
.cal .ref .r i{background:#0D1117}
.cal .g{display:grid;grid-template-columns:repeat(7,1fr);gap:13px}
.cal .g>em{text-align:center;font:400 25px/1.5 'Geist Mono';color:#5A6472}
.cal .d{aspect-ratio:1;border-radius:20px;background:#F1F4F7;display:grid;place-items:center}
.cal .d.p{background:#56B3F2}.cal .d.r{background:#0D1117;color:#FFFFFF}

/* Perfil de Instagram */
.ig{overflow:hidden}
.ig header{display:flex;align-items:center;gap:26px;padding:34px 38px 28px}
.ig header .av{width:108px;height:108px;font-size:38px}
.ig header b{display:block;font-size:38px;font-weight:600}
.ig header em{font-size:30px;color:#5A6472}
.ig .g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.ig .g i{aspect-ratio:1;position:relative;display:flex;align-items:flex-end;padding:20px;font:600 32px/1.04 'Bricolage Grotesque';letter-spacing:-.02em;color:#FFFFFF}

/* Pantallas */
.cel{position:relative;overflow:hidden;border-radius:72px;background:#07182B;box-shadow:0 0 0 14px #0D1117,0 60px 90px -40px rgba(13,17,23,.6)}
.noche .cel,.tinta .cel{box-shadow:0 0 0 14px #1B2A3C,0 60px 90px -40px rgba(0,0,0,.8)}
.cel img{display:block;width:100%}
.ven{overflow:hidden;border-radius:30px;background:#FFFFFF;box-shadow:0 0 0 2px rgba(13,17,23,.07),0 50px 90px -40px rgba(13,17,23,.5)}
.ven .bh{display:flex;align-items:center;gap:12px;height:66px;padding:0 28px;background:#F4F6F8;font-size:26px;color:#5A6472}
.ven .bh i{width:18px;height:18px;border-radius:50%;background:#CDD5DD}
.ven .bh span{margin-left:18px}
.ven img{display:block;width:100%}
.pant{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:110px 34px 0;background:linear-gradient(180deg,#0F2A45,#07182B)}

/* Globos */
.gl{position:absolute;padding:26px 38px;border-radius:40px;background:#FFFFFF;color:#0D1117;font-size:42px;white-space:nowrap;box-shadow:0 28px 54px -28px rgba(13,17,23,.4)}
.gl::after{content:"";position:absolute;left:34px;bottom:-14px;width:34px;height:34px;background:inherit;border-radius:0 0 0 34px}
.gl.k{background:#0D1117;color:#FFFFFF}.gl.b{background:#56B3F2}
.gl.d::after{left:auto;right:34px;border-radius:0 0 34px 0}

/* Dos columnas */
.dos{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.col{padding:36px 36px 40px;border-radius:36px;background:#FFFFFF;color:#0D1117}
.col.a{background:#56B3F2}.col.a li{border-color:rgba(13,17,23,.22)}
.col.k{background:#0D1117;color:#FFFFFF}
.col h4{font-family:'Bricolage Grotesque';font-weight:600;font-size:50px;letter-spacing:-.035em;margin-bottom:14px}
.col li{padding:20px 0;border-top:2px solid #E3E7EC;font-size:33px;line-height:1.3;text-wrap:pretty}
.col.k li{border-color:rgba(255,255,255,.2)}

/* Historias informativas (las que quedan fijas en una destacada): el ejemplo en el medio y los datos siempre abajo */
.mid>.ej{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;padding-bottom:48px}
.datos li,.indice li{display:grid;align-items:center;border-top:2px solid var(--linea)}
.datos li{grid-template-columns:34px 1fr;column-gap:22px;padding:26px 0;font-size:43px;font-weight:500;line-height:1.2}
.datos li:last-child{padding-bottom:0}
.datos li::before{content:"";width:12px;height:30px;margin-left:8px;border-radius:5px;background:#56B3F2;transform:rotate(38deg)}
.azul .datos li::before{background:#FFFFFF}
.indice li{grid-template-columns:96px 1fr auto;padding:25px 0;font-family:'Bricolage Grotesque';font-weight:500;font-size:54px;letter-spacing:-.035em;line-height:1.1}
.indice li:last-child{padding-bottom:0}
.indice i{font:400 28px/1 'Geist Mono';letter-spacing:.04em;color:#56B3F2}
.indice em{font:400 25px/1 'Geist Mono';letter-spacing:.06em;text-transform:uppercase;color:var(--suave)}
h1 .tag{margin-left:26px;font-family:'Geist';letter-spacing:0;line-height:1.2;vertical-align:.32em}
.li.am li{padding:42px 0}.li.am b{font-size:60px}.li.am span{font-size:41px;margin-top:12px}
.pasos li{display:grid;grid-template-columns:96px 1fr;padding:38px 0;border-top:3px solid rgba(13,17,23,.85)}
.pasos i{font:400 34px/1.6 'Geist Mono'}
.pasos b{font-family:'Bricolage Grotesque';font-weight:500;font-size:58px;letter-spacing:-.035em;line-height:1.08}
.pasos span{grid-column:2;margin-top:12px;font-size:40px;line-height:1.36;text-wrap:pretty}
.pild{display:inline-flex;align-items:center;gap:30px;padding:18px 18px 18px 48px;border-radius:99px;background:#0D1117;color:#FFFFFF;font-size:42px;font-weight:500;align-self:flex-start}
.pild i{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:#56B3F2;color:#0D1117}

/* El acento, gigante */
.ace{position:absolute;z-index:0;border-radius:999px;background:#56B3F2;transform:rotate(38deg)}
.anillo{position:absolute;z-index:0;border-radius:50%;border:3px solid rgba(13,17,23,.13)}
/* Cierre de la historia */
.resp{align-self:flex-end;padding:40px 64px 46px;border-radius:72px 72px 18px 72px;background:#0D1117;color:#FFFFFF;font-family:'Bricolage Grotesque';font-weight:500;letter-spacing:-.04em;line-height:1}
.tag{display:inline-flex;align-items:center;gap:14px;padding:16px 28px;border-radius:99px;background:#0D1117;color:#FFFFFF;font-size:30px;font-weight:500;white-space:nowrap}
.tag.m{background:#B3392F}.tag.b{background:#56B3F2;color:#0D1117}
`;

// ---------- Íconos ----------
const TRAZO = {
  lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  chat: '<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z"/>',
  agenda: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
  tel: '<path d="M6.6 3.5h2.6l1.5 4-2 1.4a10 10 0 0 0 6.4 6.4l1.4-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
  ruta: '<path d="M12 3l8 8-8 8-8-8z"/><path d="M10 13v-2h4l-1.5-1.5M14 11l-1.5 1.5"/>',
  globo: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5z"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  persona: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  aviso: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2h.01"/>',
};
export const ico = (k, s = 40, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${TRAZO[k]}</svg>`;
export const estrellas = (n = 5) => `<span class="est">${[1, 2, 3, 4, 5].map((i) => `<svg viewBox="0 0 24 24"><path fill="${i <= n ? '#F2A91B' : '#D5DBE2'}" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>`).join('')}</span>`;

// ---------- Maquetas ----------
const st = (s) => (s ? ` style="${s}"` : '');
// mensajes: ['c', texto, hora] el cliente · ['n', texto, hora] el negocio · ['b', [opciones], elegida]
export const chat = (mensajes, { nombre = 'Tu negocio', sub = 'en línea', ini = 'TN', s = '' } = {}) => `<div class="card chat"${st(s)}><header><span class="av">${ini}</span><span><b>${nombre}</b><em>${sub}</em></span></header><div class="cu">${mensajes.map(([q, t, h]) => (q === 'b'
  ? `<div class="bts">${t.map((x, i) => `<span${i === h ? ' class="on"' : ''}>${x}</span>`).join('')}</div>`
  : `<p class="bub${q === 'n' ? ' n' : ''}">${t}${h ? `<time>${h}</time>` : ''}</p>`)).join('')}</div></div>`;
export const noti = ({ i = 'chat', t, h, p, color = '', opaca = false }) => `<div class="noti${opaca ? ' opaca' : ''}"><span class="ic"${st(color && `background:${color}`)}>${ico(i, 46)}</span><b>${t}</b><time>${h}</time><p>${p}</p></div>`;
export const buscador = (t, { s = '', cursor = true } = {}) => `<div class="busca"${st(s)}>${ico('lupa', 52, 2)}<span>${t}${cursor ? '<i class="cur"></i>' : ''}</span></div>`;
export const mapa = (w, h, { pines = [], yo, nombre = 'Tu negocio', s = '' } = {}) => `<div class="mapa" style="width:${w}px;height:${h}px;${s}"><svg class="r" viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice"><rect x="40" y="60" width="210" height="150" rx="26" fill="#CBE4D4"/><rect x="640" y="470" width="280" height="190" rx="26" fill="#CBE4D4"/><path d="M-20 640C180 560 260 700 480 610S800 380 940 420" fill="none" stroke="#BCD6EA" stroke-width="54"/><g fill="none" stroke="#FFFFFF" stroke-linecap="round"><path stroke-width="24" d="M-20 300L920 210M330 -20L420 720"/><path stroke-width="14" d="M-20 470L920 400M-20 110L920 40M120 -20L190 720M560 -20L640 720M780 -20L860 720M420 250L700 720"/></g></svg>${pines.map(([x, y]) => `<i class="pin" style="left:${x}%;top:${y}%"></i>`).join('')}${yo ? `<span class="yo" style="left:${yo[0]}%;top:${yo[1]}%">${nombre ? `<em>${nombre}</em>` : ''}</span>` : ''}</div>`;
export const ficha = ({ nombre = 'Tu negocio', nota = '4,8', n = 132, estado = '<span class="ok">Abierto</span> · cierra a las 19', linea = '', web = true, arriba = '', s = '', botones = true } = {}) => `<div class="card ficha"${st(s)}>${arriba}<div class="inf"><h3>${nombre}</h3>${nota ? `<p class="ren"><b>${nota}</b>${estrellas(5)}<span class="gris">(${n})</span></p>` : '<p class="ren gris">Sin reseñas</p>'}<p class="ren">${estado}</p>${linea ? `<p class="ren gris">${linea}</p>` : ''}${botones ? `<p class="bt"><span>${ico('tel', 30)}Llamar</span><span>${ico('ruta', 30)}Cómo llegar</span>${web ? `<span class="on">${ico('globo', 30)}Sitio web</span>` : '<span class="no">Sin sitio web</span>'}</p>` : ''}</div></div>`;
export const resena = ({ quien, ini, n = 5, t, r, s = '' }) => `<div class="card rs"${st(s)}><p class="q" style="margin:0"><span class="av">${ini}</span>${quien}</p>${estrellas(n)}${t ? `<p>${t}</p>` : ''}${r ? `<div class="rp"><b>Respuesta del negocio</b>${r}</div>` : ''}</div>`;
const ESTADO = { ok: ['', 'Confirmado'], p: ['p', 'Sin confirmar'], l: ['l', 'Se liberó'], v: ['v', 'No vino'] };
export const agenda = (filas, s = '') => `<ul class="card ag"${st(s)}>${filas.map(([h, n, e, txt]) => `<li${e === 'v' ? ' class="vac"' : ''}><span class="h">${h}</span><b>${n}</b>${e ? `<span class="e ${ESTADO[e][0]}">${txt || ESTADO[e][1]}</span>` : ''}</li>`).join('')}</ul>`;
export const notas = (titulo, items, hecho = false, s = '') => `<div class="card nt"${st(s)}>${titulo ? `<h4>${titulo}</h4>` : ''}<ul>${items.map((x) => `<li${hecho ? ' class="on"' : ''}><i>${hecho ? ico('check', 32, 3) : ''}</i>${x}</li>`).join('')}</ul></div>`;
export const lista = (items, clase = '') => `<ul class="li ${clase}">${items.map(([t, d]) => `<li><b>${t}</b>${d ? `<span>${d}</span>` : ''}</li>`).join('')}</ul>`;
export const dias = (items) => `<ul class="dias">${items.map(([d, t]) => `<li><i>${d}</i><b>${t}</b></li>`).join('')}</ul>`;
export const resultados = (items, s = '') => `<div class="card"${st(s)}>${items.map(([n, t, d]) => `<div class="res"><span class="n">${n}</span><div>${t ? `<b>${t}</b>${d ? `<p>${d}</p>` : ''}` : '<i class="barra" style="width:62%"></i><i class="barra" style="width:88%;background:#EBEFF3"></i>'}</div></div>`).join('')}</div>`;
// El mes tipo: 8 posteos (p) y 2 reels (r).
export const calendario = (s = '') => {
  const p = new Set([1, 3, 8, 11, 15, 17, 22, 25]);
  const r = new Set([5, 19]);
  return `<div class="card cal"${st(s)}><div class="cb"><h4>Tu mes</h4><p class="ref"><span><i></i>Posteo</span><span class="r"><i></i>Reel</span></p></div><div class="g">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d) => `<em>${d}</em>`).join('')}${Array.from({ length: 28 }, (_, i) => `<span class="d${p.has(i) ? ' p' : r.has(i) ? ' r' : ''}">${r.has(i) ? ico('play', 44) : ''}</span>`).join('')}</div></div>`;
};
export const instagram = (celdas, { sub = '', s = '' } = {}) => `<div class="card ig"${st(s)}><header><span class="av">TN</span><span><b>tunegocio</b><em>${sub}</em></span></header><div class="g">${celdas.map(([c, t, k]) => `<i style="background:${c}${k ? `;color:${k}` : ''}">${t || ''}</i>`).join('')}</div></div>`;
export const celular = (dentro, { w = 520, h = 1060, s = '' } = {}) => `<div class="cel" style="width:${w}px;height:${h}px;${s}">${dentro}</div>`;
export const foto = (rel) => `<img src="${url(path.join(RAIZ, 'assets', 'img', 'proyectos', rel))}">`;
export const ventana = (dir, dentro, s = '') => `<div class="ven"${st(s)}><p class="bh"><i></i><i></i><i></i><span>${dir}</span></p>${dentro}</div>`;
export const globo = (t, x, y, clase = '', giro = 0) => `<span class="gl ${clase}" style="left:${x}px;top:${y}px;transform:rotate(${giro}deg)">${t}</span>`;
export const columnas = (a, b) => `<div class="dos">${[[a, ' a'], [b, ' k']].map(([[t, l], k]) => `<div class="col${k}"><h4>${t}</h4><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`;
export const acento = (x, y, w, h, s = '') => `<i class="ace" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}"></i>`;
export const anillos = (x, y) => [820, 560, 310].map((d) => `<i class="anillo" style="width:${d}px;height:${d}px;left:${x - d / 2}px;top:${y - d / 2}px"></i>`).join('');
// QR de verdad: lleva a https://manaestudio.ar
const QR = 'jvypr.a57pd.ek9ct.ejazh.ej9el.a7qrl.jvfy7.1ce8.cr9r9.8ts2z.jtof1.8hcjc.btsv5.8rpsz.i2m19.1p4zc.id6gi.1j4h.jv39t.a5hqp.ejbox.ejn9y.ekh4r.a59gw.jvznt'.split('.').map((f) => parseInt(f, 36).toString(2).padStart(25, '0'));
export const qr = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 25 25" shape-rendering="crispEdges"><path fill="#0D1117" d="${QR.flatMap((f, y) => [...f].map((b, x) => (b === '1' ? `M${x} ${y}h1v1h-1z` : ''))).join('')}"/></svg>`;

// ---------- Historias informativas ----------
export const datos = (items) => `<ul class="datos">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const indice = (items) => `<ul class="indice">${items.map(([t, nota], i) => `<li><i>0${i + 1}</i>${t}${nota ? `<em>${nota}</em>` : ''}</li>`).join('')}</ul>`;
export const pasos = (items) => `<ul class="pasos">${items.map(([t, d], i) => `<li><i>${i + 1}</i><b>${t}</b><span>${d}</span></li>`).join('')}</ul>`;
export const pildora = (t) => `<span class="pild">${t}<i>${ico('flecha', 44, 2)}</i></span>`;
// La tapa de la destacada: Instagram la recorta en un círculo, así que el acento va solo y en el centro.
export const portada = () => `<section class="c historia papel">${acento(455, 700, 170, 520)}</section>`;

// ---------- El marco ----------
const LOGO = '<span class="logo">man<span class="aa">a<span class="acc"></span></span></span>';
// orden: 'titulo' (título arriba y maqueta abajo) o 'maqueta' (al revés). pie: false cuando la maqueta se sale por abajo.
export function pieza(formato, { fondo = '', etiqueta, titulo = '', t = 104, bajada = '', medio = '', orden = 'titulo', alinear = '', hueco = 56, atras = '', pie = true }) {
  const cabeza = titulo ? `<div class="tit"><h1 style="font-size:${t}px">${titulo}</h1>${bajada ? `<p class="lead">${bajada}</p>` : ''}</div>` : '';
  const cuerpo = `<div class="mid ${alinear}">${medio}</div>`;
  return `<section class="c ${formato} ${fondo}">${atras}
<div class="top">${LOGO}<span class="lbl">${etiqueta.startsWith('(') ? etiqueta : `(${etiqueta})`}</span></div>
<div style="flex:none;height:${hueco}px"></div>
${orden === 'titulo' ? `${cabeza}<div style="flex:none;height:${hueco}px"></div>${cuerpo}` : `${cuerpo}<div style="flex:none;height:${hueco}px"></div>${cabeza}`}
${pie ? `<div style="flex:none;height:${formato === 'post' ? 44 : 40}px"></div><div class="foot"><span>${pie === true ? 'Incluido en el plan mensual' : pie}</span><span>manaestudio.ar</span></div>` : ''}
</section>`;
}

export const documento = (cuerpo) => `<!DOCTYPE html><html lang="es-AR"><head><meta charset="utf-8"><style>${FUENTES}${CSS}</style></head><body>${cuerpo}</body></html>`;
