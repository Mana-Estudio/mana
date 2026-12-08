// Language: Spanish pages live at /, English ones at /en/ (built from the Spanish ones by scripts/traducir.mjs).
// The page's <html lang> says which one this is; every other script asks window.ManaI18n for its words and links.
// The ES/EN switch ([data-lang-to]) keeps the visitor on the same page and remembers the choice in the mana_lang
// cookie, which middleware.js reads so it stops picking the language by country. Loaded first, without defer.
(function () {
  'use strict';

  var en = document.documentElement.lang === 'en';
  var BASE = en ? '/en' : '';

  // Radar's rubro keys (lib/config.js there), in English. Same keys as RUBROS in hablemos.js.
  var RUBROS = {
    arquitectura: 'Architecture & interior design', construccion: 'Construction & development', reformas: 'Renovations & remodeling',
    piscinas: 'Pools', inmobiliarias: 'Real estate', administracion: 'Property management',
    salud: 'Private clinics & healthcare', odontologia: 'Dentistry', centros_medicos: 'Medical practices',
    kinesiologia: 'Physical therapy', psicologia: 'Psychology & mental health', oftalmologia: 'Ophthalmology', veterinarias: 'Veterinary clinics',
    legal: 'Law firms', inmigracion: 'Immigration lawyers', notarias: 'Notaries', contadores: 'Accountants & advisors',
    seguros: 'Insurance', comercio_exterior: 'Foreign trade & customs',
    energia: 'Energy & mining suppliers', industria: 'Manufacturing & industry', logistica: 'Logistics & transport', agro: 'Agriculture & farm machinery',
    plomeria: 'Plumbing', electricistas: 'Electricians', climatizacion: 'Heating & air conditioning', cerrajeria: 'Locksmiths',
    techos: 'Roofing & waterproofing', pintura: 'Painters', jardineria: 'Gardening & landscaping', limpieza: 'Cleaning',
    plagas: 'Pest control', mudanzas: 'Moving & hauling', solar: 'Solar energy', aberturas: 'Windows, glass & enclosures',
    carpinteria: 'Carpentry & custom furniture', seguridad: 'Security & alarms',
    restaurantes: 'Restaurants', cafeterias: 'Cafés & bakeries', hoteles: 'Hotels & lodging', agencias_viajes: 'Travel agencies',
    salones: 'Event venues', catering: 'Catering', fotografia: 'Photography & video', organizacion_eventos: 'Weddings & events',
    peluquerias: 'Hair salons', barberias: 'Barbershops', estetica: 'Beauty & spa', unas: 'Nails & lashes', tatuajes: 'Tattoo studios',
    gimnasios: 'Gyms', pilates_yoga: 'Pilates & yoga', artes_marciales: 'Martial arts & boxing',
    talleres: 'Auto repair shops', chapa_pintura: 'Body & paint shops', concesionarias: 'Car dealerships', neumaticos: 'Tires & oil change',
    lavaderos: 'Car wash & detailing', gruas: 'Towing & roadside assistance',
    idiomas: 'Language schools', apoyo_escolar: 'Tutoring & academies', autoescuelas: 'Driving schools', jardines: 'Daycares & preschools',
    musica_arte: 'Music, dance & art', formacion: 'Training & trades',
    mueblerias: 'Furniture & decor', opticas: 'Opticians', joyerias: 'Jewelers', florerias: 'Florists',
    ferreterias: 'Hardware & building supplies', viveros: 'Plant nurseries', mascotas: 'Pet shops', bicicleterias: 'Bike shops',
  };
  // Radar's categories, by key and, for a key that isn't here, by their Spanish name. A new one shows in Spanish
  // until it's added.
  var CATEGORIAS = {
    profesionales: 'Professional services', industria: 'Industry', hogar: 'Home services', gastronomia: 'Food & hospitality',
    eventos: 'Events', belleza: 'Beauty & wellness', autos: 'Automotive', educacion: 'Education', comercios: 'Retail',
    salud: 'Health', construccion: 'Construction', inmobiliario: 'Real estate', inmuebles: 'Real estate', turismo: 'Travel & tourism',
  };
  var POR_NOMBRE = {
    'servicios profesionales': 'Professional services', profesionales: 'Professional services', industria: 'Industry',
    'hogar y oficios': 'Home services', hogar: 'Home services', gastronomia: 'Food & hospitality', 'gastronomia y turismo': 'Food & travel',
    eventos: 'Events', belleza: 'Beauty & wellness', 'belleza y bienestar': 'Beauty & wellness', autos: 'Automotive', automotor: 'Automotive',
    educacion: 'Education', comercios: 'Retail', salud: 'Health', construccion: 'Construction',
    'arquitectura y construccion': 'Architecture & construction', inmobiliario: 'Real estate', turismo: 'Travel & tourism',
  };
  var plain = function (t) { return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };

  // The same page in the other language: /rubros/x?para=… ⇄ /en/rubros/x?para=…
  function otherPath(p) {
    if (en) return p.replace(/^\/en(?=\/|$)/, '') || '/';
    return '/en' + (p === '/' ? '/' : p);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-lang-to]');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var to = a.getAttribute('data-lang-to') === 'en' ? 'en' : 'es';
    // A choice the visitor made: it wins over their country from now on (a year).
    document.cookie = 'mana_lang=' + to + '; path=/; max-age=31536000; samesite=lax' + (location.protocol === 'https:' ? '; secure' : '');
    e.preventDefault();
    // Services and blog are in Spanish only: there the switch goes to the address it has (/en/).
    if (a.hasAttribute('data-lang-fija')) { location.href = a.getAttribute('href'); return; }
    location.href = otherPath(location.pathname) + location.search + location.hash;
  });

  window.ManaI18n = {
    lang: en ? 'en' : 'es',
    en: en,
    // L('Hola', 'Hi'): the text for this page's language.
    L: function (es, eng) { return en ? eng : es; },
    // A link to one of the site's pages, in this page's language: path('/rubros/') → '/en/rubros/'.
    path: function (p) { return en && p.charAt(0) === '/' && !/^\/(legal|assets)\//.test(p) ? BASE + (p === '/' ? '/' : p) : p; },
    rubro: function (clave, nombre) { return en && RUBROS[clave] || nombre; },
    categoria: function (clave, nombre) { return en && (CATEGORIAS[clave] || POR_NOMBRE[plain(nombre)]) || nombre; },
    rubros: RUBROS,
    otherPath: otherPath,
  };
})();
