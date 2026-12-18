// Contacto: los datos de Maná en un solo lugar (window.ManaContacto), el botón flotante para escribirnos y el menú del
// celular. Va en todas las páginas, antes de hablemos.js, que usa estos datos para mandar la consulta por WhatsApp o por
// email si Radar no responde.
//
// Si cambia un dato, cambialo acá y en herramientas/sitio/datos.mjs (de ahí sale lo que va escrito en el HTML).
(function () {
  'use strict';

  var I18N = window.ManaI18n || { en: document.documentElement.lang === 'en', L: function (es) { return es; }, path: function (p) { return p; } };
  var L = I18N.L;

  var WHATSAPP = '5491136616533';
  var EMAIL = 'info@manaestudio.ar';
  var INSTAGRAM = 'manaestudio.ar';

  var C = {
    whatsapp: WHATSAPP,
    email: EMAIL,
    instagram: INSTAGRAM,
    wa: function (texto) { return 'https://wa.me/' + WHATSAPP + (texto ? '?text=' + encodeURIComponent(texto) : ''); },
    mail: function (asunto, cuerpo) {
      var q = [];
      if (asunto) q.push('subject=' + encodeURIComponent(asunto));
      if (cuerpo) q.push('body=' + encodeURIComponent(cuerpo));
      return 'mailto:' + EMAIL + (q.length ? '?' + q.join('&') : '');
    },
    ig: 'https://www.instagram.com/' + INSTAGRAM + '/',
    dm: 'https://ig.me/m/' + INSTAGRAM,
  };
  window.ManaContacto = C;

  // El mensaje con el que arranca el chat dice desde qué página escribe: así sabemos qué estaba mirando.
  function mensaje() {
    var b = document.body.getAttribute('data-wa');
    if (b) return b;
    var h1 = document.querySelector('h1');
    var ruta = location.pathname.replace(/^\/en(?=\/|$)/, '');
    var tema = h1 ? h1.textContent.replace(/\s+/g, ' ').trim().replace(/[.:]+$/, '') : '';
    if (/^\/proyectos\/[^/]+/.test(ruta) && tema) return L('Hola Maná, vi el proyecto ' + tema + ' y quiero una web así.', 'Hi Maná, I saw the ' + tema + ' project and I’d like a website like that.');
    if (/^\/blog\/[^/]+/.test(ruta) && tema) return 'Hola Maná, leí “' + tema + '” y quiero contarles de mi negocio.';
    return L('Hola Maná, quiero contarles de mi negocio.', 'Hi Maná, I’d like to tell you about my business.');
  }

  var ICO = {
    wa: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.2-1.5A9.93 9.93 0 1 0 12.04 2zm0 1.8a8.13 8.13 0 1 1-4.3 15.02l-.3-.19-3.06.88.9-2.97-.2-.31A8.12 8.12 0 0 1 12.04 3.8zM8.7 7.3c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.12.16 1.74 2.78 4.3 3.79 2.13.84 2.56.67 3.02.63.46-.04 1.49-.61 1.7-1.2.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.3-.25-.12-1.49-.73-1.72-.82-.23-.08-.4-.12-.56.13-.17.25-.65.82-.8.98-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25a7.6 7.6 0 0 1-1.4-1.74c-.14-.25-.01-.39.11-.51.12-.11.25-.3.38-.44.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.07-.12-.56-1.36-.78-1.86-.2-.48-.4-.42-.56-.42z"/></svg>',
    ig: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><path d="M17.2 6.8h.01" stroke-width="2.4"/></svg>',
    form: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="3.5" width="15" height="17" rx="3"/><path d="M8.5 8.5h7M8.5 12.2h7M8.5 16h4"/></svg>',
    x: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };
  C.icono = ICO;

  var raiz = document.querySelector('[data-mana-root]') || document.body;

  /* ---------- botón flotante ---------- */
  // Un toque abre las tres vías (WhatsApp, Instagram y el formulario). Sin JS quedan los links del contacto y del pie.
  function flotante() {
    var box = document.createElement('div');
    box.className = 'fl';
    box.innerHTML = '<div class="fl-menu" id="fl-menu" hidden>'
      + '<p class="fl-t d">' + L('Hablá con Santiago o Damián', 'Talk to Santiago or Damián') + '</p>'
      + '<p class="fl-s">' + L('Te respondemos en menos de 24 horas hábiles.', 'We reply within one business day.') + '</p>'
      + '<a class="fl-op fl-op--wa" data-via="whatsapp" target="_blank" rel="noopener" href="' + C.wa() + '"><span class="fl-i">' + ICO.wa + '</span><span><b>WhatsApp</b><small>' + L('Escribinos ahora', 'Message us now') + '</small></span></a>'
      + '<a class="fl-op fl-op--ig" data-via="instagram" target="_blank" rel="noopener" href="' + C.dm + '"><span class="fl-i">' + ICO.ig + '</span><span><b>Instagram</b><small>@' + INSTAGRAM + '</small></span></a>'
      + '<button type="button" class="fl-op" data-hablemos="' + (document.body.getAttribute('data-tipo') || '') + '"><span class="fl-i">' + ICO.form + '</span><span><b>' + L('Contanos de tu negocio', 'Tell us about your project') + '</b><small>' + L('5 pasos, 2 minutos', '5 steps, 2 minutes') + '</small></span></button>'
      + '</div>'
      + '<button type="button" class="fl-btn" aria-expanded="false" aria-controls="fl-menu" aria-label="' + L('Hablá con nosotros', 'Talk to us') + '"><span class="fl-btn-i fl-btn-i--a">' + ICO.wa + '</span><span class="fl-btn-i fl-btn-i--x">' + ICO.x + '</span><span class="fl-btn-t">' + L('Escribinos', 'Message us') + '</span></button>';
    raiz.appendChild(box);
    var btn = box.querySelector('.fl-btn');
    var menu = box.querySelector('.fl-menu');
    var abierto = false;
    function poner(si, foco) {
      abierto = si;
      menu.hidden = !si;
      box.classList.toggle('is-open', si);
      btn.setAttribute('aria-expanded', String(si));
      if (si) menu.querySelector('.fl-op--wa').href = C.wa(mensaje());
      if (foco) (si ? menu.querySelector('.fl-op') : btn).focus({ preventScroll: true });
    }
    btn.addEventListener('click', function (e) { poner(!abierto, e.detail === 0); });
    menu.addEventListener('click', function (e) { if (e.target.closest('.fl-op')) poner(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && abierto) poner(false, true); });
    document.addEventListener('pointerdown', function (e) { if (abierto && !box.contains(e.target)) poner(false); });

    // No tapa el aviso de cookies: mientras está a la vista, el botón sube por encima (celular) o queda a su lado.
    function cuidarCookies() {
      var ck = document.querySelector('.ck');
      var visible = ck && !ck.hidden;
      box.style.setProperty('--fl-up', visible && innerWidth < 760 ? ck.offsetHeight + 12 + 'px' : '0px');
    }
    if (window.MutationObserver) new MutationObserver(cuidarCookies).observe(raiz, { childList: true, subtree: false, attributes: true, attributeFilter: ['hidden'] });
    document.addEventListener('mana:consent', function () { setTimeout(cuidarCookies, 320); });
    addEventListener('resize', cuidarCookies);
    [600, 1600, 3000].forEach(function (t) { setTimeout(cuidarCookies, t); });

    // Con la sección de contacto o el pie a la vista, el texto se achica al ícono para no tapar los links. En el celular,
    // también sobre la portada, que ya tiene sus dos botones.
    if (window.IntersectionObserver) {
      var vistos = new Set();
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (x.isIntersecting) vistos.add(x.target); else vistos.delete(x.target); });
        box.classList.toggle('is-mini', vistos.size > 0);
      });
      document.querySelectorAll('#contacto, body footer' + (innerWidth < 760 ? ', .hx' : '')).forEach(function (n) { io.observe(n); });
    }
  }

  /* ---------- menú del celular ---------- */
  // El menú de arriba se esconde en pantallas chicas: este botón lo abre, con las mismas entradas, más el contacto.
  function menuMovil() {
    var nav = document.querySelector('header .nav-links');
    var cab = nav && nav.closest('header');
    if (!cab) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'mn-btn';
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', 'mn');
    b.setAttribute('aria-label', L('Abrir el menú', 'Open the menu'));
    b.innerHTML = '<i></i><i></i>';
    nav.parentElement.appendChild(b);
    var p = document.createElement('div');
    p.className = 'mn';
    p.id = 'mn';
    p.hidden = true;
    p.innerHTML = '<nav class="mn-l d" aria-label="' + L('Menú', 'Menu') + '">' + Array.prototype.map.call(nav.querySelectorAll('a'), function (a) {
      return '<a href="' + a.getAttribute('href') + '"' + (a.hasAttribute('aria-current') ? ' aria-current="page"' : '') + '>' + (a.getAttribute('data-t') || a.textContent).trim() + '</a>';
    }).join('') + '</nav><div class="mn-c"><a class="mn-wa" target="_blank" rel="noopener" href="' + C.wa(mensaje()) + '">' + ICO.wa + 'WhatsApp</a><a target="_blank" rel="noopener" href="' + C.ig + '">' + ICO.ig + '@' + INSTAGRAM + '</a></div>';
    cab.appendChild(p);
    function poner(si) {
      p.hidden = !si;
      cab.classList.toggle('mn-open', si);
      document.documentElement.classList.toggle('mn-lock', si);
      b.setAttribute('aria-expanded', String(si));
      b.setAttribute('aria-label', si ? L('Cerrar el menú', 'Close the menu') : L('Abrir el menú', 'Open the menu'));
    }
    b.addEventListener('click', function () { poner(p.hidden); });
    p.addEventListener('click', function (e) { if (e.target.closest('a')) poner(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { poner(false); b.focus(); } });
    if (window.matchMedia) matchMedia('(min-width: 921px)').addEventListener('change', function (m) { if (m.matches) poner(false); });
  }

  function listo() { menuMovil(); flotante(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
})();
