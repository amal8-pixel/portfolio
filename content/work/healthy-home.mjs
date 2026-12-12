// Healthy Home — bilingual case-study content. Each text is [Arabic, English].
// Source: the healthy_app repository. Individual project, from scratch through launch.
// Search is visual only; add-to-cart shows a confirmation (no cart screen in the code).
export default {
  slug: 'healthy-home',
  accent: '#6AAF5E',
  year: '2025',
  title: ['Healthy Home', 'Healthy Home'],
  metaDesc: [
    'Healthy Home: تطبيق Flutter بواجهة عربية لتصفّح الأغذية الصحية وعرض تفاصيلها وإضافتها إلى السلة. مشروع فردي من الصفر حتى الإطلاق.',
    'Healthy Home: a Flutter app with an Arabic interface for browsing healthy food, viewing details and adding items to the cart. An individual project from scratch through launch.',
  ],
  lede: [
    'تطبيق جوال لطلب الأغذية الصحية بسهولة: تصفّح واضح، وتفاصيل كل وجبة، وإضافة إلى السلة، بواجهة عربية كاملة.',
    'A mobile app for ordering healthy food easily: clear browsing, details for every meal, and add-to-cart — with a fully Arabic interface.',
  ],
  authorship: ['مشروع فردي — من الصفر حتى الإطلاق', 'Individual project — from scratch through launch'],
  context: ['تطبيق لطلب الأغذية الصحية', 'A healthy-food ordering app'],
  platform: ['تطبيق جوال · Flutter', 'Mobile app · Flutter'],
  links: [
    { href: 'https://github.com/amal8-pixel/healthy_app', label: ['الكود على GitHub', 'Code on GitHub'] },
  ],
  cover: {
    kind: 'phones',
    extra: 'cv--paper',
    items: [
      { src: '01', w: 526, h: 1100, alt: ['شاشة الترحيب في Healthy Home', 'Healthy Home welcome screen'] },
      { src: '02', w: 522, h: 1100, alt: ['الصفحة الرئيسية: شبكة الوجبات بالسعر والتقييم', 'Home: a grid of meals with price and rating'] },
      { src: '03', w: 514, h: 1100, alt: ['تفاصيل وجبة مع زر الإضافة إلى السلة', 'Meal details with the add-to-cart button'] },
    ],
  },

  problem: [
    ['من يبحث عن خيارات صحية يحتاج أن يرى ما المتاح بسرعة: ما الوجبة، ومكوّناتها، وسعرها، وتقييمها — ثم يضيفها إلى طلبه دون خطوات كثيرة.',
      'Someone looking for healthy options needs to see what is available quickly: what the meal is, what is in it, its price and rating — and then add it to their order without many steps.'],
    ['وكثير من التطبيقات المشابهة لا تراعي القارئ العربي في الاتجاه والخط وترتيب العناصر.',
      'And many similar apps do not account for Arabic readers in direction, type and the order of elements.'],
  ],
  contextBody: [
    ['بنيتُ Healthy Home بمفردي من الصفر حتى الإطلاق، كتطبيق Flutter بواجهة عربية. ركّزت فيه على أساسيات بناء الواجهات والتنقّل بين الشاشات.',
      'I built Healthy Home on my own from scratch through launch, as a Flutter app with an Arabic interface. I focused on the fundamentals of building interfaces and moving between screens.'],
  ],
  idea: [
    ['تطبيق خفيف بثلاث محطات: ترحيب، ثم شبكة من الوجبات الصحية بالصورة والسعر والتقييم، ثم صفحة تفاصيل لكل وجبة مع زر للإضافة إلى السلة.',
      'A light app with three stops: a welcome screen, then a grid of healthy meals with photo, price and rating, then a details page for each meal with an add-to-cart button.'],
  ],

  mine: [
    ['عملت على التطبيق كاملًا بمفردي: تصميم الواجهات، وبناء الشاشات، وتنظيم بيانات الوجبات، والتنقّل، ودعم اتجاه العربية.',
      'I did the whole app myself: designing the interfaces, building the screens, structuring the meal data, navigation, and right-to-left Arabic support.'],
  ],
  team: null,
  process: [
    { t: ['تحديد الشاشات الأساسية', 'Defining the core screens'], d: ['الترحيب، والرئيسية، وتفاصيل الوجبة.', 'Welcome, home, and meal details.'] },
    { t: ['تنظيم البيانات', 'Structuring the data'], d: ['نموذج للوجبة يضم الاسم والوصف والسعر والتقييم والصورة، وقائمة وجبات داخل التطبيق.', 'A meal model with name, description, price, rating and image, and a list of meals inside the app.'] },
    { t: ['بناء الواجهات', 'Building the interfaces'], d: ['شبكة الوجبات، وصفحة التفاصيل، وشريط التنقّل السفلي.', 'The meal grid, the details page and the bottom navigation bar.'] },
    { t: ['دعم العربية', 'Arabic support'], d: ['ضبط الاتجاه من اليمين إلى اليسار في كل الشاشات.', 'Setting right-to-left direction across every screen.'] },
    { t: ['الإطلاق', 'Launch'], d: ['تجميع التطبيق ونشر الكود.', 'Putting the app together and publishing the code.'] },
  ],
  design: [
    { t: ['الأخضر لوعد الطعام الصحي', 'Green for the promise of healthy food'], d: ['لون أخضر واحد للعناوين والأزرار، على خلفيات فاتحة تُبرز صور الوجبات.', 'A single green for headings and buttons, on light backgrounds that let the food photos stand out.'] },
    { t: ['البطاقة تقول كل شيء', 'The card says it all'], d: ['كل بطاقة في الشبكة تعرض الصورة والاسم والسعر والتقييم، فيقارن المستخدم دون فتح كل وجبة.', 'Each card in the grid shows photo, name, price and rating, so people can compare without opening every meal.'] },
    { t: ['زر واحد واضح', 'One clear button'], d: ['في صفحة التفاصيل زر واحد بعرض الشاشة للإضافة إلى السلة.', 'The details page has a single full-width add-to-cart button.'] },
    { t: ['واجهة عربية', 'An Arabic interface'], d: ['النصوص والترتيب واتجاه العناصر مبنية للقارئ العربي.', 'Text, order and the direction of elements are built for Arabic readers.'] },
  ],
  impl: [
    ['التطبيق مبني بـ Flutter وDart، ببيانات وجبات مضمّنة في التطبيق. يضم شاشة ترحيب، وصفحة رئيسية بشبكة الوجبات وحقل بحث وشريط تنقّل سفلي، وصفحة تفاصيل لكل وجبة.',
      'The app is built with Flutter and Dart, with meal data included in the app. It has a welcome screen, a home page with the meal grid, a search field and a bottom navigation bar, and a details page for each meal.'],
    ['زر الإضافة إلى السلة يعرض رسالة تأكيد، ولا توجد في الكود شاشة سلة منفصلة. وحقل البحث ظاهر في الواجهة دون منطق بحث خلفه.',
      'The add-to-cart button shows a confirmation message; there is no separate cart screen in the code. The search field is visible in the interface without search logic behind it.'],
  ],
  stack: ['Flutter', 'Dart', ['واجهة عربية RTL', 'Arabic RTL interface']],
  features: [
    { f: ['شاشة الترحيب', 'Welcome screen'], st: 'done' },
    { f: ['تصفّح الوجبات بالصورة والسعر والتقييم', 'Browsing meals with photo, price and rating'], st: 'done' },
    { f: ['صفحة تفاصيل الوجبة', 'Meal details page'], st: 'done' },
    { f: ['الإضافة إلى السلة', 'Add to cart'], note: ['يعرض رسالة تأكيد؛ لا توجد شاشة سلة في الكود', 'Shows a confirmation; there is no cart screen in the code'], st: 'ui' },
    { f: ['واجهة عربية من اليمين إلى اليسار', 'Arabic right-to-left interface'], st: 'done' },
    { f: ['البحث', 'Search'], note: ['حقل ظاهر دون منطق بحث', 'A visible field without search logic'], st: 'ui' },
  ],
  limits: [
    ['البحث مرئي فقط، ولا يصفّي النتائج.', 'Search is visual only and does not filter results.'],
    ['لا توجد شاشة سلة منفصلة؛ زر الإضافة يعرض تأكيدًا فقط.', 'There is no separate cart screen; the add button only shows a confirmation.'],
    ['بيانات الوجبات ثابتة داخل التطبيق، دون قاعدة بيانات أو حسابات مستخدمين أو دفع.', 'Meal data is fixed inside the app, with no database, user accounts or payment.'],
  ],
  outcome: [
    ['تطبيق Flutter مكتمل في نطاقه، أُطلق ونُشر كوده على GitHub: تصفّح وتفاصيل وإضافة إلى السلة بواجهة عربية.',
      'A Flutter app complete within its scope, launched and published on GitHub: browsing, details and add-to-cart in an Arabic interface.'],
  ],
  learning: [
    ['تعلّمت أساسيات بناء الواجهات في Flutter، وتنظيم البيانات في نماذج، والتنقّل بين الشاشات، وضبط الاتجاه العربي. وتعلّمت أيضًا ألا أقدّم عنصرًا ظاهرًا في الواجهة كميزة مكتملة قبل أن يعمل فعلًا.',
      'I learned the fundamentals of building interfaces in Flutter, structuring data into models, moving between screens and getting Arabic direction right. I also learned not to present a visible element as a finished feature until it actually works.'],
  ],

  gallery: {
    kind: 'phones',
    extra: 'g-phones--stagger',
    band: 'paper',
    title: ['ثلاث محطات، طلب واحد', 'Three stops, one order'],
    items: [
      { src: '01', w: 526, h: 1100, alt: ['شاشة الترحيب بشعار التطبيق وزر البدء', 'Welcome screen with the app logo and a start button'], cap: ['الترحيب', 'Welcome'] },
      { src: '02', w: 522, h: 1100, alt: ['الرئيسية: شبكة الوجبات الصحية', 'Home: the grid of healthy meals'], cap: ['التصفّح', 'Browse'] },
      { src: '03', w: 514, h: 1100, alt: ['تفاصيل عصير الليمون مع زر الإضافة إلى السلة', 'Lemon juice details with the add-to-cart button'], cap: ['التفاصيل والإضافة إلى السلة', 'Details and add to cart'] },
    ],
  },
};
