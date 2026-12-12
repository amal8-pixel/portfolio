/**
 * Lumen Reveal — a soft light reveals the hero identity, then follows the visitor.
 * Desktop: follows the pointer (eased); drifts when idle.
 * Touch: drifts on its own; follows a finger while it moves (scrolling is never blocked).
 * Keyboard / everyone: the “Full light” toggle reveals the whole layer.
 * Reduced motion: no intro, no drift — a static light; the toggle still works.
 */
import { $, prefersReducedMotion, reduceMotionQuery } from './util.js';

export function initLumen() {
  const hero = $('[data-lumen]');
  if (!hero) return;
  const fullBtn = $('[data-lumen-full]', hero);

  let w = 0, h = 0;
  let x = 0, y = 0, tx = 0, ty = 0; // current & target (physical px)
  let r = 0, tr = 0;               // radius & target radius
  let lastInput = -Infinity, running = false, visible = true, full = false, raf = 0;
  const t0 = performance.now();

  const baseRadius = () => Math.max(220, Math.min(w, h) * 0.42);
  const fullRadius = () => Math.hypot(w, h);
  const set = () => {
    hero.style.setProperty('--mx', `${x.toFixed(1)}px`);
    hero.style.setProperty('--my', `${y.toFixed(1)}px`);
    hero.style.setProperty('--mr', `${r.toFixed(1)}px`);
  };
  const measure = () => {
    const rect = hero.getBoundingClientRect();
    w = rect.width; h = rect.height;
    if (!tx && !ty) { tx = x = w * 0.5; ty = y = h * 0.58; }
    tr = full ? fullRadius() : baseRadius();
  };

  const staticState = () => {
    measure();
    x = tx = w * 0.62; y = ty = h * 0.42; r = tr;
    hero.classList.add('lumen-ready', 'is-lit');
    set();
  };

  const frame = (now) => {
    raf = 0;
    if (!visible || document.hidden) { running = false; return; }
    const idle = now - lastInput > 2600;
    if (idle && !full) {
      const t = (now - t0) / 1000;
      tx = w * (0.5 + 0.28 * Math.sin(t * 0.23));
      ty = h * (0.5 + 0.22 * Math.sin(t * 0.31 + 1.2));
    }
    const k = idle ? 0.03 : 0.12;
    x += (tx - x) * k; y += (ty - y) * k; r += (tr - r) * 0.06;
    set();
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!running && !prefersReducedMotion()) { running = true; raf = requestAnimationFrame(frame); } };

  const fromEvent = (cx, cy) => {
    const rect = hero.getBoundingClientRect();
    tx = cx - rect.left; ty = cy - rect.top; lastInput = performance.now();
    start();
  };

  hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') fromEvent(e.clientX, e.clientY); });
  hero.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) fromEvent(t.clientX, t.clientY); }, { passive: true });
  hero.addEventListener('touchstart', (e) => { const t = e.touches[0]; if (t) fromEvent(t.clientX, t.clientY); }, { passive: true });

  if (fullBtn) {
    fullBtn.hidden = false;
    fullBtn.addEventListener('click', () => {
      full = !full;
      fullBtn.setAttribute('aria-pressed', String(full));
      tr = full ? fullRadius() : baseRadius();
      if (prefersReducedMotion()) { r = tr; set(); } else start();
    });
  }

  window.addEventListener('resize', () => { measure(); if (prefersReducedMotion()) { r = tr; set(); } }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }).observe(hero);
  }
  reduceMotionQuery.addEventListener?.('change', () => { if (prefersReducedMotion()) { cancelAnimationFrame(raf); running = false; staticState(); } else start(); });

  if (prefersReducedMotion()) { staticState(); return; }

  // intro: light grows from nothing and the name resolves with it
  measure();
  r = 0; set();
  hero.classList.add('lumen-ready');
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-lit')));
  start();
}
