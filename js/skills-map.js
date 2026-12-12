/**
 * Skills Map — interactive relationships between skills and their real evidence.
 * Semantic base: a table (domains × evidence levels) of toggle buttons + a grouped evidence list.
 * Select a skill → its evidence lights up (and, on wide screens, is connected by lines), and
 * skills that share evidence are marked as related. Select a piece of evidence → the skills it
 * supports light up. Keyboard: arrows move between skills, Enter/Space selects, Escape clears.
 * Small screens: the table stacks into domain blocks; the detail panel sticks to the bottom.
 */
import { $, $$, lang, L, siteRoot, prefersReducedMotion } from './util.js';
import { LEVELS, DOMAINS, SKILLS, EVIDENCE, EVIDENCE_GROUPS } from './skills-data.js';

const T = {
  caption: { ar: 'المهارات حسب المجال ومستوى الدليل', en: 'Skills by field and level of evidence' },
  domain: { ar: 'المجال', en: 'Field' },
  levelsLabel: { ar: 'إظهار المستويات', en: 'Show levels' },
  evidence: { ar: 'الأدلة', en: 'Evidence' },
  start: { ar: 'اختر مهارة أو دليلًا', en: 'Select a skill or a piece of evidence' },
  startBody: { ar: 'كل مهارة هنا مرتبطة بما يثبتها. المهارات التي لا دليل مشروع لها بعد موسومة بـ«أستكشف».', en: 'Every skill here is linked to what proves it. Skills without project evidence yet are marked “Exploring”.' },
  noEvidence: { ar: 'قيد التعلّم — لا يوجد دليل مشروع بعد.', en: 'Currently learning — no project evidence yet.' },
  supportedBy: (n) => (lang === 'ar' ? (n === 1 ? 'يدعمها دليل واحد:' : `يدعمها ${n} أدلة:`) : `Supported by ${n} piece${n === 1 ? '' : 's'} of evidence:`),
  supports: (n) => (lang === 'ar' ? (n === 1 ? 'يدعم مهارة واحدة:' : `يدعم ${n} مهارات:`) : `Supports ${n} skill${n === 1 ? '' : 's'}:`),
  open: { ar: 'فتح', en: 'Open' },
  team: { ar: 'ثنائي', en: 'Team' },
  newTab: { ar: '(يفتح في نافذة جديدة)', en: '(opens in a new tab)' },
  clear: { ar: 'مسح الاختيار', en: 'Clear selection' },
};

const levelOf = (id) => LEVELS.find((l) => l.id === id);
const href = (ev) => (ev.external ? ev.href : siteRoot() + ev.href);

