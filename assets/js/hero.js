// Home: the full-bleed hero and the featured projects of "Qué hacemos" right below it.
// - The header is see-through with light text while it sits over the hero (`on-dark`), and goes back to normal after.
// - The wall of sites behind the hero only moves while the hero is on screen.
// - Featured projects: one at a time and whole, its homepage in a browser window and its phone version in front.
//   The list picks one (a click, the arrow keys, or resting the mouse on a name) and it moves on by itself every few
//   seconds; the line under the open name shows how long is left. It waits while the pointer or the focus is inside
//   and while the block is off screen, and with reduced motion it doesn't move on by itself. Without JS the first
//   project shows and the list is plain text.
(function () {
  'use strict';

  const root = document.querySelector('[data-mana-root]');
  if (!root) return;
  const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ---------- Header over the hero ----------
  const header = root.querySelector('header');
  const hero = root.querySelector('[data-hero]');
  if (header && hero) {
    let raf = 0;
    const check = () => {
      raf = 0;
      header.classList.toggle('on-dark', hero.getBoundingClientRect().bottom > header.offsetHeight * 0.6);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    check();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { hero.classList.toggle('is-off', !entries[0].isIntersecting); }).observe(hero);
    }
  } else if (header) {
    header.classList.remove('on-dark');
  }

  // ---------- Featured projects ----------
  const pd = root.querySelector('[data-pd]');
  if (!pd) return;
  const slides = Array.from(pd.querySelectorAll('[data-pd-slide]'));
  const items = Array.from(pd.querySelectorAll('[data-pd-item]'));
  const n = Math.min(slides.length, items.length);
  if (n < 2) return;
  pd.classList.add('is-live');
  if (reducedMotion) pd.classList.add('is-still');

  let current = 0;
  const show = (i) => {
    current = ((i % n) + n) % n;
    for (let k = 0; k < n; k += 1) {
      const on = k === current;
      slides[k].classList.toggle('is-on', on);
      if (on) { slides[k].removeAttribute('aria-hidden'); slides[k].removeAttribute('tabindex'); }
      else { slides[k].setAttribute('aria-hidden', 'true'); slides[k].setAttribute('tabindex', '-1'); }
      items[k].classList.toggle('is-on', on);
      const tab = items[k].querySelector('[data-pd-tab]');
      if (tab) tab.setAttribute('aria-pressed', String(on));
    }
  };

  // It waits while any of these holds: the pointer is inside, the focus is inside, the block is off screen.
  const waiting = new Set();
  const wait = (why, yes) => {
    if (yes) waiting.add(why); else waiting.delete(why);
    pd.classList.toggle('is-paused', waiting.size > 0);
  };
  pd.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') wait('pointer', true); });
  pd.addEventListener('pointerleave', () => wait('pointer', false));
  pd.addEventListener('focusin', () => wait('focus', true));
  pd.addEventListener('focusout', (e) => { if (!pd.contains(e.relatedTarget)) wait('focus', false); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => wait('screen', !entries[0].isIntersecting), { threshold: 0.2 }).observe(pd);
  }

  // The line under the open project is a CSS animation: when it ends, the next one opens.
  pd.addEventListener('animationend', (e) => {
    if (e.animationName === 'pd-prog' && !reducedMotion) show(current + 1);
  });

  items.forEach((li, k) => {
    const tab = li.querySelector('[data-pd-tab]');
    if (tab) tab.addEventListener('click', () => show(k));
  });

  // With a mouse, resting on a name is enough.
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let timer = 0;
    items.forEach((li, k) => {
      li.addEventListener('pointerenter', () => {
        clearTimeout(timer);
        timer = setTimeout(() => { if (k !== current) show(k); }, 90);
      });
      li.addEventListener('pointerleave', () => clearTimeout(timer));
    });
  }

  // Arrow keys move between the names.
  pd.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step || !e.target.closest('[data-pd-tab]')) return;
    e.preventDefault();
    show(current + step);
    const tab = items[current].querySelector('[data-pd-tab]');
    if (tab) tab.focus();
  });

  show(0);
})();
