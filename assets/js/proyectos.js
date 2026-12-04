// /proyectos/ y las fichas (las páginas las arma herramientas/proyectos/generar.mjs):
// - el filtro por rubro de la grilla, también desde ?rubro= en la dirección (sin JS se ven todos)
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
    const botones = Array.from(filtros.querySelectorAll('[data-pj-filtro]'));
    filtros.hidden = false;
    // El rubro elegido queda en la dirección (/proyectos/?rubro=construccion) para poder pasar el link.
    const aplicar = (valor, guardar) => {
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-pj-filtro') === valor)));
      let visibles = 0;
      items.forEach((li) => {
        const ok = !valor || li.getAttribute('data-rubro') === valor;
        li.hidden = !ok;
        if (ok) visibles += 1;
      });
      if (vacio) vacio.hidden = visibles > 0;
      if (guardar && window.history && history.replaceState) {
        const url = new URL(location.href);
        if (valor) url.searchParams.set('rubro', valor);
        else url.searchParams.delete('rubro');
        history.replaceState(history.state, '', url);
      }
      refresh();
    };
    filtros.addEventListener('click', (e) => {
      const boton = e.target.closest('[data-pj-filtro]');
      if (boton) aplicar(boton.getAttribute('data-pj-filtro'), true);
    });
    const inicial = new URLSearchParams(location.search).get('rubro');
    if (inicial && botones.some((b) => b.getAttribute('data-pj-filtro') === inicial)) {
      aplicar(inicial, false);
      const activo = botones.find((b) => b.getAttribute('data-pj-filtro') === inicial);
      if (activo && activo.scrollIntoView) activo.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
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

  // ---------- Antes y después ----------
  // Se arrastra en cualquier parte de la captura (mouse o dedo; el scroll vertical del celular sigue andando) y con el
  // teclado por el range. Al verse por primera vez hace un vaivén corto para mostrar que se desliza.
  root.querySelectorAll('[data-pf-cmp]').forEach((cmp) => {
    const view = cmp.querySelector('[data-pf-cmp-view]');
    const range = cmp.querySelector('[data-pf-cmp-range]');
    if (!view || !range) return;
    cmp.classList.add('is-on');
    let touched = false;
    const set = (v) => {
      const pos = Math.min(100, Math.max(0, v));
      cmp.style.setProperty('--pos', `${pos}%`);
      range.value = String(Math.round(pos));
    };
    const fromX = (x) => {
      const r = view.getBoundingClientRect();
      set(((x - r.left) / r.width) * 100);
    };
    let dragging = false;
    view.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      touched = true;
      dragging = true;
      cmp.classList.add('is-drag');
      if (view.setPointerCapture) view.setPointerCapture(e.pointerId);
      fromX(e.clientX);
    });
    view.addEventListener('pointermove', (e) => { if (dragging) fromX(e.clientX); });
    const stop = () => { dragging = false; cmp.classList.remove('is-drag'); };
    view.addEventListener('pointerup', stop);
    view.addEventListener('pointercancel', stop);
    range.addEventListener('input', () => { touched = true; set(Number(range.value)); });

    if (reduced || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const keys = [[0, 50], [700, 22], [1500, 78], [2200, 50]];
      const t0 = performance.now() + 500;
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const step = (now) => {
        if (touched) return;
        const t = now - t0;
        if (t >= keys[keys.length - 1][0]) return set(50);
        if (t >= 0) {
          let k = 0;
          while (k < keys.length - 2 && t > keys[k + 1][0]) k += 1;
          const [ta, va] = keys[k];
          const [tb, vb] = keys[k + 1];
          set(va + (vb - va) * ease((t - ta) / (tb - ta)));
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(view);
  });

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
