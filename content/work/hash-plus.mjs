// Hash Plus — bilingual case-study content. Each text is [Arabic, English].
// Source: the my_flutter_app repository. Individual project, built from scratch.
// Separate from Amal's Hash Plus ambassador role. Search is visual only; favorites not implemented.
export default {
  slug: 'hash-plus',
  accent: '#F09A36',
  year: '2025',
  title: ['هاش بلس', 'Hash Plus'],
  metaDesc: [
    'هاش بلس: تطبيق Flutter لمتجر منتجات تقنية — تصنيفات، وتفاصيل المنتجات، وسلة تعمل، وواجهات للدخول والتسجيل. مشروع فردي بُني من الصفر.',
    'Hash Plus: a Flutter shop app for tech products — categories, product details, a working cart, and sign-in and sign-up interfaces. An individual project built from scratch.',
  ],
  lede: [
    'متجر جوال للمنتجات التقنية — سماعات وساعات ذكية وشواحن — بتصنيفات واضحة، وتفاصيل لكل منتج، وسلة تحسب الإجمالي.',
    'A mobile shop for tech products — headphones, smartwatches and chargers — with clear categories, details for every product, and a cart that adds up the total.',
  ],
  authorship: ['مشروع فردي — من الصفر', 'Individual project — built from scratch'],
  context: ['تطبيق متجر · مستقل عن دوري سفيرةً لهاش بلس', 'A shop app · separate from my Hash Plus ambassador role'],
  platform: ['تطبيق جوال · Flutter', 'Mobile app · Flutter'],
  links: [
    { href: 'https://github.com/amal8-pixel/my_flutter_app', label: ['الكود على GitHub', 'Code on GitHub'] },
  ],
  cover: {
    kind: 'shelf',
    items: [
      { src: '01', w: 623, h: 1100, alt: ['الصفحة الرئيسية في هاش بلس: التصنيفات وشبكة المنتجات', 'Hash Plus home: categories and the product grid'] },
      { src: '02', w: 596, h: 1100, alt: ['صفحة منتج: سماعات لاسلكية بالسعر وزر الإضافة إلى السلة', 'Product page: wireless headphones with price and add-to-cart'] },
    ],
  },

  problem: [
    ['في متجر المنتجات التقنية يريد المتسوّق أن يصل إلى نوع المنتج الذي يبحث عنه بسرعة، وأن يرى سعره وتفاصيله، وأن يعرف كم سيدفع قبل أن يكمل الطلب.',
      'In a tech-products shop, shoppers want to reach the kind of product they are after quickly, see its price and details, and know how much they will pay before completing the order.'],
  ],
  contextBody: [
    ['بنيتُ هاش بلس بمفردي من الصفر كتطبيق متجر بواجهة عربية. المشروع مستقل عن دوري سفيرةً لهاش بلس؛ الاسم مشترك فقط.',
      'I built Hash Plus on my own from scratch as a shop app with an Arabic interface. The project is separate from my role as a Hash Plus ambassador; only the name is shared.'],
    ['ركّزت فيه على رحلة التسوّق كاملة: من التصنيف إلى المنتج إلى السلة.',
      'I focused on the whole shopping journey: from category to product to cart.'],
  ],
  idea: [
    ['رفّ منتجات منظّم: تصنيفات في أعلى الصفحة تصفّي الشبكة، وبطاقة لكل منتج بسعره، وصفحة تفاصيل، ثم سلة تُعدَّل فيها الكميات ويتحدّث الإجمالي مباشرة.',
      'An organised product shelf: categories at the top that filter the grid, a card for each product with its price, a details page, and then a cart where quantities change and the total updates immediately.'],
  ],

  mine: [
    ['عملت على التطبيق كاملًا بمفردي: تصميم الواجهات، وبناء الشاشات، ونموذج المنتجات، وتصفية التصنيفات، ومنطق السلة.',
      'I did the whole app myself: designing the interfaces, building the screens, the product model, category filtering and the cart logic.'],
  ],
  team: null,
  process: [
    { t: ['تحديد رحلة التسوّق', 'Mapping the shopping journey'], d: ['تصنيف، ثم منتج، ثم سلة.', 'Category, then product, then cart.'] },
    { t: ['نموذج المنتج', 'The product model'], d: ['الاسم والسعر والصورة والتصنيف، وقائمة منتجات تجريبية.', 'Name, price, image and category, plus a list of sample products.'] },
    { t: ['الرئيسية والتصنيفات', 'Home and categories'], d: ['شبكة المنتجات وأزرار تصنيف تصفّيها.', 'The product grid and category chips that filter it.'] },
    { t: ['التفاصيل والسلة', 'Details and cart'], d: ['صفحة المنتج، ثم سلة بزيادة الكمية وإنقاصها وحذف المنتج وحساب الإجمالي.', 'The product page, then a cart that increases and decreases quantity, removes items and calculates the total.'] },
    { t: ['شاشات الحساب', 'Account screens'], d: ['تصميم شاشتي الدخول والتسجيل، وشاشة البداية.', 'Designing the sign-in and sign-up screens, and a splash screen.'] },
  ],
  design: [
    { t: ['البرتقالي لون المتجر', 'Orange as the shop’s colour'], d: ['لون برتقالي واحد للأزرار والتصنيف المختار، على خلفية فاتحة تُبرز صور المنتجات.', 'A single orange for buttons and the selected category, on a light background that lets product photos stand out.'] },
    { t: ['التصنيف قبل البحث', 'Categories before search'], d: ['أزرار التصنيف في أعلى الرئيسية هي أسرع طريق إلى نوع المنتج.', 'The category chips at the top of home are the fastest way to a product type.'] },
    { t: ['السعر ظاهر دائمًا', 'Price always visible'], d: ['السعر بالريال على كل بطاقة وفي صفحة المنتج وفي إجمالي السلة.', 'The price in riyals is on every card, on the product page and in the cart total.'] },
    { t: ['إجمالي يتحدّث فورًا', 'A total that updates instantly'], d: ['أي تغيير في الكمية ينعكس على الإجمالي مباشرة.', 'Any change in quantity is reflected in the total straight away.'] },
  ],
  impl: [
    ['التطبيق مبني بـ Flutter وDart، ومنظّم حسب الميزات: الرئيسية، والمنتج، والسلة، وشاشات الحساب. تصفية التصنيفات تعمل على قائمة منتجات تجريبية داخل التطبيق.',
      'The app is built with Flutter and Dart and organised by feature: home, product, cart and account screens. Category filtering works on a list of sample products inside the app.'],
    ['شاشة السلة تعمل: زيادة الكمية وإنقاصها وحذف المنتج وحساب الإجمالي، وتبدأ بمنتجات تجريبية. أما زر الإضافة في بطاقة المنتج فيعرض رسالة تأكيد ولم يُربط بالسلة بعد.',
      'The cart screen works: increasing and decreasing quantity, removing items and calculating the total, starting with sample products. The add button on a product card shows a confirmation message and is not yet connected to the cart.'],
  ],
  stack: ['Flutter', 'Dart', ['واجهة عربية RTL', 'Arabic RTL interface']],
  features: [
    { f: ['شاشة البداية', 'Splash screen'], st: 'done' },
    { f: ['التصنيفات وتصفية المنتجات', 'Categories and product filtering'], st: 'done' },
    { f: ['صفحة تفاصيل المنتج', 'Product details page'], st: 'done' },
    { f: ['السلة: الكمية والحذف والإجمالي', 'Cart: quantity, remove and total'], note: ['تبدأ بمنتجات تجريبية', 'Starts with sample products'], st: 'done' },
    { f: ['الإضافة إلى السلة من بطاقة المنتج', 'Add to cart from a product card'], note: ['تعرض رسالة تأكيد؛ غير مربوطة بالسلة بعد', 'Shows a confirmation; not yet connected to the cart'], st: 'ui' },
    { f: ['الدخول والتسجيل', 'Sign-in and sign-up'], st: 'ui' },
    { f: ['البحث', 'Search'], note: ['حقل ظاهر دون منطق بحث', 'A visible field without search logic'], st: 'ui' },
    { f: ['المفضلة', 'Favorites'], note: ['أيقونة وتبويب فقط', 'An icon and a tab label only'], st: 'no' },
  ],
  limits: [
    ['البحث لا يعمل؛ الحقل ظاهر فقط.', 'Search does not work; the field is visual only.'],
    ['المفضلة غير منفّذة.', 'Favorites are not implemented.'],
    ['شاشتا الدخول والتسجيل تصميم فقط، دون حسابات حقيقية.', 'The sign-in and sign-up screens are designs only, with no real accounts.'],
    ['البيانات تجريبية داخل التطبيق، وزر الإضافة في البطاقة غير مربوط بالسلة بعد.', 'The data is sample data inside the app, and the card’s add button is not yet connected to the cart.'],
  ],
  outcome: [
    ['تطبيق متجر بُني من الصفر، بتصنيفات تعمل وسلة تحسب الإجمالي، والكود منشور على GitHub.',
      'A shop app built from scratch, with working categories and a cart that calculates the total; the code is published on GitHub.'],
  ],
  learning: [
    ['تعلّمت تنظيم مشروع Flutter حسب الميزات، وإدارة حالة بسيطة داخل الشاشة لتحديث السلة. وتعلّمت أن ربط الشاشات ببعضها — مثل البطاقة بالسلة — خطوة مستقلة تحتاج تخطيطًا من البداية.',
      'I learned to organise a Flutter project by feature, and to manage simple in-screen state to keep the cart up to date. I also learned that connecting screens to each other — like the card to the cart — is a separate step that needs planning from the start.'],
  ],

  gallery: {
    kind: 'shelf',
    band: 'charcoal',
    title: ['على الرف', 'On the shelf'],
    items: [
      { src: '01', w: 623, h: 1100, alt: ['الرئيسية: التصنيفات وشبكة المنتجات بالأسعار', 'Home: categories and the product grid with prices'], cap: ['الرئيسية والتصنيفات', 'Home and categories'], st: 'done' },
      { src: '02', w: 596, h: 1100, alt: ['صفحة منتج: سماعات لاسلكية', 'Product page: wireless headphones'], cap: ['تفاصيل المنتج', 'Product details'], st: 'done' },
    ],
    cards: [
      { st: 'ui', t: ['البحث', 'Search'], d: ['الحقل ظاهر في الرئيسية، لكن لا يوجد منطق بحث خلفه.', 'The field is on the home screen, but there is no search logic behind it.'] },
      { st: 'no', t: ['المفضلة', 'Favorites'], d: ['تظهر أيقونة وتبويب باسم المفضلة، والميزة غير منفّذة.', 'An icon and a Favorites tab appear, but the feature is not implemented.'] },
    ],
  },
};
