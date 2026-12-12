// Single-page portfolio behaviour. Vanilla equivalent of Framer Motion's useScroll + useTransform + useSpring:
// every animated value is derived from scroll position and eased with a small spring, so scrolling up reverses it.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 760px)');
const finePointer = matchMedia('(pointer: fine)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (x) => 1 - Math.pow(1 - x, 3);
const isAr = document.documentElement.lang === 'ar';

// ---------- copy email (header chip + contact chip) ----------
const copyStatus = document.querySelector('[data-copy-status]');
for (const b of document.querySelectorAll('[data-copy]')) {
  const label = b.textContent;
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.textContent = b.dataset.done;
      copyStatus.textContent = b.dataset.done;
      setTimeout(() => { b.textContent = label; copyStatus.textContent = ''; }, 1800);
    } catch { location.href = `mailto:${b.dataset.copy}`; }
  });
}

// ---------- in-page navigation ----------
const setHash = (id) => history.replaceState(null, '', id && id !== 'top' ? `#${id}` : location.pathname + location.search);
for (const a of document.querySelectorAll('a[data-scroll]')) {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    setHash(id);
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  });
}

// ---------- language switch keeps the scroll position (ids are identical in both languages) ----------
const syncTargets = () => [...document.querySelectorAll('main > section[id], .tl__item, #contact')];
document.querySelector('[data-lang-switch]')?.addEventListener('click', () => {
  const probe = innerHeight * 0.3;
  let best = null;
  for (const el of syncTargets()) { const r = el.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) best = { id: el.id, ratio: (probe - r.top) / r.height }; }
  if (best?.id) sessionStorage.setItem('scrollSync', JSON.stringify(best));
});
const restore = () => {
  const raw = sessionStorage.getItem('scrollSync');
  if (!raw) return;
  sessionStorage.removeItem('scrollSync');
  const { id, ratio } = JSON.parse(raw);
  const el = document.getElementById(id);
  if (!el) return;
  const r = el.getBoundingClientRect();
  scrollTo({ top: scrollY + r.top + ratio * r.height - innerHeight * 0.3, behavior: 'auto' });
};

