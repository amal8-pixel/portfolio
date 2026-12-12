import { $, $$, lang, html, prefersReducedMotion } from './util.js';

const T = {
  copied: { ar: 'تم نسخ البريد الإلكتروني.', en: 'Email address copied.' },
  copyFail: { ar: 'تعذّر النسخ — يمكنك تحديد العنوان ونسخه يدويًا.', en: 'Couldn’t copy — select the address to copy it manually.' },
  blueprintOn: { ar: 'وضع المخطط مفعّل', en: 'Blueprint mode on' },
};

function header() {
  const h = $('[data-header]');
  if (!h) return;
  const update = () => h.classList.toggle('is-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function indexDialog() {
  const dlg = $('[data-index]');
  const open = $('[data-index-open]');
  if (!dlg || !open || typeof dlg.showModal !== 'function') return;
  open.addEventListener('click', () => { dlg.showModal(); open.setAttribute('aria-expanded', 'true'); });
  $('[data-index-close]', dlg)?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => { open.setAttribute('aria-expanded', 'false'); open.focus(); });
  $$('a', dlg).forEach((a) => a.addEventListener('click', () => dlg.close()));
}

function copyEmail() {
  $$('[data-copy]').forEach((btn) => {
    const status = btn.parentElement.querySelector('[data-copy-status]');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (status) status.textContent = T.copied[lang];
      } catch {
        if (status) status.textContent = T.copyFail[lang];
      }
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { if (status) status.textContent = ''; }, 4000);
    });
  });
}

function reveal() {
  const els = $$('.rv');
  if (!els.length) return;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  els.forEach((e) => io.observe(e));
}

/** WAI-ARIA tabs (learning tracks). Static HTML renders every panel; JS turns it into tabs. */
function tabs() {
  $$('[data-tabs]').forEach((root) => {
    const list = $('[role="tablist"]', root);
    const tabsEls = $$('[role="tab"]', root);
    const panels = tabsEls.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    if (!list || !tabsEls.length) return;
    list.hidden = false;
    const select = (i, focus = true) => {
      tabsEls.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[j]) panels[j].hidden = !on;
      });
      if (focus) tabsEls[i].focus();
    };
    tabsEls.forEach((t, i) => {
      t.addEventListener('click', () => select(i, false));
      t.addEventListener('keydown', (e) => {
        const fwd = html.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
        const back = html.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
        let n = null;
        if (e.key === fwd) n = (i + 1) % tabsEls.length;
        else if (e.key === back) n = (i - 1 + tabsEls.length) % tabsEls.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabsEls.length - 1;
        if (n !== null) { e.preventDefault(); select(n); }
      });
    });
    select(0, false);
  });
}

/** Timeline lane filter (About). */
function timeline() {
  const root = $('[data-timeline]');
  if (!root) return;
  const btns = $$('[data-lane]', root);
  const items = $$('[data-lanes]', root);
  const status = $('[data-timeline-status]', root);
  $('[data-timeline-filters]', root).hidden = false;
  btns.forEach((b) => b.addEventListener('click', () => {
    const lane = b.dataset.lane;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let shown = 0;
    items.forEach((it) => {
      const on = lane === 'all' || it.dataset.lanes.split(' ').includes(lane);
      it.classList.toggle('is-dimmed', !on);
      if (on) shown++;
    });
    if (status) status.textContent = lang === 'ar' ? `${shown} من ${items.length} محطة ظاهرة` : `${shown} of ${items.length} milestones highlighted`;
  }));
}

function blueprint() {
  const b = $('[data-blueprint]');
  if (!b) return;
  b.addEventListener('click', () => {
    const on = html.classList.toggle('blueprint');
    b.setAttribute('aria-pressed', String(on));
  });
}

function horizontalScrollers() {
  // keyboard access for sideways galleries: region is focusable; arrows scroll by one item
  $$('[data-scroller]').forEach((s) => {
    s.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const item = s.firstElementChild;
      const step = item ? item.getBoundingClientRect().width + 16 : s.clientWidth * 0.8;
      s.scrollBy({ left: e.key === 'ArrowRight' ? step : -step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  });
}

export function initUI() {
  header();
  indexDialog();
  copyEmail();
  reveal();
  tabs();
  timeline();
  blueprint();
  horizontalScrollers();
}
