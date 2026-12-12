/**
 * Selected work — five equal projects.
 * Sort (year / A–Z), filter (type, individual/team) by dimming — never removing — rows,
 * List ⇄ Contact sheet, and the Project Lens preview.
 * Equal treatment is enforced here too: every project cycles through its screens in the
 * same total time (CYCLE_MS), whatever the number of screens.
 */
import { $, $$, lang, prefersReducedMotion } from './util.js';

const CYCLE_MS = 7200;
const T = {
  sortedYear: { ar: 'مرتّبة حسب السنة، ثم أبجديًا.', en: 'Sorted by year, then A–Z.' },
  sortedAz: { ar: 'مرتّبة أبجديًا.', en: 'Sorted A–Z.' },
  shown: (n) => (lang === 'ar' ? `${n} من 6 مشاريع مطابقة للتصفية.` : `${n} of 6 projects match the filter.`),
  sheet: { ar: 'عرض ورقة المعاينة.', en: 'Contact sheet view.' },
  list: { ar: 'عرض القائمة.', en: 'List view.' },
};

/** Build stage slides from a row's data-shots: "a|b|c" or "desk+phone|desk+phone" */
function buildSlides(stage, row) {
  const layout = row.dataset.layout;
  const shots = row.dataset.shots.split('|');
  stage.querySelectorAll('.stage__slide').forEach((s) => s.remove());
  stage.classList.remove('stage--phone', 'stage--wide', 'stage--pair');
  stage.classList.add(`stage--${layout}`);
  return shots.map((shot, i) => {
    const slide = document.createElement('div');
    slide.className = 'stage__slide' + (i === 0 ? ' is-on' : '');
    if (layout === 'pair') {
      const [desk, phone] = shot.split('+');
      slide.innerHTML = `<img class="pair__desk" src="${desk}" alt="" decoding="async"><img class="pair__phone" src="${phone}" alt="" decoding="async">`;
    } else {
      slide.innerHTML = `<img src="${shot}" alt="" decoding="async">`;
    }
    stage.appendChild(slide);
    return slide;
  });
}

/** Cycles slides inside one stage with an equal total duration. */
class Cycler {
  constructor(onTick) { this.slides = []; this.i = 0; this.timer = 0; this.onTick = onTick; }
  load(slides) { this.stop(); this.slides = slides; this.i = 0; this.onTick?.(0, slides.length); }
  start() {
    this.stop();
    if (this.slides.length < 2 || prefersReducedMotion()) return;
    const step = CYCLE_MS / this.slides.length;
    this.timer = setInterval(() => {
      this.slides[this.i]?.classList.remove('is-on');
      this.i = (this.i + 1) % this.slides.length;
      this.slides[this.i]?.classList.add('is-on');
      this.onTick?.(this.i, this.slides.length);
    }, step);
  }
  stop() { clearInterval(this.timer); this.timer = 0; }
}

