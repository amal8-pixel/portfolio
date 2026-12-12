// Builds the single-page "sketchbook" portfolio in Arabic (index.html) and English (en/index.html)
// from one source of [ar, en] pairs. Run: node prototype/sheets/make.mjs
// Content rules: only verified facts from the old About page and case-study files; no links to /about or /work.
import { writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://amal8-pixel.github.io/portfolio/';
const EMAIL = 'amal8amal2204@gmail.com';
const SOC = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/amalalzahrani77' },
  { name: 'GitHub', href: 'https://github.com/amal8-pixel' },
  { name: 'X', href: 'https://x.com/personnnnn29' },
];

// ---------- projects (tools = the approved "stack" of each case study; links = only those that exist) ----------
const P = {
  'healthy-home': {
    mock: 'phones', en: true,
    shots: [['healthy-home/02.webp', 522, 1100, ['الرئيسية: شبكة الوجبات الصحية', 'Home: the grid of healthy meals']],
            ['healthy-home/01.webp', 526, 1100, ['شاشة الترحيب بشعار التطبيق وزر البدء', 'Welcome screen with the app logo and a start button']]],
    title: ['Healthy Home', 'Healthy Home'],
    label: ['تطبيق جوال · 2025 · مشروع فردي', 'Mobile app · 2025 · Individual project'],
    desc: ['تطبيق جوال لطلب الأغذية الصحية بسهولة. فيه تصفّح واضح وتفاصيل لكل وجبة وإضافة إلى السلة بواجهة عربية كاملة.', 'A mobile app for ordering healthy food easily. It has clear browsing and details for every meal and add-to-cart in a fully Arabic interface.'],
    tools: ['Flutter', 'Dart'],
    github: 'https://github.com/amal8-pixel/healthy_app',
  },
  jisr: {
    mock: 'pair',
    shots: [['jisr/desk-01-900.webp', 900, 563, ['لوحة الطوارئ: الحالات الواردة، ببيانات تجريبية', 'ER dashboard: incoming cases, with sample data']],
            ['jisr/phone-01.webp', 509, 1100, ['شاشة الحالات النشطة لدى المسعف', 'The paramedic’s active-cases screen']]],
    title: ['جسر', 'Jisr'],
    label: ['نموذج أولي · 2026 · مشروع ثنائي مع وجدان المفلحي', 'Prototype · 2026 · Two-person project with Wijdan Al-Muflihi'],
    desc: ['فكرة لنقل معلومات المريض من سيارة الإسعاف إلى الطوارئ أولًا بأول. ونموذج أولي تفاعلي يوضّحها ببيانات تجريبية.', 'An idea for passing patient information from the ambulance to the emergency department as it is confirmed. And an interactive prototype that shows it with sample data.'],
    tools: ['React'],
    live: 'https://ialwejdan.github.io/JISR/',
  },
  rifqa: {
    mock: 'phones',
    shots: [['rifqa/03.webp', 530, 1100, ['الصفحة الرئيسية بالطقس وموعد الصلاة القادمة وأدوات الرحلة', 'Home with weather, next prayer and trip tools']],
            ['rifqa/01.webp', 543, 1100, ['شاشة الترحيب: أهلًا بك في رِفقة', 'Welcome screen: welcome to Rifqa']]],
    title: ['رِفقة', 'Rifqa'],
    label: ['تطبيق جوال · 2026 · مشروع فردي', 'Mobile app · 2026 · Individual project'],
    desc: ['تطبيق يرافق رحلة العمرة من التخطيط حتى نقطة التجمع. يجمع الرحلات والمعتمرين والمهام في مكان واحد مع الطقس ومواقيت الصلاة في مكة.', 'An app that accompanies an Umrah trip from planning to the meeting point. It keeps trips and pilgrims and tasks in one place with the weather and prayer times in Makkah.'],
    tools: ['Flutter', 'Dart', 'Cloud Firestore', 'Cubit · flutter_bloc', 'Aladhan API', 'Open-Meteo API'],
    github: 'https://github.com/amal8-pixel/rifqa_app',
  },
  'national-day-wall': {
    mock: 'web',
    // full-page capture of the live wall, so the hover preview can scroll through real messages
    shots: [['national-day-wall/live.webp', 900, 1634, ['الجدار كما يظهر مباشرة: العنوان ورسائل أعضاء نادي هاش', 'The live wall: the title and Hash Club members’ messages']]],
    title: ['جدار اليوم الوطني', 'National Day Wall'],
    label: ['تجربة ويب · 2026 · مشروع فردي', 'Web experience · 2026 · Individual project'],
    desc: ['جدار رقمي يكتب فيه أعضاء نادي هاش رسائلهم في اليوم الوطني ويقرؤون رسائل بعضهم ويتفاعلون معها.', 'A digital wall where Hash Club members write their National Day messages and read each other’s and react to them.'],
    tools: [],
    live: 'https://saudi-voice-hub.base44.app/',
  },
  'national-day-map': {
    mock: 'web',
    shots: [['national-day-map/01-900.webp', 900, 563, ['الخريطة التفاعلية: اكتشف المملكة', 'The interactive map: Discover the Kingdom']]],
    title: ['خريطة اليوم الوطني', 'National Day Map'],
    label: ['تجربة ويب · 2026 · مشروع ثنائي تعاوني', 'Web experience · 2026 · Collaborative two-person project'],
    desc: ['خريطة تفاعلية لمناطق المملكة الثلاث عشرة. تختار منطقة فتنتقل إلى صفحتها ومحتواها الثقافي.', 'An interactive map of Saudi Arabia’s 13 regions. You choose a region and move into its page and cultural content.'],
    tools: [],
    live: 'https://ialwejdan.github.io/saudi-national/#region=jazan',
  },
};

