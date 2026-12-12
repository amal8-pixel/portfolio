// National Day Map | خريطة اليوم الوطني — bilingual case-study content. Each text is [Arabic, English].
// Source: the live site and its screenshots only. Two-person team (teammate not named until confirmed).
// Technology is NOT described.
export default {
  slug: 'national-day-map',
  accent: '#4E9A6B',
  year: '2026',
  title: ['خريطة اليوم الوطني', 'National Day Map'],
  metaDesc: [
    'خريطة اليوم الوطني: تجربة ويب تفاعلية لاستكشاف مناطق المملكة الثلاث عشرة ومحتواها الثقافي. مشروع ثنائي.',
    'National Day Map: an interactive web experience for exploring the 13 regions of Saudi Arabia and their cultural content. A two-person project.',
  ],
  lede: [
    'خريطة تفاعلية لمناطق المملكة الثلاث عشرة: تختار منطقة، فتنتقل إلى صفحتها ومحتواها الثقافي.',
    'An interactive map of Saudi Arabia’s 13 regions: choose a region and move into its page and cultural content.',
  ],
  authorship: ['مشروع ثنائي تعاوني', 'Collaborative two-person project'],
  context: ['اليوم الوطني', 'Saudi National Day'],
  platform: ['تجربة ويب', 'Web experience'],
  links: [
    { href: 'https://ialwejdan.github.io/saudi-national/#region=jazan', label: ['الموقع المنشور', 'Live site'] },
  ],
  cover: {
    kind: 'cinema',
    items: [
      { src: '01', w: 1600, h: 1000, wide: true, alt: ['خريطة المملكة التفاعلية بعنوان «اكتشف المملكة»', 'The interactive map of Saudi Arabia, titled “Discover the Kingdom”'] },
    ],
  },

  problem: [
    ['لكل منطقة من مناطق المملكة الثلاث عشرة طابعها الثقافي، لكن التعرّف عليها يكون غالبًا عبر معلومات متفرّقة. في اليوم الوطني تبرز الحاجة إلى طريقة جذّابة تجمع هذا التنوّع في تجربة واحدة.',
      'Each of Saudi Arabia’s 13 regions has its own cultural character, but people often meet it through scattered pieces of information. Saudi National Day calls for an engaging way to bring that variety together in one experience.'],
  ],
  contextBody: [
    ['الخريطة مشروع تعاوني بين شخصين بمناسبة اليوم الوطني، والموقع منشور على رابط عام.',
      'The map is a collaborative two-person project for Saudi National Day, and the site is published at a public link.'],
    ['تعرض هذه الصفحة ما يظهر في الموقع المنشور. لا أصف هنا التقنيات المستخدمة في بنائه.',
      'This page describes what is visible on the published site. It does not describe the technology used to build it.'],
  ],
  idea: [
    ['تبدأ التجربة بخريطة المملكة تحت عنوان «اكتشف المملكة · من طبع إلى طبع»؛ يختار الزائر منطقة فينتقل إلى صفحتها، بصور واسعة ومحتوى عن معالمها.',
      'The experience opens on a map of the Kingdom under the title “Discover the Kingdom · from one character to another”; visitors choose a region and move into its page, with wide imagery and content about its landmarks.'],
  ],

  mine: [
    ['شاركت في المشروع كعضو في فريق من شخصين، وعملنا عليه معًا.',
      'I took part in the project as one of a two-person team, and we worked on it together.'],
  ],
  team: [
    ['المشروع عمل مشترك بين شخصين، ولا أقسّمه هنا إلى مسؤوليات منفصلة.',
      'The project is shared work between two people, and I do not divide it into separate responsibilities here.'],
  ],
  processIntro: [
    ['هذه هي المراحل التي يتكوّن منها العمل كما يظهر في الموقع المنشور:',
      'These are the parts the work consists of, as they appear on the published site:'],
  ],
  process: [
    { t: ['الفكرة', 'The idea'], d: ['استكشاف مناطق المملكة عبر خريطة واحدة بمناسبة اليوم الوطني.', 'Exploring the Kingdom’s regions through one map for Saudi National Day.'] },
    { t: ['المحتوى', 'Content'], d: ['محتوى ثقافي وصور لكل منطقة من المناطق الثلاث عشرة.', 'Cultural content and imagery for each of the 13 regions.'] },
    { t: ['الخريطة والتنقّل', 'Map and navigation'], d: ['خريطة قابلة للنقر تنقل إلى صفحة كل منطقة، ورابط مباشر لكل منطقة.', 'A clickable map that leads to each region’s page, with a direct link for every region.'] },
    { t: ['النشر', 'Publishing'], d: ['نشر الموقع على رابط عام.', 'Publishing the site at a public link.'] },
  ],
  design: [
    { t: ['تجربة سينمائية', 'A cinematic experience'], d: ['صور واسعة بعرض الشاشة وعناوين كبيرة، فتبدو كل منطقة كمشهد مستقل.', 'Full-width imagery and large titles, so each region feels like its own scene.'] },
    { t: ['هوية من الأخضر والسدو', 'Green and Sadu patterns'], d: ['خلفية خضراء داكنة مع زخارف مستوحاة من السدو.', 'A dark green background with Sadu-inspired patterns.'] },
    { t: ['ترقيم يوضح المكان', 'Numbering that shows where you are'], d: ['تظهر كل منطقة برقمها من ثلاث عشرة — مثل مكة المكرمة 02/13 — فيعرف الزائر موقعه في الرحلة.', 'Each region shows its number out of thirteen — such as Makkah 02/13 — so visitors know where they are in the journey.'] },
    { t: ['رابط لكل منطقة', 'A link for every region'], d: ['لكل منطقة عنوان خاص في الرابط، فيمكن مشاركة منطقة بعينها مباشرة.', 'Each region has its own address in the URL, so a specific region can be shared directly.'] },
  ],
  impl: [
    ['الموقع تجربة ويب منشورة. يظهر فيه: خريطة تفاعلية للمناطق الثلاث عشرة، وصفحة لكل منطقة برقمها، وأقسام لمعالم المنطقة — في مكة المكرمة مثلًا: مكة، وجدة التاريخية، والطائف.',
      'The site is a published web experience. It shows an interactive map of the 13 regions, a numbered page for every region, and sections on each region’s landmarks — for Makkah, for example: Makkah, Historic Jeddah and Taif.'],
    ['التقنيات المستخدمة غير موصوفة في هذه الصفحة.',
      'The technology used is not described on this page.'],
  ],
  stack: [['غير موصوفة', 'Not described']],
  features: [
    { f: ['خريطة تفاعلية للمناطق الثلاث عشرة', 'Interactive map of the 13 regions'], st: 'seen' },
    { f: ['صفحة لكل منطقة برقمها', 'A numbered page for every region'], st: 'seen' },
    { f: ['أقسام لمعالم المنطقة', 'Sections on each region’s landmarks'], st: 'seen' },
    { f: ['رابط مباشر لكل منطقة', 'A direct link for every region'], st: 'seen' },
  ],
  limits: [
    ['تصف هذه الصفحة ما يظهر في الموقع المنشور فقط؛ لم تُعرض هنا تفاصيل الكود أو التقنيات.', 'This page describes only what is visible on the live site; no code or technology details are shown here.'],
    ['مصادر المحتوى والصور غير موثّقة في هذه الصفحة.', 'The sources of the content and images are not documented on this page.'],
  ],
  outcome: [
    ['موقع منشور على رابط عام يتيح استكشاف المناطق الثلاث عشرة، لكل منطقة صفحتها ورابطها.',
      'A site published at a public link for exploring the 13 regions, with a page and a link for each.'],
  ],
  learning: [
    ['تعلّمت كيف يمكن لبنية واضحة — خريطة، ثم منطقة، ثم معالم — أن تحمل محتوى كثيرًا دون أن يضيع الزائر، وكيف يتوزع العمل في فريق صغير على مشروع غني بالمحتوى.',
      'I learned how a clear structure — map, then region, then landmarks — can carry a lot of content without losing visitors, and how a small team shares the work on a content-rich project.'],
  ],

  gallery: {
    kind: 'cinema',
    band: 'charcoal',
    title: ['من الخريطة إلى المنطقة', 'From the map to the region'],
    items: [
      { src: '01', w: 1600, h: 1000, wide: true, alt: ['الخريطة التفاعلية: اكتشف المملكة', 'The interactive map: Discover the Kingdom'], cap: ['الخريطة', 'The map'] },
      { src: '02', w: 1600, h: 1000, wide: true, alt: ['صفحة منطقة مكة المكرمة، المنطقة 02 من 13', 'The Makkah region page, region 02 of 13'], cap: ['المنطقة', 'The region'] },
      { src: '03', w: 1600, h: 1000, wide: true, alt: ['معالم منطقة مكة: مكة المكرمة وجدة التاريخية والطائف', 'Landmarks of the Makkah region: Makkah, Historic Jeddah and Taif'], cap: ['المعالم', 'Landmarks'] },
    ],
  },
};
