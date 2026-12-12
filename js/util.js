// Shared helpers
export const html = document.documentElement;
export const lang = html.lang === 'en' ? 'en' : 'ar';
export const isRTL = html.dir === 'rtl';
export const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReducedMotion = () => reduceMotionQuery.matches;
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const siteRoot = () => (document.querySelector('meta[name="site-root"]')?.content || './');
/** pick the current-language value from {ar, en} */
export const L = (obj) => (obj && typeof obj === 'object' ? (obj[lang] ?? obj.ar) : obj);