// ---------- the story: exactly 3 chapters (divider + items); { project } entries are cards, numbered 01–05 in order ----------
const STORY = [
  { divider: true, id: 'y2024', year: '2024', title: ['البداية', 'The Beginning'] },
  { id: 'grad', year: '2024', date: ['نوفمبر 2024', 'November 2024'], title: ['التخرج', 'Graduation'], lines: [
    ['تخرّجت من جامعة الباحة بدبلوم البرمجة وعلوم الحاسب بمعدل 3.63 من 4.00 ومرتبة الشرف الثانية.', 'I graduated from the University of Al-Baha with a Diploma in Programming and Computer Science. My GPA was 3.63 out of 4.00 with Second Class Honors.'],
  ] },
  { id: 'training', year: '2024', date: ['خلال الدراسة', 'During my studies'], title: ['التدريب', 'Training'], lines: [
    ['تدرّبت فصلين دراسيين في الموارد البشرية والإدارة.', 'I did two semester-long internships in HR and administration.'],
    ['في إدارة التعليم خلال الفصل الأول 2023 أدرت سجلات الموظفين ونسّقت التوظيف. وأعددت تقارير الحضور والانضباط وحلّلت بياناتها ودعمت أعمال الموارد البشرية اليومية.', 'At the Education Administration in the first semester of 2023 I managed employee records and coordinated recruitment. I prepared attendance and disciplinary reports and analyzed their data and gave day-to-day HR support.'],
    ['في مركز العلامات المميزة خلال الفصل الأول 2024 فرزت المرشحين ونسّقت برامج التدريب. وشاركت في تقييمات الأداء الدورية ونظّمت ورش العمل والاجتماعات.', 'At the Distinctive Marks Center in the first semester of 2024 I screened candidates and coordinated training programs. I took part in regular performance evaluations and organized workshops and meetings.'],
    ['لم يكن عملًا تقنيًا لكنه عرّفني على العمل بسجلات حقيقية وعلى التنسيق وعلى تقارير يعتمد عليها غيري.', 'It was not technical work but it introduced me to working with real records and coordination and reports that other people rely on.'],
  ] },
  { divider: true, id: 'y2025', year: '2025', title: ['التجربة والبناء', 'Experimenting & Building'] },
  { project: 'healthy-home', year: '2025' },
  { divider: true, id: 'y2026', year: '2026', title: ['التوسع والاستكشاف', 'Expanding & Exploring'] },
  { project: 'rifqa', year: '2026' },
  { project: 'jisr', year: '2026' },
  { id: 'lead', year: '2026', mark: true, date: ['من يوليو 2026 حتى الآن', 'July 2026 to now'], title: ['القيادة والمبادرات', 'Leadership & Initiatives'],
    steps: [['عضوة في نادي هاش · يوليو 2026', 'Hash Club member · July 2026'], ['قائدة لجنة التسويق والإعلام · أواخر سبتمبر 2026', 'Marketing & Media Committee lead · late September 2026'], ['حتى الآن', 'Present']],
    lines: [
      ['قدت لجنة التسويق والإعلام في نادي هاش وشاركت في تنظيم مبادرات مجتمعية مثل ساحة هاش ومبادرات سوق العمل. تعلمت فيها كيف أنظم الفريق وأخطط وأتابع التنفيذ وأحوّل الفكرة إلى تجربة لها أثر.', 'I led the Marketing & Media Committee at Hash Club and helped organise community initiatives like Hash Square and job market initiatives. They taught me how to organise a team, plan, follow through and turn an idea into an experience with real impact.'],
    ],
    tags: [['ساحة هاش', 'Hash Square'], ['مبادرات سوق العمل', 'Job Market Initiatives']] },
  { project: 'national-day-wall', year: '2026' },
  { project: 'national-day-map', year: '2026' },
  { id: 'pm', year: '2026', mark: true, date: ['ديسمبر 2026', 'December 2026'], title: ['إدارة المشاريع', 'Project Management'], lines: [
    ['درست إدارة المشاريع وطبّقتها في مشروع «مقدام» من التخطيط إلى التنفيذ.', 'I studied project management and applied it to the “Moqdam” project from planning to delivery.'],
    ['ضمن مقرر إدارة المشاريع التطبيقية PRM125 مع فريق. دوري فيه مالكة التطبيق وقائدة مرحلة ميثاق المشروع وخطة العمل.', 'Part of the Applied Project Management course PRM125 with a team. My role is App Owner and lead for the Project Charter and Work Plan phase.'],
  ] },
];