export function initSkillsMap() {
  const host = $('[data-skills-map]');
  if (!host) return;

  /* ---------- render ---------- */
  const levelBtns = LEVELS.map((l) => `<button type="button" data-level="${l.id}" aria-pressed="true" style="--c:${l.color}"><i aria-hidden="true"></i>${L(l.label)}</button>`).join('');
  const thead = `<tr><th scope="col" class="meta">${L(T.domain)}</th>${LEVELS.map((l) => `<th scope="col" class="meta">${L(l.label)}</th>`).join('')}</tr>`;
  const rows = DOMAINS.map((d) => {
    const cells = LEVELS.map((l) => {
      const skills = SKILLS.filter((s) => s.domain === d.id && s.level === l.id);
      if (!skills.length) return `<td data-empty data-label="${L(l.label)}"><span class="smap__empty" aria-hidden="true">—</span></td>`;
      return `<td data-label="${L(l.label)}"><div class="smap__cell">${skills.map((s) =>
        `<button type="button" class="chip chip--${s.level}" data-skill="${s.id}" aria-pressed="false" style="--c:${levelOf(s.level).color}" tabindex="-1">${L(s.label)}</button>`).join('')}</div></td>`;
    }).join('');
    return `<tr><th scope="row">${L(d.label)}</th>${cells}</tr>`;
  }).join('');
  const evGroups = EVIDENCE_GROUPS.map((g) => {
    const items = Object.entries(EVIDENCE).filter(([, e]) => e.group === g.id);
    return `<div class="smap__evgroup"><p class="meta">${L(g.label)}</p><ul>${items.map(([id, e]) => `
      <li class="ev" data-ev-row="${id}">
        <button type="button" class="ev__btn" data-ev="${id}" aria-pressed="false">${L(e.label)}${e.team ? ` <span class="ev__team">${L(T.team)}</span>` : ''}</button>
        <a class="ev__open" href="${href(e)}" ${e.external ? 'target="_blank" rel="noopener"' : ''} aria-label="${L(T.open)}: ${L(e.label).replace(/"/g, '')}${e.external ? ' ' + L(T.newTab) : ''}"><span aria-hidden="true">${e.external ? '↗' : '→'}</span></a>
      </li>`).join('')}</ul></div>`;
  }).join('');

  host.innerHTML = `
    <div class="smap__levels" role="group" aria-label="${L(T.levelsLabel)}">${levelBtns}</div>
    <div class="smap" data-smap>
      <svg class="smap__lines" aria-hidden="true" focusable="false"></svg>
      <table class="smap__table">
        <caption class="sr-only">${L(T.caption)}</caption>
        <thead>${thead}</thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="smap__aside">
        <div class="smap__detail" data-detail aria-live="polite"></div>
        <div class="smap__evidence"><h3 class="meta">${L(T.evidence)}</h3>${evGroups}</div>
      </div>
    </div>`;

  const map = $('[data-smap]', host);
  const svg = $('.smap__lines', map);
  const detail = $('[data-detail]', map);
  const chips = $$('[data-skill]', map);
  const evBtns = $$('[data-ev]', map);
  const hidden = new Set();
  let sel = null; // {type:'skill'|'ev', id}

  /* ---------- detail panel ---------- */
  const countsHTML = () => LEVELS.map((l) => `<div><b>${SKILLS.filter((s) => s.level === l.id).length}</b>${L(l.label)}</div>`).join('');
  const renderIdle = () => {
    detail.innerHTML = `<p class="meta">${L(T.evidence)}</p><h3>${L(T.start)}</h3><p>${L(T.startBody)}</p><div class="smap__counts">${countsHTML()}</div>`;
  };
  const evLink = (id) => { const e = EVIDENCE[id]; return `<li><a class="link" href="${href(e)}" ${e.external ? 'target="_blank" rel="noopener"' : ''}>${L(e.label)}</a>${e.team ? ` <span class="ev__team">${L(T.team)}</span>` : ''}</li>`; };
  const renderSkill = (s) => {
    const lv = levelOf(s.level);
    const list = s.evidence.length ? `<p>${T.supportedBy(s.evidence.length)}</p><ul>${s.evidence.map(evLink).join('')}</ul>` : `<p>${L(T.noEvidence)}</p>`;
    detail.innerHTML = `<span class="tag tag--${s.level}">${L(lv.label)}</span><h3>${L(s.label)}</h3>${s.note ? `<p>${L(s.note)}</p>` : ''}${list}`;
  };
  const renderEv = (id) => {
    const e = EVIDENCE[id];
    const skills = SKILLS.filter((s) => s.evidence.includes(id));
    detail.innerHTML = `<p class="meta">${L(EVIDENCE_GROUPS.find((g) => g.id === e.group).label)}</p><h3>${L(e.label)}</h3><p>${T.supports(skills.length)}</p><ul>${skills.map((s) => `<li>${L(s.label)} <span class="tag tag--${s.level}">${L(levelOf(s.level).label)}</span></li>`).join('')}</ul><p style="margin-top:12px"><a class="link" href="${href(e)}" ${e.external ? 'target="_blank" rel="noopener"' : ''}>${L(T.open)} <span aria-hidden="true">${e.external ? '↗' : '→'}</span></a></p>`;
  };

  /* ---------- selection state ---------- */
  function apply() {
    map.classList.toggle('has-selection', !!sel);
    chips.forEach((c) => { c.setAttribute('aria-pressed', 'false'); c.classList.remove('is-related'); });
    evBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    $$('.ev', map).forEach((r) => r.classList.remove('is-linked'));
    if (!sel) { renderIdle(); drawLines(); return; }
    if (sel.type === 'skill') {
      const s = SKILLS.find((x) => x.id === sel.id);
      $(`[data-skill="${s.id}"]`, map).setAttribute('aria-pressed', 'true');
      s.evidence.forEach((id) => $(`[data-ev-row="${id}"]`, map)?.classList.add('is-linked'));
      SKILLS.filter((o) => o.id !== s.id && o.evidence.some((id) => s.evidence.includes(id)))
        .forEach((o) => $(`[data-skill="${o.id}"]`, map).classList.add('is-related'));
      renderSkill(s);
    } else {
      $(`[data-ev="${sel.id}"]`, map).setAttribute('aria-pressed', 'true');
      SKILLS.filter((s) => s.evidence.includes(sel.id)).forEach((s) => $(`[data-skill="${s.id}"]`, map).classList.add('is-related'));
      renderEv(sel.id);
    }
    drawLines();
  }

  /* ---------- relationship lines (wide screens only) ---------- */
  function drawLines() {
    svg.innerHTML = '';
    if (!sel || !window.matchMedia('(min-width: 1101px)').matches) return;
    const box = map.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    const pt = (el, side) => {
      const r = el.getBoundingClientRect();
      const x = side === 'start' ? (document.dir === 'rtl' || document.documentElement.dir === 'rtl' ? r.right : r.left) : (r.left + r.right) / 2;
      return [x - box.left, (r.top + r.bottom) / 2 - box.top];
    };
    const pairs = [];
    if (sel.type === 'skill') {
      const s = SKILLS.find((x) => x.id === sel.id);
      const from = $(`[data-skill="${s.id}"]`, map);
      s.evidence.forEach((id) => { const to = $(`[data-ev="${id}"]`, map); if (to) pairs.push([from, to, levelOf(s.level).color]); });
    } else {
      const to = $(`[data-ev="${sel.id}"]`, map);
      SKILLS.filter((s) => s.evidence.includes(sel.id)).forEach((s) => pairs.push([$(`[data-skill="${s.id}"]`, map), to, levelOf(s.level).color]));
    }
    svg.innerHTML = pairs.map(([a, b, color]) => {
      const [x1, y1] = pt(a, 'mid');
      const [x2, y2] = pt(b, 'start');
      const dx = (x2 - x1) * 0.5;
      return `<path d="M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}" stroke="${color}"/>`;
    }).join('');
  }

  /* ---------- events ---------- */
  map.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-skill]');
    const ev = e.target.closest('[data-ev]');
    if (chip) { sel = sel?.type === 'skill' && sel.id === chip.dataset.skill ? null : { type: 'skill', id: chip.dataset.skill }; setRoving(chip); apply(); }
    else if (ev) { sel = sel?.type === 'ev' && sel.id === ev.dataset.ev ? null : { type: 'ev', id: ev.dataset.ev }; apply(); }
  });
  map.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sel) { sel = null; apply(); } });

  // roving tabindex across skill chips
  const visibleChips = () => chips.filter((c) => !c.classList.contains('is-hidden-level'));
  const setRoving = (c) => { chips.forEach((x) => (x.tabIndex = -1)); c.tabIndex = 0; };
  setRoving(chips[0]);
  $('.smap__table', map).addEventListener('keydown', (e) => {
    const list = visibleChips();
    const i = list.indexOf(document.activeElement);
    if (i < 0) return;
    const rtl = document.documentElement.dir === 'rtl';
    const next = { ArrowDown: 1, ArrowUp: -1, [rtl ? 'ArrowLeft' : 'ArrowRight']: 1, [rtl ? 'ArrowRight' : 'ArrowLeft']: -1 }[e.key];
    let j = null;
    if (next) j = (i + next + list.length) % list.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = list.length - 1;
    if (j !== null) { e.preventDefault(); setRoving(list[j]); list[j].focus(); }
  });

  // level visibility toggles
  $$('[data-level]', host).forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.level;
    const on = b.getAttribute('aria-pressed') !== 'true';
    if (!on && hidden.size === LEVELS.length - 1) return; // keep at least one level visible
    b.setAttribute('aria-pressed', String(on));
    on ? hidden.delete(id) : hidden.add(id);
    chips.forEach((c) => {
      const h = hidden.has(SKILLS.find((s) => s.id === c.dataset.skill).level);
      c.classList.toggle('is-hidden-level', h);
      c.setAttribute('aria-hidden', String(h));
      if (h && c.tabIndex === 0) { const v = visibleChips()[0]; if (v) setRoving(v); }
    });
    if (sel?.type === 'skill' && hidden.has(SKILLS.find((s) => s.id === sel.id).level)) { sel = null; apply(); }
  }));

  let rz = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(drawLines); }, { passive: true });
  if (!prefersReducedMotion()) map.addEventListener('transitionend', () => { if (sel) drawLines(); });
  renderIdle();
}
