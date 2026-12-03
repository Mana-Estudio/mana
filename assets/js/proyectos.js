// /proyectos/ y las fichas (las páginas las arma herramientas/proyectos/generar.mjs):
// - el filtro por estado de la grilla (sin JS se ven todos)
// - los videos de las portadas: se cargan al verse y se pausan al salir (con "reducir movimiento", solo la imagen)
// - el recorrido de la ficha: en computadora, la captura de la página entera baja a medida que se lee el texto de al
//   lado. Sin JS, con "reducir movimiento" o en el celular, es una ventana que se scrollea a mano.
(function () {
  'use strict';

  const root = document.querySelector('[data-mana-root]');
  if (!root) return;
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const refresh = () => { if (window.Mana && window.Mana.refresh) window.Mana.refresh(); };

  // ---------- Filtro ----------
  const filtros = root.querySelector('[data-pj-filtros]');
  const grid = root.querySelector('[data-pj-grid]');
  if (filtros && grid) {
    const items = Array.from(grid.children);
    const vacio = root.querySelector('[data-pj-vacio]');
    filtros.hidden = false;
    filtros.addEventListener('click', (e) => {
      const boton = e.target.closest('[data-pj-filtro]');
      if (!boton) return;
      const valor = boton.getAttribute('data-pj-filtro');
      filtros.querySelectorAll('[data-pj-filtro]').forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
      let visibles = 0;
      items.forEach((li) => {
        const ok = !valor || li.getAttribute('data-estado') === valor;
        li.hidden = !ok;
        if (ok) visibles += 1;
      });
      if (vacio) vacio.hidden = visibles > 0;
      refresh();
    });
  }

  // ---------- Videos ----------
  const videos = Array.from(root.querySelectorAll('video[data-src]'));
  if (videos.length && !reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) {
          if (!v.getAttribute('src')) v.src = v.getAttribute('data-src');
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else if (v.getAttribute('src')) {
          v.pause();
        }
      });
    }, { rootMargin: '200px 0px' });
    videos.forEach((v) => io.observe(v));
  }

  // ---------- Recorrido de la página entera ----------
  const story = root.querySelector('[data-pf-story]');
  const tour = story && story.querySelector('.pf-tour');
  const view = story && story.querySelector('[data-pf-view]');
  const img = view && view.querySelector('[data-pf-img]');
  if (!img || reduced || !window.matchMedia) return;

  const wide = window.matchMedia('(min-width: 901px)');
  let on = false;
  let raf = 0;

  const pads = () => {
    const cs = getComputedStyle(story);
    return [parseFloat(cs.paddingTop) || 0, parseFloat(cs.paddingBottom) || 0];
  };
  const travel = () => Math.max(0, img.offsetHeight - view.clientHeight);

  function update() {
    raf = 0;
    if (!on) return;
    const [pt, pb] = pads();
    const r = story.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(tour).top) || 0;
    const span = r.height - pt - pb - tour.offsetHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, (top - (r.top + pt)) / span)) : 0;
    img.style.transform = `translate3d(0, ${(-travel() * p).toFixed(1)}px, 0)`;
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };

  // La sección se estira lo justo para que la captura se recorra entera sin ir ni muy rápido ni muy lento.
  function measure() {
    on = wide.matches;
    story.classList.toggle('is-scrub', on);
    view.setAttribute('tabindex', on ? '-1' : '0');
    if (!on) {
      story.style.minHeight = '';
      img.style.transform = '';
      refresh();
      return;
    }
    const [pt, pb] = pads();
    const vh = window.innerHeight || 800;
    const dist = Math.min(vh * 3, Math.max(vh * 0.9, travel() * 0.5));
    story.style.minHeight = `${Math.round(tour.offsetHeight + dist + pt + pb)}px`;
    update();
    refresh();
  }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', measure);
  if (wide.addEventListener) wide.addEventListener('change', measure);
  img.loading = 'eager';
  if (img.complete && img.naturalHeight) measure();
  else img.addEventListener('load', measure, { once: true });
})();
