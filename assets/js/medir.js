// Medición: Google Analytics (propiedad "manaestudio.ar"), solo si la persona acepta la categoría "analitica" en el aviso
// de cookies (legal.js). Sin ese sí no se carga nada de Google. Va en todas las páginas, después de legal.js.
//
// A Google nunca va lo que alguien escribe: los links de WhatsApp y de email de Hablemos y del botón de arrepentimiento
// llevan datos personales en la dirección, así que de cada clic se manda solo desde dónde fue. Por eso en Analytics están
// apagadas las mediciones automáticas de "Clics de salida" e "Interacciones con formularios": no hay que prenderlas.
//
// Eventos: generate_lead (consulta enviada), abrir_formulario, clic_whatsapp, clic_email, clic_instagram.
(function () {
  'use strict';

  const ID = 'G-MGFPZB2CT9';
  const PROPIO = /(^|\.)manaestudio\.ar$/.test(location.hostname); // ni en local ni en las vistas previas de Vercel
  const PARAMS = /^(utm_\w+|gclid|gbraid|wbraid|fbclid|rubro|r|ver)$/; // lo demás de la dirección (como ?para=) no se manda
  let cargado = false;

  const permitido = () => PROPIO && !!(window.ManaConsent && window.ManaConsent.allows('analitica'));

  function limpia(direccion) {
    try {
      const u = new URL(direccion);
      Array.from(u.searchParams.keys()).forEach((k) => { if (!PARAMS.test(k)) u.searchParams.delete(k); });
      u.hash = '';
      return u.href;
    } catch (e) { return ''; }
  }

  function gtag() { window.dataLayer.push(arguments); }

  function cargar() {
    window[`ga-disable-${ID}`] = false;
    if (cargado) return;
    cargado = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, {
      page_location: limpia(location.href),
      page_referrer: limpia(document.referrer),
      // Las propuestas con ?para= ponen el nombre del cliente en el título.
      ...(new URLSearchParams(location.search).has('para') ? { page_title: 'Propuesta — Maná' } : {}),
      cookie_expires: 365 * 24 * 3600,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.appendChild(s);
  }

  // Si cambia de idea, se apaga en el momento y se borran sus cookies.
  function apagar() {
    if (!PROPIO) return;
    window[`ga-disable-${ID}`] = true;
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga(_|$)/.test(n)).forEach((n) => {
      ['', '; domain=.manaestudio.ar', `; domain=${location.hostname}`].forEach((d) => { document.cookie = `${n}=; path=/; max-age=0${d}`; });
    });
  }

  const aplicar = () => (permitido() ? cargar() : apagar());
  aplicar();
  document.addEventListener('mana:consent', aplicar);

  function evento(nombre, datos) {
    if (cargado && permitido()) gtag('event', nombre, datos || {});
  }

  function lugar(a) {
    if (a.closest('.fl')) return 'boton_flotante';
    if (a.closest('.mn')) return 'menu_celular';
    if (a.closest('.hb')) return 'formulario';
    if (a.closest('header')) return 'encabezado';
    if (a.closest('footer')) return 'pie';
    return 'pagina';
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.closest('[data-arr-out]')) return; // una baja o un arrepentimiento no es una consulta
    const h = a.getAttribute('href');
    const que = /^https:\/\/wa\.me\//.test(h) ? 'clic_whatsapp' : /^mailto:/.test(h) ? 'clic_email' : /^https:\/\/(www\.instagram\.com|ig\.me)\//.test(h) ? 'clic_instagram' : '';
    if (que) evento(que, { lugar: lugar(a) });
  }, true);

  // hablemos.js avisa con estos eventos; solo viaja el tipo de proyecto.
  document.addEventListener('mana:hablemos', (e) => {
    const d = e.detail || {};
    evento(d.que === 'enviado' ? 'generate_lead' : 'abrir_formulario', d.proyecto ? { proyecto: d.proyecto } : {});
  });
})();