export function initWork() {
  const root = $('[data-work]');
  if (!root) return;
  const list = $('[data-work-list]', root);
  const rows = $$('.work-row', list);
  const controls = $('[data-work-controls]', root);
  const status = $('[data-work-status]', root);
  const body = $('.work__body', root);
  controls.hidden = false;

  const state = { sort: 'year', type: 'all', author: 'all', view: 'list' };
  const titleOf = (r) => r.querySelector('.work-row__title').textContent.trim();
  const collator = new Intl.Collator(lang, { sensitivity: 'base' });

  function applySort() {
    const sorted = [...rows].sort((a, b) =>
      state.sort === 'year'
        ? (a.dataset.year - b.dataset.year) || collator.compare(titleOf(a), titleOf(b))
        : collator.compare(titleOf(a), titleOf(b)));
    sorted.forEach((r) => list.appendChild(r));
  }
  function applyFilter() {
    let n = 0;
    rows.forEach((r) => {
      const ok = (state.type === 'all' || r.dataset.type === state.type) && (state.author === 'all' || r.dataset.author === state.author);
      r.classList.toggle('is-dimmed', !ok);
      if (ok) n++;
    });
    return n;
  }
  const press = (group, value) => $$(`[data-${group}]`, controls).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[group] === value)));

  controls.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.sort) { state.sort = b.dataset.sort; press('sort', state.sort); applySort(); status.textContent = (state.sort === 'year' ? T.sortedYear : T.sortedAz)[lang]; }
    if (b.dataset.filter) { state.type = b.dataset.filter; press('filter', state.type); status.textContent = T.shown(applyFilter()); }
    if (b.dataset.author) { state.author = b.dataset.author; press('author', state.author); status.textContent = T.shown(applyFilter()); }
    if (b.dataset.view) {
      state.view = b.dataset.view; press('view', state.view);
      list.dataset.view = state.view;
      body.classList.toggle('is-sheet', state.view === 'sheet');
      status.textContent = T[state.view][lang];
      lens.reset();
    }
  });
  applySort();

  /* ---------- Project Lens (wide screens, list view) ---------- */
  const lensEl = $('[data-lens]', root);
  const lensStage = $('[data-lens-stage]', root);
  const lensTitle = $('[data-lens-title]', root);
  const lensCount = $('[data-lens-count]', root);
  const lensCycler = new Cycler((i, n) => {
    lensCount.innerHTML = Array.from({ length: n }, (_, j) => `<i class="${j === i ? 'is-on' : ''}"></i>`).join('');
  });
  let current = null, leaveTimer = 0;
  const lens = {
    show(row) {
      clearTimeout(leaveTimer);
      if (current === row) return;
      current = row;
      rows.forEach((r) => r.classList.toggle('is-active', r === row));
      lensStage.style.setProperty('--accent', getComputedStyle(row).getPropertyValue('--accent'));
      lensCycler.load(buildSlides(lensStage, row));
      lensStage.querySelector('.stage__note')?.remove();
      if (row.dataset.note) {
        const note = document.createElement('span');
        note.className = 'tag tag--exploring stage__note';
        note.textContent = row.dataset.note;
        lensStage.appendChild(note);
      }
      const meta = [...row.querySelector('.work-row__meta').children].map((c) => c.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' · ');
      lensTitle.textContent = `${titleOf(row)} — ${meta}`;
      lensEl.classList.add('has-project');
      lensCycler.start();
    },
    reset() {
      current = null; lensCycler.stop();
      rows.forEach((r) => r.classList.remove('is-active'));
      lensStage.querySelectorAll('.stage__slide, .stage__note').forEach((s) => s.remove());
      lensEl.classList.remove('has-project');
      lensTitle.textContent = ''; lensCount.innerHTML = '';
    },
  };
  const lensActive = () => state.view === 'list' && window.matchMedia('(min-width: 1101px)').matches;
  rows.forEach((row) => {
    const link = row.querySelector('.work-row__link');
    link.addEventListener('mouseenter', () => { if (lensActive()) lens.show(row); });
    link.addEventListener('focus', () => { if (lensActive()) lens.show(row); });
  });
  list.addEventListener('mouseleave', () => { leaveTimer = setTimeout(() => lens.reset(), 450); });
  list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) leaveTimer = setTimeout(() => lens.reset(), 450); });

  /* ---------- Inline stages (small screens & contact sheet) ---------- */
  const inline = new Map();
  rows.forEach((row) => {
    const stage = row.querySelector('.work-row__inline .stage');
    inline.set(row, { stage, cycler: new Cycler(), built: false });
  });
  const activate = (row) => {
    const it = inline.get(row);
    if (!it.built) { it.cycler.load(buildSlides(it.stage, row)); it.built = true; }
    it.cycler.start();
  };
  const deactivate = (row) => inline.get(row)?.cycler.stop();

  // Small screens: the row nearest the middle of the viewport is "focused" and cycles.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (lensActive()) return;
      entries.forEach((en) => (en.isIntersecting ? activate(en.target) : deactivate(en.target)));
    }, { rootMargin: '-40% 0px -40% 0px' });
    rows.forEach((r) => io.observe(r));
  }
  // Contact sheet on pointer devices: hover / focus cycles that card.
  rows.forEach((row) => {
    const link = row.querySelector('.work-row__link');
    const on = () => { if (state.view === 'sheet') activate(row); };
    const off = () => { if (state.view === 'sheet') deactivate(row); };
    row.addEventListener('mouseenter', on); row.addEventListener('mouseleave', off);
    link.addEventListener('focus', on); link.addEventListener('blur', off);
  });
}