const ENDING = {
  title: ['والقصة لم تنتهِ هنا', 'And the story doesn’t end here'],
  lines: [
    ['ما زلت أتعلم وأجرب وأسعى نحو أشياء أكبر وما زالت هناك فصول لم تُكتب بعد.', 'I’m still learning and experimenting and reaching for bigger things. There are chapters yet to be written.'],
    ['أنا متاحة لفرص العمل والتعاون والمشاريع الجديدة ويسعدني أن تكون خطوتنا القادمة شيئًا نبنيه معًا.', 'I’m open to job opportunities and collaborations and new projects and I’d love for our next step to be something we build together.'],
    ['لديك فرصة أو فكرة؟ راسلني', 'Have an opportunity or an idea? Message me'],
  ],
};


// ---------- floating skill tiles (decorative; the label is the only part read out) ----------
// brand marks: simple-icons (CC0); line icons: lucide (ISC), stroke 1.5
const SK = {
  flutter: { label: 'Flutter', brand: '#02569B', svg: '<path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"/>' },
  dart: { label: 'Dart', brand: '#0175C2', svg: '<path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z"/>' },
  python: { label: 'Python', brand: '#3776AB', svg: '<path d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088"/>' },
  ai: { label: ['الذكاء الاصطناعي', 'AI'], line: true, svg: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>' },
  automation: { label: ['الأتمتة', 'Automation'], line: true, svg: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>' },
  it: { label: ['تقنية المعلومات', 'IT'], line: true, svg: '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>' },
};
// where they float: [skill, position class, parallax speed, rotation°, float delay s, size px, float period s, keep on mobile]
const TK = {
  hero: [['flutter', 'hero-a', -0.07, -9, -0.4, 68, 5.2], ['it', 'hero-b', 0.05, 11, -2.1, 56, 4.4]],
  y2025: [['flutter', 'far-a', 0.06, 10, -0.9, 64, 5.0, true]],
  y2026: [['dart', 'far-a', -0.05, -11, -2.6, 64, 4.6, true]],
  lead: [['ai', 'far-a', 0.05, 6, -1.8, 60, 5.4], ['automation', 'far-b', -0.06, -10, -0.2, 66, 4.2]],
  pm: [['python', 'far-a', 0.05, -6, -3.4, 64, 5.8]],
  end: [['dart', 'end-a', 0.08, 12, -1.0, 60, 4.9], ['it', 'end-b', -0.06, -8, -2.8, 68, 5.3, true]],
};

const ICON = {
  doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.75h8.5L19 7.25V21.25H6z"/><path d="M14.5 2.75v4.5H19"/><path d="M9 11h7M9 14h7M9 17h5"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10H10l-4 3.5v-3.5H4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
};

function page(L) {
  const ar = L === 'ar';
  const t = (pair) => { const v = Array.isArray(pair) ? pair[ar ? 0 : 1] : pair; return ar ? v.replace(/Healthy Home(?![^<]*>)/g, 'Healthy&nbsp;Home') : v; };
  const root = ar ? '' : '../';                                    // pages live at / and /en/
  const img = (p) => `${root}images/projects/${p}`;
  const TITLE = t(['أمل الزهراني · سنتان من الاستكشاف', 'Amal Alzahrani · Two years of exploring']);
  const DESC = t(['سنتان من التجربة والبناء. أبرمج وأخطط وأنظّم وأقود… ولكل مهارة بداية.', 'Two years of experimenting and building. I code, plan, organise and lead… and every skill has a beginning.']);
  const newTab = t([' (يفتح في نافذة جديدة)', ' (opens in a new tab)']);
  const ext = (s) => `<a href="${s.href}" rel="noopener" target="_blank">${s.name}<span class="sr-only">${newTab}</span></a>`;
  const copyChip = (cls = '') => `<div class="chip ${cls}">
        <span class="chip__mail" dir="ltr">${EMAIL}</span>
        <button type="button" class="pill pill--white" data-copy="${EMAIL}" data-done="${t(['تم النسخ ✓', 'Copied ✓'])}">${t(['نسخ', 'Copy'])}</button>
        ${cls ? '' : `<a class="pill pill--line" href="${ar ? 'en/' : '../'}" lang="${ar ? 'en' : 'ar'}" hreflang="${ar ? 'en' : 'ar'}" data-lang-switch>${ar ? 'EN' : 'عربي'}</a>`}
      </div>`;

  // hero grid line cells: 4 cols x 5 rows (row 5 used on mobile only)
  let cells = '';
  for (let r = 1; r <= 5; r++) for (let c = 1; c <= 4; c++) cells += `<span class="gl" data-r="${r}" data-c="${c}" style="grid-area:${r}/${c}"></span>`;

  // ---- project card ----
  const shot = (s) => `<span class="scr__in"><img src="${img(s[0])}" alt="${t(s[3])}" width="${s[1]}" height="${s[2]}" loading="lazy" decoding="async"></span>`;
  const media = (p) => {
    const [a, b] = p.shots;
    const browser = (s, extra) => `<div class="mi mi--browser${extra}"><div class="browser"><span class="browser__bar" aria-hidden="true"><i></i><i></i><i></i></span><div class="scr">${shot(s)}</div></div></div>`;
    if (p.mock === 'web') return browser(a, '');
    if (p.mock === 'pair') return browser(a, ' mi--back') + `<div class="mi mi--phone mi--front"><span class="ph"><span class="scr">${shot(b)}</span></span></div>`;
    return p.shots.map((s, k) => `<div class="mi mi--phone mi--p${k + 1}"><span class="ph"><span class="scr">${shot(s)}</span></span></div>`).join('');
  };
  const btn = (href, label) => `<a class="pill pill--dark pill--lg" href="${href}" rel="noopener" target="_blank">${label} <span aria-hidden="true">↗</span><span class="sr-only">${newTab}</span></a>`;
  let no = 0;
  // handwritten note that draws itself in on hover, pointing back at the card's button
  const note = (p) => `<span class="pnote" aria-hidden="true"><svg viewBox="0 0 92 56"><path class="pnote__a" pathLength="1" d="M86 12 C 64 2, 32 8, 10 38"/><path class="pnote__h" pathLength="1" d="M23 36 L 10 38 L 12 25"/></svg><span class="pnote__t">${p.live ? t(['جرّبه بنفسك!', 'try it yourself!']) : t(['الكود هنا!', 'code’s here!'])}</span></span>`;
  const tk = ([k, pos, par, rot, delay, size, period, keep]) => {
    const x = SK[k];
    const svg = x.line
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${x.svg}</svg>`
      : `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${x.svg}</svg>`;
    return `<span class="tk tk--${pos}${keep ? ' tk--m' : ''}" data-par="${par}" data-k="${k}" style="--rot:${rot}deg;--d:${delay}s;--s:${size}px;--t:${period}s${x.brand ? `;--brand:${x.brand}` : ''}"><span class="tk__f"><span class="tk__tile">${svg}</span></span><span class="tk__l"${x.line ? '' : ' lang="en"'}>${t(x.label)}</span></span>`;
  };
  const tks = (key) => (TK[key] || []).map(tk).join('');
  // the statement's orbit: all six tiles ride the faint circle (placed and turned by sheets.js)
  const ORB = [['flutter', -6], ['dart', 7], ['python', -8], ['ai', 5], ['automation', -4], ['it', 8]];
  const orbTile = ([k, rot], i) => {
    const x = SK[k];
    const svg = x.line
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${x.svg}</svg>`
      : `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${x.svg}</svg>`;
    return `<span class="ob" style="--i:${i}"><span class="tk tk--orb" data-k="${k}" style="--rot:${rot}deg;--d:${(-i * 0.7).toFixed(1)}s;--t:${(4.4 + (i % 3) * 0.6).toFixed(1)}s"><span class="tk__f"><span class="tk__tile">${svg}</span></span><span class="tk__l"${x.line ? '' : ' lang="en"'}>${t(x.label)}</span></span></span>`;
  };
  const orbit = `<div class="orbit" data-orbit aria-hidden="true"><svg class="orbit__ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49.9" pathLength="1"/></svg>${ORB.map(orbTile).join('')}</div>`;
  const divider = (d) => `<div class="tl__item ch div" id="${d.id}" data-year="${d.year}">
        <span class="tl__dot tl__dot--div" aria-hidden="true"></span>
        <p class="div__y rv">${d.year}</p>
        <h3 class="div__t rv">${t(d.title)}</h3>
        ${tks(d.id)}
      </div>`;
  const card = (slug, year, n) => {
    const p = P[slug];
    const primary = p.live || p.github;
    const ttl = t(p.title);
    return `<article class="tl__item pc" id="p-${slug}" data-year="${year}" aria-labelledby="pj-${slug}">
        <span class="tl__dot tl__dot--proj" aria-hidden="true"></span>
        <div class="pc__frame">
          <div class="pc__screen">
            <div class="pc__txt">
              <p class="pcl pc__lab"><span class="pc__no">${String(n).padStart(2, '0')}</span> ${t(p.label)}</p>
              <h3 class="pcl pc__h" id="pj-${slug}"${p.en ? ' lang="en"' : ''}>${ttl}</h3>
              <p class="pcl pc__d">${t(p.desc)}</p>
              ${p.tools.length ? `<ul class="pcl pc__tools" aria-label="${t(['الأدوات', 'Tools'])}">${p.tools.map((x) => `<li class="pill pill--line">${t(x)}</li>`).join('')}</ul>` : ''}
              <div class="pcl pc__btns">${p.github ? btn(p.github, 'GitHub') : ''}${p.live ? btn(p.live, 'Live') : ''}${note(p)}</div>
            </div>
            <a class="pc__media pc__media--${p.mock}" href="${primary}" rel="noopener" target="_blank" tabindex="-1" data-act="${p.live ? t(['افتح الموقع ↗', 'Open site ↗']) : 'GitHub ↗'}">
              <span class="sr-only">${ttl}${newTab}</span>
              <span class="pc__zoom">${media(p)}</span>
            </a>
          </div>
        </div>
      </article>`;
  };
  const chapter = (c) => `<article class="tl__item ch${c.mark ? ' ch--mark' : ''}" id="ch-${c.id}" data-year="${c.year}" aria-labelledby="cht-${c.id}">
        <span class="tl__dot" aria-hidden="true"></span>
        <p class="ch__date rv">${t(c.date)}</p>
        <h3 class="ch__t rv" id="cht-${c.id}">${t(c.title)}</h3>
        ${c.steps ? `<ol class="ch__steps">${c.steps.map((x) => `<li>${t(x)}</li>`).join('')}</ol>` : ''}
        ${c.lines.map((l) => `<p class="ch__p rv">${t(l)}</p>`).join('\n        ')}
        ${tks(c.id)}
        ${c.tags ? `<ul class="ch__tags" aria-label="${t(['المبادرات', 'Initiatives'])}">${c.tags.map((x) => `<li class="pill pill--line">${t(x)}</li>`).join('')}</ul>` : ''}
      </article>`;

  return `<!DOCTYPE html>
<html lang="${L}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${TITLE}</title>
  <meta name="description" content="${DESC}">
  <link rel="canonical" href="${SITE}${ar ? '' : 'en/'}">
  <link rel="alternate" hreflang="ar" href="${SITE}">
  <link rel="alternate" hreflang="en" href="${SITE}en/">
  <link rel="alternate" hreflang="x-default" href="${SITE}">
  <meta property="og:type" content="profile">
  <meta property="og:site_name" content="${t(['أمل الزهراني', 'Amal Alzahrani'])}">
  <meta property="og:title" content="${TITLE}">
  <meta property="og:description" content="${DESC}">
  <meta property="og:url" content="${SITE}${ar ? '' : 'en/'}">
  <meta property="og:locale" content="${ar ? 'ar_SA' : 'en_US'}">
  <meta property="og:locale:alternate" content="${ar ? 'en_US' : 'ar_SA'}">
  <meta property="og:image" content="${SITE}images/og/amal-${L}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${TITLE}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${TITLE}">
  <meta name="twitter:description" content="${DESC}">
  <meta name="twitter:image" content="${SITE}images/og/amal-${L}.jpg">
  <link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
  <link rel="preload" href="${root}fonts/${ar ? 'IBMPlexSansArabic-700-arabic' : 'Mulish-400-latin'}.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${root}fonts/${ar ? 'IBMPlexSansArabic-400-arabic' : 'Unbounded-600-latin'}.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}fonts/fonts.css">
  <link rel="stylesheet" href="${root}css/sheets.css">
  <script>document.documentElement.classList.add('js')</script>
  <script type="module" src="${root}js/sheets.js"></script>
</head>
<body>
<a class="skip" href="#story">${t(['تخطَّ إلى القصة', 'Skip to the story'])}</a>
<div class="pcur" aria-hidden="true" data-pcur><span></span></div>
<main id="main">

<!-- ===== HERO ===== -->
<section class="sheet sheet--grey hero" id="top" data-hash aria-labelledby="hero-name">
  <div class="hero__grid">
    ${cells}
    <header class="bar">
      ${copyChip()}
      <nav class="bar__nav" aria-label="${t(['أقسام الصفحة', 'Page sections'])}">
        <a href="#story" data-scroll>${t(['القصة', 'Story'])}</a>
        <a href="#contact" data-scroll>${t(['تواصل', 'Contact'])}</a>
      </nav>
      <p class="bar__soc">${SOC.map(ext).join('<span aria-hidden="true"> / </span>')}</p>
    </header>

    <div class="hero__id">
      <p class="hero__hello">${t(['أهلًا بك', 'Hello there'])}</p>
      <h1 class="hero__name" id="hero-name">${t(['أنا أمل', 'I’m Amal'])}<sup class="star" aria-hidden="true">*</sup></h1>
    </div>

    <div class="hero__intro">
      <p class="hero__lead">${t(['سنتان منذ تخرّجي.', 'Two years since I graduated.'])}</p>
      <p>${t(['خطّطت وجرّبت وتعلّمت وتطوّرت. خضت تجارب مختلفة واكتشفت مسارات جديدة وواصلت العمل على نفسي وصناعة فرصي لتكون كل خطوة بداية لشيء أكبر.', 'I planned and experimented and learned and grew. I took on different experiences and discovered new paths and kept working on myself and creating my own chances so every step becomes the start of something bigger.'])}</p>
    </div>

    <ul class="hero__links">
      <li><a href="#story" data-scroll>${ICON.doc}<span>${t(['إن أردت قصتي', 'My story'])}</span></a><span class="star" aria-hidden="true">**</span></li>
      <li><a href="mailto:${EMAIL}">${ICON.chat}<span>${t(['أو لنتحدّث', 'Or have a chat'])}</span></a></li>
    </ul>

    <div class="hero__notes">
      <p><span class="star">*</span> ${t(['أبني تطبيقات جوال وتجارب ويب وأتعلّم إدارة المشاريع.', 'I build mobile apps and web experiences and I am learning project management.'])}</p>
      <p><span class="star">**</span> ${t(['القصة كاملة بالترتيب في الأسفل.', 'The full story is below in order.'])}</p>
    </div>

    ${tks('hero')}
    <ul class="hero__soc" aria-label="${t(['حساباتي', 'Profiles'])}">
      ${SOC.map((s, k) => `<li class="vs">${ext(s)}${k === 1 ? `<span class="hand" aria-hidden="true"><svg viewBox="0 0 60 70"><path d="M8 64 C 18 50, 40 50, 44 30 C 46 22, 44 14, 40 8"/><path d="M32 13 L40 7 L46 15"/></svg><span class="hand__t">${t(['الكود هنا!', 'code lives here!'])}</span></span>` : ''}</li>`).join('\n      ')}
    </ul>
  </div>
</section>

<!-- ===== STATEMENT ===== -->
<section class="sheet sheet--grey stmt" aria-labelledby="stmt-title">
  ${orbit}

  <div class="stmt__body">
    <p class="tag">${t(['أبني منتجات رقمية', 'digital product builder'])}</p>
    <h2 class="stmt__h" id="stmt-title">
      <span>${t(['أبني', 'build'])}</span> <span class="b">${t(['منتجات', 'products'])}</span><br>
      <span>${t(['أحلّ', 'solve'])}</span> <span class="b">${t(['مشكلات', 'problems'])}</span><br>
      <span>${t(['وأنظّم', 'organise'])}</span> <span class="b">${t(['العمل', 'work'])}</span><span class="dot-b">.</span>
    </h2>
    <p class="stmt__lead">${t(['سنتان من التجربة والبناء.', 'Two years of experimenting and building.'])}</p>
    <p class="stmt__p">${t(['أبرمج وأخطط وأنظّم وأقود… ولكل مهارة بداية.', 'I code, plan, organise and lead… and every skill has a beginning.'])}</p>
    <p class="stmt__q"><a class="stmt__more" href="#story" data-scroll>${t(['القصة كاملة تحت', 'The full story is below'])} <span class="stmt__arw" aria-hidden="true">↓</span></a></p>
  </div>
</section>

<!-- ===== THE STORY ===== -->
<section class="sheet sheet--grey story" id="story" data-hash aria-labelledby="story-title">
  <h2 class="story__t" id="story-title">${t(['سنتان من الاستكشاف.', 'Two years of exploring.'])}</h2>
  <p class="story__sub">${t(['من 2024 حتى الآن بالترتيب.', 'From 2024 until now in order.'])}</p>
  <div class="tl" data-tl>
    <div class="tl__rail" aria-hidden="true">
      <span class="tl__line"><i data-tl-fill></i></span>
      <span class="tl__year" data-tl-year>2024</span>
    </div>
    <div class="tl__items">
      ${STORY.map((s) => (s.project ? card(s.project, s.year, ++no) : s.divider ? divider(s) : chapter(s))).join('\n      ')}
    </div>
  </div>


<!-- ===== ENDING: a centred card on the story grid ===== -->
<div class="endwrap">
  ${tks('end')}
<section class="sheet sheet--white endsheet" id="contact" data-hash aria-labelledby="end-title">
  <div class="end ch">
    <h2 class="end__t rv" id="end-title">${t(ENDING.title).replace(/(\S+)$/, '<span class="w end__last">$1<span class="end__dots">…</span></span>')}</h2>
    ${ENDING.lines.map((l) => `<p class="end__p rv">${t(l)}</p>`).join('\n    ')}
    <div class="end__chip">${copyChip('chip--lg')}</div>
    <ul class="end__soc" aria-label="${t(['حساباتي', 'Profiles'])}">
      ${SOC.map((x) => `<li><a class="pill pill--line pill--lg" href="${x.href}" rel="noopener" target="_blank">${x.name} <span aria-hidden="true">↗</span><span class="sr-only">${newTab}</span></a></li>`).join('\n      ')}
    </ul>
    <p class="sr-only" role="status" aria-live="polite" data-copy-status></p>
  </div>
</section>
</div>
</section>


</main>
<footer class="foot foot--page">
    <span>${t(['© 2026 أمل الزهراني', '© 2026 Amal Alzahrani'])}</span>
    <span class="foot__soc">${SOC.map(ext).join('<span aria-hidden="true"> / </span>')}</span>
  </footer>
</body>
</html>
`;
}

const dir = new URL('../', import.meta.url);                       // the repo root = the published site
writeFileSync(new URL('index.html', dir), page('ar'));
mkdirSync(new URL('en/', dir), { recursive: true });
writeFileSync(new URL('en/index.html', dir), page('en'));

// ---------- old addresses (/about, /work/<project>) forward to the matching place on the page ----------
const PROJECTS = ['healthy-home', 'rifqa', 'jisr', 'national-day-wall', 'national-day-map'];
const redirect = (to, ar) => `<!DOCTYPE html>
<html lang="${ar ? 'ar' : 'en'}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>${ar ? 'جارٍ التحويل…' : 'Redirecting…'}</title>
  <link rel="canonical" href="${SITE}${ar ? '' : 'en/'}">
  <meta http-equiv="refresh" content="0; url=${to}">
  <script>location.replace(${JSON.stringify(to)})</script>
</head>
<body><p><a href="${to}">${ar ? 'انتقلت هذه الصفحة. اضغط هنا للمتابعة.' : 'This page has moved. Continue here.'}</a></p></body>
</html>
`;
const put = (path, html) => { const u = new URL(path, dir); mkdirSync(new URL('.', u), { recursive: true }); writeFileSync(u, html); };
for (const ar of [true, false]) {
  const pre = ar ? '' : 'en/';
  put(`${pre}about/index.html`, redirect('../#story', ar));
  put(`${pre}work/index.html`, redirect('../#story', ar));
  for (const p of PROJECTS) put(`${pre}work/${p}/index.html`, redirect(`../../#p-${p}`, ar));
}

// ---------- 404: GitHub Pages serves it at any missing address, so every link here is absolute ----------
const BASE = new URL(SITE).pathname;                               // '/portfolio/'
put('404.html', `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>الصفحة غير موجودة · Page not found</title>
  <link rel="icon" href="${BASE}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${BASE}fonts/fonts.css">
  <style>
    :root { --bg:#F2F2F0; --line:#E3E3E0; --text:#1E1E1E; --body:#5A5A5A; --accent:#2448E8; --dark:#111; }
    * { box-sizing: border-box; }
    html { background: var(--bg); color: var(--text); }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px;
      background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px);
      background-size: 25% 25%; font: 400 17px/1.6 "Mulish", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
    main { width: min(960px, 100%); background: #fff; border-radius: 40px; padding: clamp(40px, 8vw, 96px) clamp(24px, 6vw, 56px);
      box-shadow: 0 2px 6px rgba(0,0,0,.04), 0 20px 40px rgba(0,0,0,.06); text-align: center; }
    .code { font: 700 clamp(72px, 14vw, 140px)/1 "Unbounded", "Mulish", sans-serif; letter-spacing: -.04em; color: var(--text); }
    .code b { color: var(--accent); font-weight: inherit; }
    .langs { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-top: 40px; }
    section[lang="ar"] { border-left: 1px solid var(--line); }        /* the line between the two columns */
    h1 { margin: 0; font-size: clamp(22px, 2.4vw, 28px); line-height: 1.3; }
    p { margin: 8px 0 24px; color: var(--body); }
    [lang="ar"] { font-family: "IBM Plex Sans Arabic", system-ui, sans-serif; }
    [lang="ar"] h1 { font-weight: 700; }
    [lang="en"] h1 { font-weight: 700; }
    a { display: inline-flex; align-items: center; gap: 6px; height: 44px; padding: 0 22px; border-radius: 999px;
      background: var(--dark); color: #fff; text-decoration: none; font-weight: 600; font-size: 15px; transition: background .2s; }
    a:hover { background: var(--accent); }
    a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    @media (max-width: 640px) { .langs { grid-template-columns: 1fr; } section[lang="ar"] { border-left: 0; } section + section { border-top: 1px solid var(--line); padding-top: 32px; } }
  </style>
</head>
<body>
  <main>
    <p class="code" aria-hidden="true" dir="ltr">4<b>0</b>4</p>
    <div class="langs">
      <section lang="ar" dir="rtl">
        <h1>الصفحة غير موجودة</h1>
        <p>يبدو أن هذا الرابط قديم أو غير صحيح.</p>
        <a href="${BASE}">العودة إلى الرئيسية</a>
      </section>
      <section lang="en" dir="ltr">
        <h1>Page not found</h1>
        <p>This link looks old or mistyped.</p>
        <a href="${BASE}en/">Back to the home page</a>
      </section>
    </div>
  </main>
</body>
</html>
`);
console.log('site: index.html + en/index.html + 404.html + redirects for /about and /work');
