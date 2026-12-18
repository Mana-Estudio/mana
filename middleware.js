// Picks the language by where the visitor connects from (Vercel Routing Middleware, runs before the static files).
// Someone outside the Spanish-speaking countries who opens a Spanish page (/, /servicios/…, /plan-mensual/, /rubros/…,
// /proyectos/…) goes to the same page in English (/en/…). It steps aside when:
//   - the visitor already chose with the ES/EN switch (the mana_lang cookie, set by assets/js/i18n.js);
//   - the link is a proposal for one client (?para=…): it was sent in the language it was written in;
//   - it's a search engine, an AI assistant reading the page (ChatGPT, Claude, Perplexity…) or a link preview, so both
//     languages get indexed, quoted and shared as they are;
//   - the country is unknown (local, or Vercel doesn't say): Spanish, as always.
// An /en/ address is never sent back to Spanish: whoever has it asked for English.
export const config = {
  matcher: [
    '/', '/rubros', '/rubros/:path*', '/proyectos', '/proyectos/:path*', '/servicios', '/servicios/:path*',
    '/plan-mensual', '/plan-mensual/:path*', '/marketing-odontologico', '/marketing-odontologico/:path*',
  ],
};

// The pages whose English address isn't just /en + the Spanish one. Written by herramientas/sitio/generar.mjs from datos.mjs:
// don't edit it by hand.
// rutas:inicio
const EN = {
  '/plan-mensual/': '/en/monthly-plan/',
  '/marketing-odontologico/': '/en/dental-website-design/',
  '/servicios/': '/en/services/',
  '/servicios/diseno-web/': '/en/services/web-design/',
  '/servicios/rediseno-web/': '/en/services/website-redesign/',
  '/servicios/landing-page/': '/en/services/landing-pages/',
  '/servicios/tienda-online/': '/en/services/online-stores/',
  '/servicios/plataformas-a-medida/': '/en/services/custom-platforms/',
  '/servicios/perfil-de-google/': '/en/services/google-business-profile/',
  '/servicios/seo-local/': '/en/services/local-seo/',
  '/servicios/anuncios-en-google-y-meta/': '/en/services/google-and-meta-ads/',
  '/servicios/redes-sociales/': '/en/services/social-media-management/',
  '/servicios/contenido-para-redes/': '/en/services/social-media-content/',
  '/servicios/videos/': '/en/services/video-editing/',
  '/servicios/resenas-de-google/': '/en/services/google-reviews/',
  '/servicios/bots-de-whatsapp/': '/en/services/ai-agent/',
};
// rutas:fin

// Spanish-speaking countries (ISO 3166-1 alpha-2), as Vercel reports them in x-vercel-ip-country.
const SPANISH = new Set(['AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE']);
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|slack|discord|linkedin|embedly|lighthouse|gpt|openai|claude|anthropic|perplexity|gemini|google-|mistral|cohere|meta-external|bytespider|duckassist|ccbot|python-|curl|wget|axios|node-fetch/i;

export default function middleware(request) {
  const url = new URL(request.url);
  if (/(?:^|;\s*)mana_lang=(?:es|en)\b/.test(request.headers.get('cookie') || '')) return;
  if (url.searchParams.has('para')) return;
  if (BOT.test(request.headers.get('user-agent') || '')) return;
  const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase();
  if (!country || SPANISH.has(country)) return;
  const page = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  // A service that doesn't exist stays where it is, on the 404 page.
  if (page.startsWith('/servicios/') && !EN[page]) return;
  url.pathname = EN[page] || `/en${url.pathname}`;
  // 307: temporary, so neither browsers nor Google take it as the page's permanent address.
  return new Response(null, { status: 307, headers: { location: url.toString(), 'cache-control': 'private, no-store', vary: 'cookie' } });
}