// ---------- line-by-line reveal for chapters: wrap words, group them by visual line ----------
const chapters = [...document.querySelectorAll('.ch')];
function splitWords(el) {
  const walk = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        // keep runs of Latin words together so bidi order stays right (e.g. "Healthy Home" inside Arabic)
        const latin = (x) => /[A-Za-z0-9]/.test(x) && !/[\u0600-\u06FF]/.test(x);
        const groups = [];
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          const last = groups.at(-1), prev = groups.at(-2);
          if (/^\s+$/.test(part)) groups.push({ space: part });
          else if (isAr && last?.space && prev?.latin && latin(part)) { prev.text += last.space + part; groups.pop(); }
          else groups.push({ text: part, latin: latin(part) });
        }
        const frag = document.createDocumentFragment();
        for (const g of groups) {
          if (g.space) frag.append(g.space);
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = g.text; frag.append(s); }
        }
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
    }
  };
  walk(el);
}
function indexLines() {
  for (const ch of chapters) {
    let line = -1, lastTop = null;
    for (const w of ch.querySelectorAll('.w')) {
      const top = Math.round(w.offsetTop);
      if (lastTop === null || Math.abs(top - lastTop) > 4) { line++; lastTop = top; }
      w.style.setProperty('--i', line);
    }
    ch.style.setProperty('--n', line + 1); // lets the ending's chip and buttons follow the last text line
  }
}
chapters.forEach((c) => c.querySelectorAll('.rv').forEach(splitWords));
const chapterIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) e.target.classList.add('in');
  else if (e.boundingClientRect.top > 0) e.target.classList.remove('in'); // reset when scrolled back above it
}), { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
chapters.forEach((c) => chapterIO.observe(c));

// ---------- skill tiles parallax ----------
// each tile moves against its own timeline item / card / section
const props = [...document.querySelectorAll('[data-par]')].map((el) => ({ el, host: el.closest('.tl__item, .endwrap, section'), k: Number(el.dataset.par) }));

// ---------- timeline ----------
const tl = document.querySelector('[data-tl]');
const fill = document.querySelector('[data-tl-fill]');
const yearEl = document.querySelector('[data-tl-year]');
const items = [...document.querySelectorAll('.tl__item')];
const dots = items.map((i) => i.querySelector('.tl__dot'));
let shownYear = yearEl?.textContent;

let raf = 0;

// ---------- project cards ----------
const cards = [...document.querySelectorAll('.pc')].map((el) => ({
  el,
  frame: el.querySelector('.pc__frame'),
  screen: el.querySelector('.pc__screen'),
  media: [...el.querySelectorAll('.mi')],
  lines: [...el.querySelectorAll('.pcl')],
  shots: [...el.querySelectorAll('.scr img')],
  cur: null, vel: { e: 0, l: 0, m: 0 }, visible: false,
}));
const cardIO = new IntersectionObserver((es) => { es.forEach((e) => { const c = cards.find((x) => x.el === e.target); c.visible = e.isIntersecting; }); kick(); }, { rootMargin: '25% 0px 25% 0px' });
cards.forEach((c) => cardIO.observe(c.el));

function cardTargets(c, vh) {
  const r = c.el.getBoundingClientRect();
  return {
    e: clamp((vh - r.top) / (vh * 0.6)),                     // entering: 0 when its top meets the bottom edge
    l: clamp(-r.top / (r.height * 0.7)),                      // leaving at the top
    m: clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1),    // -1 … 1 around the viewport centre (parallax)
  };
}
function paintCard(c) {
  const { e, l, m } = c.cur;
  const light = mobile.matches ? 0.4 : 1;
  const H = c.screen.offsetHeight;
  c.frame.style.transform = `translate3d(0, ${((1 - e) * 60).toFixed(1)}px, 0) scale(${(0.96 + 0.04 * e - 0.04 * l).toFixed(4)})`;
  c.frame.style.opacity = (clamp(0.25 + e) * (1 - 0.3 * l)).toFixed(3);
  c.media.forEach((el, j) => {
    const r = easeOut(clamp((e - 0.04 - j * 0.1) / 0.45));
    const y = (1 - r) * H * 0.75 + m * -38 * light;
    el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${((1 - r) * (isAr ? -6 : 6)).toFixed(2)}deg)`;
  });
  c.lines.forEach((el, k) => {
    const r = easeOut(clamp((e - 0.12 - k * 0.07) / 0.32));
    el.style.transform = `translate3d(0, ${((1 - r) * 24 + m * -14 * light).toFixed(1)}px, 0)`;
    el.style.opacity = r.toFixed(3);
  });
  for (const img of c.shots) img.style.transform = `translate3d(0, ${(m * 4 * light).toFixed(2)}%, 0) scale(1.08)`;
}
function clearCard(c) {
  for (const el of [c.frame, ...c.media, ...c.lines, ...c.shots]) { el.style.transform = ''; el.style.opacity = ''; }
  c.cur = null;
}

// ---------- one scroll-driven frame loop ----------
function frame() {
  raf = 0;
  const vh = innerHeight;
  let busy = false;

  if (!reduce.matches) {
    for (const p of props) {
      const r = p.host.getBoundingClientRect();
      if (r.bottom < -vh || r.top > 2 * vh) continue;
      let off = r.top + r.height / 2 - vh / 2;
      off = Math.max(-vh, Math.min(vh, off)); // drift at most a screen's worth, so tiles never wander onto text
      p.el.style.setProperty('--py', `${(off * p.k).toFixed(1)}px`);
    }
  }

  if (tl) {
    const r = tl.getBoundingClientRect();
    fill.style.transform = `scaleY(${clamp((vh * 0.5 - r.top) / r.height).toFixed(4)})`;
    let y = items[0].dataset.year;
    items.forEach((it, k) => { const on = it.getBoundingClientRect().top < vh * 0.5; dots[k].classList.toggle('on', on); if (on) y = it.dataset.year; });
    const label = y === 'now' ? (isAr ? 'الآن' : 'Now') : y;
    if (label !== shownYear) {
      shownYear = label;
      if (reduce.matches) yearEl.textContent = label;
      else { yearEl.classList.add('is-swap'); setTimeout(() => { yearEl.textContent = label; yearEl.classList.remove('is-swap'); }, 160); }
    }
  }

  if (!reduce.matches) {
    for (const c of cards) {
      if (!c.visible && c.cur) continue;
      const tg = cardTargets(c, vh);
      if (!c.cur) c.cur = { ...tg };
      for (const k of ['e', 'l', 'm']) {
        const d = tg[k] - c.cur[k];
        if (Math.abs(d) > 0.6) { c.cur[k] = tg[k]; c.vel[k] = 0; continue; } // big jump (anchor link): never show an empty card
        c.vel[k] = (c.vel[k] + d * 0.16) * 0.68;
        c.cur[k] += c.vel[k];
        if (Math.abs(d) > 0.0008 || Math.abs(c.vel[k]) > 0.0008) busy = true;
      }
      paintCard(c);
    }
  }

  // URL hash follows the section in view
  let current = 'top';
  const secs = [...document.querySelectorAll('[data-hash]')];
  for (const s of secs) if (s.getBoundingClientRect().top <= vh * 0.4) current = s.id;
  if (scrollY + vh >= document.documentElement.scrollHeight - 4) current = secs.at(-1).id; // reached the bottom
  if (current !== frame.lastHash) { frame.lastHash = current; setHash(current); }

  if (busy) raf = requestAnimationFrame(frame);
}
function kick() { if (!raf) raf = requestAnimationFrame(frame); }
addEventListener('scroll', kick, { passive: true });
addEventListener('resize', () => { indexLines(); kick(); });
reduce.addEventListener('change', () => { cards.forEach(clearCard); kick(); });
frame.lastHash = location.hash.slice(1) || 'top';

// ---------- project cards come alive: straighten, live-scroll, tilt, note, trailing pill cursor ----------
const pcur = document.querySelector('[data-pcur]');
const pcurT = pcur?.querySelector('span');
let pcx = 0, pcy = 0, ptx = 0, pty = 0, pcf = 0;
const pcMove = () => {
  pcx += (ptx - pcx) * 0.16; pcy += (pty - pcy) * 0.16;            // a slight lag behind the pointer
  pcur.style.transform = `translate3d(${pcx.toFixed(1)}px, ${pcy.toFixed(1)}px, 0)`;
  pcf = Math.abs(ptx - pcx) + Math.abs(pty - pcy) > 0.3 ? requestAnimationFrame(pcMove) : 0;
};
function prepScroll(el) {                                          // how far each screenshot can scroll, and how long it takes
  for (const s of el.querySelectorAll('.scr')) {
    const inner = s.querySelector('.scr__in'), im = s.querySelector('img');
    const d = im.offsetHeight * 1.08 - s.clientHeight;
    inner.style.setProperty('--sy', d > 12 ? `${(-d).toFixed(0)}px` : '0px');
    inner.style.setProperty('--sd', `${Math.min(9, Math.max(2.5, d / 150)).toFixed(2)}s`);
  }
}
const alive = (c, on) => { if (on) prepScroll(c.el); c.el.classList.toggle('is-on', on); };
for (const c of cards) {
  const scr = c.screen, media = c.el.querySelector('.pc__media');
  let tx = 0, ty = 0, rx = 0, ry = 0, vx = 0, vy = 0, tf = 0;
  const tilt = () => {                                             // spring toward the pointer, max 4°
    vx = (vx + (tx - rx) * 0.1) * 0.74; vy = (vy + (ty - ry) * 0.1) * 0.74; rx += vx; ry += vy;
    const moving = Math.abs(tx - rx) + Math.abs(ty - ry) + Math.abs(vx) + Math.abs(vy) > 0.005;
    scr.style.transform = moving || tx || ty ? `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)` : '';
    tf = moving ? requestAnimationFrame(tilt) : 0;
  };
  scr.addEventListener('pointerenter', () => { if (finePointer.matches) alive(c, true); });
  scr.addEventListener('pointermove', (e) => {
    if (!finePointer.matches || reduce.matches) return;
    const r = scr.getBoundingClientRect();
    ty = ((e.clientX - r.left) / r.width - 0.5) * 8;
    tx = -((e.clientY - r.top) / r.height - 0.5) * 8;
    if (!tf) tf = requestAnimationFrame(tilt);
  });
  scr.addEventListener('pointerleave', () => {
    if (!finePointer.matches) return;
    alive(c, false); tx = ty = 0;
    if (!tf && !reduce.matches) tf = requestAnimationFrame(tilt);
  });
  if (pcur) {
    media.addEventListener('pointerenter', (e) => {
      if (!finePointer.matches) return;
      pcurT.textContent = media.dataset.act;
      pcx = ptx = e.clientX; pcy = pty = e.clientY;
      pcur.style.transform = `translate3d(${pcx}px, ${pcy}px, 0)`;
      pcur.classList.add('on');
    });
    media.addEventListener('pointermove', (e) => { ptx = e.clientX; pty = e.clientY; if (!pcf) pcf = requestAnimationFrame(pcMove); });
    media.addEventListener('pointerleave', () => pcur.classList.remove('on'));
  }
}
// touch: no cursor, no tilt; the card comes alive when it is well inside the screen
const touchIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (finePointer.matches) return;
  const c = cards.find((x) => x.el === e.target);
  alive(c, e.intersectionRatio >= 0.55);
}), { threshold: [0, 0.55] });
cards.forEach((c) => touchIO.observe(c.el));

// ---------- statement orbit: six tiles turn slowly on the faint circle ----------
const orbit = document.querySelector('[data-orbit]');
if (orbit) {
  const host = orbit.closest('section');
  const texts = [...host.querySelectorAll('.tag, .stmt__h, .stmt__lead, .stmt__p, .stmt__q')];
  const rng = document.createRange();
  const tiles = [...orbit.querySelectorAll('.ob')].map((el) => ({ el, tk: el.firstElementChild, g: 1, behind: false }));
  const dir = isAr ? -1 : 1;                                      // RTL turns the other way
  let ang = -90, vb = 0, pause = 0, pauseT = 0, ox = 0, oy = 0, tox = 0, toy = 0, mx = null, my = null;
  let live = false, loop = 0, lastT = 0, lastY = scrollY;
  const idle = () => (mobile.matches ? 360 / 80 : 360 / 50) * dir; // degrees per second
  const place = () => {
    const R = orbit.offsetWidth / 2, o = orbit.getBoundingClientRect();
    const cx = o.left + o.width / 2, cy = o.top + o.height / 2;
    const boxes = [];                                              // the real line boxes, not the (wider) blocks
    for (const e of texts) { rng.selectNodeContents(e); boxes.push(...rng.getClientRects()); }
    let near = null, nd = 240, hov = null;
    tiles.forEach((t, i) => {
      const a = ((ang + i * 60 * dir) * Math.PI) / 180;
      t.x = R * Math.cos(a); t.y = R * Math.sin(a);
      if (mx !== null) {
        const d = Math.hypot(cx + t.x - mx, cy + t.y - my); if (d < nd) { nd = d; near = t; }
        if (d < t.tk.offsetWidth / 2 + (t.hov ? 22 : 6)) hov = t;  // hover by distance, so a drifting tile can't slip out from under the cursor
      }
    });
    tiles.forEach((t) => { const h = t === hov; if (h !== !!t.hov) { t.hov = h; t.tk.classList.toggle('is-hov', h); } });
    if (finePointer.matches) pauseT = hov ? 1 : tiles.some((t) => t.tk.classList.contains('is-tap')) ? 1 : 0;
    tiles.forEach((t) => {
      t.g += ((t === near ? 1.12 : 1) - t.g) * 0.15;              // the tile nearest the cursor grows a little
      t.el.style.transform = `translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, 0) scale(${t.g.toFixed(3)})`;
      const h = t.tk.offsetWidth / 2 + 6, x = cx + t.x, y = cy + t.y;
      const behind = boxes.some((b) => x + h > b.left && x - h < b.right && y + h > b.top && y - h < b.bottom);
      if (behind !== t.behind) { t.behind = behind; t.tk.classList.toggle('is-behind', behind); }
    });
    orbit.style.transform = `translate(calc(-50% + ${ox.toFixed(1)}px), calc(-50% + ${oy.toFixed(1)}px))`;
  };
  const tick = (now) => {
    const dt = Math.min(0.05, (now - (lastT || now)) / 1000); lastT = now;
    const dy = scrollY - lastY; lastY = scrollY;
    vb = (vb + dy * 5 * dir) * 0.9;                                 // scrolling adds spin (up = the other way), then eases out
    pause += (pauseT - pause) * 0.12;                               // hover: slow to a stop, smoothly
    if (pauseT) vb *= 0.6;                                          // and drop any scroll spin
    ang += (idle() + vb) * dt * (1 - pause);
    ox += (tox - ox) * 0.08; oy += (toy - oy) * 0.08;
    place();
    loop = live ? requestAnimationFrame(tick) : 0;
  };
  const start = () => { if (!live && !reduce.matches) { live = true; lastT = 0; lastY = scrollY; loop = requestAnimationFrame(tick); } };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { orbit.classList.add('is-in'); start(); } else live = false;
  }, { threshold: 0.15 }).observe(host);
  // mouse: the ring leans a few px toward the cursor
  host.addEventListener('pointermove', (e) => {
    if (!finePointer.matches || reduce.matches) return;
    const r = host.getBoundingClientRect();
    tox = ((e.clientX - r.left) / r.width - 0.5) * 16; toy = ((e.clientY - r.top) / r.height - 0.5) * 16;
    mx = e.clientX; my = e.clientY;
  });
  host.addEventListener('pointerleave', () => { tox = toy = 0; mx = my = null; });
  for (const t of tiles) {
    t.el.addEventListener('click', () => {                          // touch: tap shows the label
      if (finePointer.matches) return;
      tiles.forEach((o) => o !== t && o.tk.classList.remove('is-tap'));
      const on = t.tk.classList.toggle('is-tap'); pauseT = on ? 1 : 0;
      clearTimeout(t.to); if (on) t.to = setTimeout(() => { t.tk.classList.remove('is-tap'); pauseT = 0; }, 2200);
    });
  }
  addEventListener('resize', () => place());
  (document.fonts?.ready ?? Promise.resolve()).then(() => place());
  if (reduce.matches) orbit.classList.add('is-in');
  addEventListener('scroll', () => { if (reduce.matches) place(); }, { passive: true });
}

// ---------- start ----------
const start = () => { indexLines(); restore(); kick(); };
if (document.fonts?.ready) document.fonts.ready.then(start); else addEventListener('load', start);
