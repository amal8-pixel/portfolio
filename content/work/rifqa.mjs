// Rifqa | رِفقة — bilingual case-study content. Each text is [Arabic, English].
// Source: the rifqa_app repository (code and commit history). Individual project, built at an app
// development camp, from scratch through launch. Sign-in is interface only; the assistant is a placeholder.
export default {
  slug: 'rifqa',
  accent: '#6B93D6',
  year: '2026',
  title: ['رِفقة', 'Rifqa'],
  metaDesc: [
    'رِفقة: تطبيق Flutter يرافق رحلات العمرة — إدارة الرحلات والمعتمرين، والمهام، ونقطة التجمع، والطقس ومواقيت الصلاة. مشروع فردي بُني في معسكر لتطوير التطبيقات.',
    'Rifqa: a Flutter app for Umrah trips — trips and pilgrims, tasks, meeting point, weather and prayer times. An individual project built at an app development camp.',
  ],
  lede: [
    'تطبيق يرافق رحلة العمرة من التخطيط حتى نقطة التجمع: الرحلات والمعتمرون والمهام في مكان واحد، مع الطقس ومواقيت الصلاة في مكة.',
    'An app that accompanies an Umrah trip from planning to the meeting point: trips, pilgrims and tasks in one place, with the weather and prayer times in Makkah.',
  ],
  authorship: ['مشروع فردي — من الصفر حتى الإطلاق', 'Individual project — from scratch through launch'],
  context: ['معسكر لتطوير التطبيقات', 'App development camp'],
  platform: ['تطبيق جوال · Flutter', 'Mobile app · Flutter'],
  links: [
    { href: 'https://github.com/amal8-pixel/rifqa_app', label: ['الكود على GitHub', 'Code on GitHub'] },
  ],
  cover: {
    kind: 'journey',
    items: [
      { src: '01', w: 543, h: 1100, alt: ['شاشة الترحيب في رِفقة بصورة للحرم', 'Rifqa welcome screen with a photo of the Haram'] },
      { src: '02', w: 537, h: 1100, alt: ['شاشة تسجيل الدخول برقم الجوال (واجهة فقط)', 'Phone-number sign-in screen (interface only)'] },
      { src: '03', w: 530, h: 1100, alt: ['الصفحة الرئيسية: الرحلة الحالية والطقس وموعد الصلاة القادمة وأدوات الرحلة', 'Home: the current trip, weather, next prayer and trip tools'] },
    ],
  },

  problem: [
    ['تنظيم رحلة عمرة لمجموعة يعني متابعة أشياء كثيرة في وقت واحد: من في الرحلة، وما المطلوب قبلها وأثناءها، وأين نقطة التجمع، ومتى الصلاة القادمة، وكيف الطقس.',
      'Organising an Umrah trip for a group means keeping track of many things at once: who is on the trip, what needs doing before and during it, where the meeting point is, when the next prayer is, and what the weather is like.'],
    ['عندما تتوزع هذه المعلومات بين محادثات وملاحظات متفرقة، يصعب على المنظّم والمعتمر الوصول إليها في اللحظة المناسبة.',
      'When that information is spread across chats and scattered notes, it is hard for organisers and pilgrims to find it at the moment they need it.'],
  ],
  contextBody: [
    ['بنيتُ رِفقة بمفردي خلال معسكر لتطوير التطبيقات، من الصفر حتى الإطلاق. تقدّم العمل عبر مراحل يظهر أثرها في سجل الرفع على GitHub: الواجهات أولًا، ثم التحقق من النماذج، ثم قاعدة البيانات وإدارة الحالة، ثم الربط بالخدمات الخارجية.',
      'I built Rifqa on my own during an app development camp, from scratch through launch. The work moved through stages that show in the GitHub history: interfaces first, then form validation, then the database and state management, then the external services.'],
  ],
  idea: [
    ['تطبيق واحد للرحلة: صفحة رئيسية تعرض الرحلة الحالية والطقس وموعد الصلاة القادمة، ومنها إلى أدوات الرحلة — رحلاتي، والمعتمرون، ونقطة التجمع، ومهام الرحلة، والإشعارات.',
      'One app for the trip: a home screen showing the current trip, the weather and the next prayer, leading to the trip tools — my trips, pilgrims, meeting point, trip tasks and notifications.'],
    ['الفكرة أن تكون المعلومة الأهم ظاهرة أولًا، وأن تكون كل أداة على بُعد لمسة واحدة.',
      'The idea is that the most important information shows first, and every tool is one tap away.'],
  ],

  mine: [
    ['عملت على المشروع كاملًا بمفردي: تصميم الواجهات، وبناء الشاشات وتنقّلها، والتحقق من النماذج، وربط قاعدة البيانات، وإدارة الحالة، والربط بخدمتي مواقيت الصلاة والطقس.',
      'I did the whole project myself: designing the interfaces, building the screens and navigation, form validation, connecting the database, state management, and integrating the prayer-times and weather services.'],
  ],
  team: null,
  process: [
    { t: ['الواجهة الرئيسية', 'The home screen'], d: ['البداية بالصفحة الرئيسية وهيكل التطبيق.', 'Starting with the home screen and the app’s structure.'] },
    { t: ['الشاشات والتنقّل', 'Screens and navigation'], d: ['إضافة شاشات الرحلات والمعتمرين ونقطة التجمع والمهام والإشعارات وربطها ببعض.', 'Adding the trips, pilgrims, meeting-point, tasks and notifications screens and linking them together.'] },
    { t: ['التحقق من النماذج', 'Form validation'], d: ['التحقق من مدخلات إضافة الرحلة والمعتمرين قبل الحفظ.', 'Validating the add-trip and pilgrim inputs before saving.'] },
    { t: ['قاعدة البيانات وإدارة الحالة', 'Database and state management'], d: ['حفظ الرحلات والمعتمرين في Firestore، وإدارة حالة أعضاء الرحلة باستخدام Cubit.', 'Saving trips and pilgrims to Firestore, and managing trip-member state with Cubit.'] },
    { t: ['الربط بالخدمات الخارجية', 'External services'], d: ['جلب مواقيت الصلاة في مكة من Aladhan API، والطقس من Open-Meteo API.', 'Fetching Makkah prayer times from the Aladhan API and the weather from the Open-Meteo API.'] },
    { t: ['الإطلاق', 'Launch'], d: ['تجميع النسخة النهائية ورفعها.', 'Putting together and publishing the final version.'] },
  ],
  milestones: {
    title: ['سجل الرفع على GitHub', 'GitHub history'],
    items: [
      { date: ['9 سبتمبر 2026', '9 September 2026'], t: ['الواجهة الرئيسية', 'Home screen interface'] },
      { date: ['11 سبتمبر 2026', '11 September 2026'], t: ['تحديث التنقّل والشاشات', 'Navigation and screens updated'] },
      { date: ['12 سبتمبر 2026', '12 September 2026'], t: ['التحقق من النماذج', 'Form validation'] },
      { date: ['16 سبتمبر 2026', '16 September 2026'], t: ['ربط Firestore، وCubit لأعضاء الرحلة', 'Firestore connected; Cubit for trip members'] },
      { date: ['18 سبتمبر 2026', '18 September 2026'], t: ['الربط بالخدمات الخارجية، والنسخة النهائية', 'External APIs connected; final version'] },
      { date: ['21 سبتمبر 2026', '21 September 2026'], t: ['تحديث النسخة النهائية', 'Final version updated'] },
    ],
    note: ['تواريخ الرفع تُظهر متى رُفع الكود، لا بالضرورة متى أُنجز كل جزء.', 'Commit dates show when code was uploaded, not necessarily when each part was done.'],
  },
  design: [
    { t: ['المعلومة الأهم أولًا', 'The most important information first'], d: ['الصفحة الرئيسية تعرض الرحلة الحالية، والطقس، والعدّ التنازلي للصلاة القادمة قبل أي شيء آخر.', 'The home screen shows the current trip, the weather and a countdown to the next prayer before anything else.'] },
    { t: ['هوية ليلية هادئة', 'A calm night-time look'], d: ['ألوان كحلية داكنة مع صور للحرم، لتجربة هادئة تناسب سياق الرحلة.', 'Dark navy colours with photos of the Haram, for a calm experience that suits the trip.'] },
    { t: ['واجهة عربية من اليمين إلى اليسار', 'An Arabic, right-to-left interface'], d: ['كل الشاشات مبنية لاتجاه العربية.', 'Every screen is built for Arabic, right to left.'] },
    { t: ['أدوات الرحلة في بطاقات', 'Trip tools as cards'], d: ['رحلاتي والمعتمرون ونقطة التجمع في بطاقات واضحة يسهل الوصول إليها.', 'My trips, pilgrims and meeting point as clear cards that are easy to reach.'] },
    { t: ['فصل الحالة عن الواجهة', 'Keeping state apart from the interface'], d: ['استخدام Cubit لإدارة حالة أعضاء الرحلة بدل خلطها بكود الشاشات.', 'Using Cubit to manage trip-member state instead of mixing it into screen code.'] },
  ],
  impl: [
    ['التطبيق مبني بـ Flutter وDart، بنحو أربع عشرة شاشة: الترحيب، وتسجيل الدخول، والتحقق من الرمز، والرئيسية، ورحلاتي، وإضافة رحلة، وتفاصيل الرحلة، ومهام الرحلة، والمعتمرون، ونقطة التجمع، والإشعارات، والمساعد.',
      'The app is built with Flutter and Dart, with about fourteen screens: welcome, sign-in, code verification, home, my trips, add trip, trip details, trip tasks, pilgrims, meeting point, notifications and assistant.'],
    ['تُحفظ الرحلات والمعتمرون في Cloud Firestore وتُقرأ منه. تُدار حالة أعضاء الرحلة بـ Cubit (flutter_bloc). تأتي مواقيت الصلاة في مكة من Aladhan API، والطقس الحالي من Open-Meteo API.',
      'Trips and pilgrims are saved to and read from Cloud Firestore. Trip-member state is managed with Cubit (flutter_bloc). Makkah prayer times come from the Aladhan API, and the current weather from the Open-Meteo API.'],
  ],
  stack: ['Flutter', 'Dart', 'Cloud Firestore', 'Cubit · flutter_bloc', 'Aladhan API', 'Open-Meteo API'],
  features: [
    { f: ['الرحلات: عرض وإضافة مع التحقق من المدخلات', 'Trips: list and add, with input validation'], note: ['محفوظة في Firestore', 'Stored in Firestore'], st: 'done' },
    { f: ['إدارة المعتمرين', 'Pilgrim management'], note: ['محفوظة في Firestore', 'Stored in Firestore'], st: 'done' },
    { f: ['مهام الرحلة: قبل الرحلة وأثناءها', 'Trip tasks: before and during the trip'], note: ['داخل التطبيق، دون حفظ في قاعدة البيانات', 'In the app, not saved to the database'], st: 'done' },
    { f: ['مواقيت الصلاة في مكة', 'Prayer times in Makkah'], note: ['Aladhan API', 'Aladhan API'], st: 'done' },
    { f: ['الطقس الحالي في مكة', 'Current weather in Makkah'], note: ['Open-Meteo API', 'Open-Meteo API'], st: 'done' },
    { f: ['نقطة التجمع', 'Meeting point'], note: ['شاشة معلومات؛ زر فتح الموقع يعرض رسالة فقط', 'An information screen; the open-location button only shows a message'], st: 'ui' },
    { f: ['الإشعارات', 'Notifications'], note: ['قائمة بمحتوى تجريبي', 'A list with sample content'], st: 'ui' },
    { f: ['تسجيل الدخول والتحقق من الرمز', 'Sign-in and code verification'], st: 'ui' },
    { f: ['المساعد داخل التطبيق', 'In-app assistant'], note: ['واجهة مبدئية بردّ ثابت واحد', 'A placeholder with one fixed reply'], st: 'ui' },
  ],
  limits: [
    ['تسجيل الدخول والتحقق من الرمز واجهات فقط، دون مصادقة حقيقية.', 'Sign-in and code verification are interfaces only, with no real authentication.'],
    ['المساعد داخل التطبيق واجهة مبدئية بردّ ثابت، ولا يستخدم أي ذكاء اصطناعي.', 'The in-app assistant is a placeholder with a fixed reply and uses no AI.'],
    ['مواقيت الصلاة والطقس لمدينة مكة فقط.', 'Prayer times and weather are for Makkah only.'],
    ['الإشعارات ونقطة التجمع بمحتوى ثابت، ومهام الرحلة لا تُحفظ في قاعدة البيانات.', 'Notifications and the meeting point use fixed content, and trip tasks are not saved to the database.'],
  ],
  outcome: [
    ['تطبيق Flutter مكتمل الهيكل، أُطلق في المعسكر، ويحفظ بياناته في قاعدة بيانات سحابية ويجلب بيانات حيّة من خدمتين خارجيتين. الكود منشور على GitHub.',
      'A fully structured Flutter app, launched at the camp, that saves its data to a cloud database and pulls live data from two external services. The code is published on GitHub.'],
  ],
  learning: [
    ['في رِفقة ربطت التطبيق بقاعدة بيانات سحابية وبخدمات خارجية، وفصلت الحالة عن الواجهة بـ Cubit. وتعلّمت أن أبني على مراحل واضحة، وأن أكون صريحة في التمييز بين الميزة المنفّذة والواجهة المبدئية.',
      'In Rifqa I connected an app to a cloud database and to external services, and separated state from the interface with Cubit. I also learned to build in clear stages, and to be explicit about the difference between a working feature and a placeholder screen.'],
  ],

  gallery: {
    kind: 'journey',
    band: 'navy',
    title: ['من الترحيب إلى الرحلة', 'From welcome to the trip'],
    items: [
      { src: '01', w: 543, h: 1100, alt: ['شاشة الترحيب: أهلًا بك في رِفقة', 'Welcome screen: welcome to Rifqa'], cap: ['الترحيب', 'Welcome'] },
      { src: '02', w: 537, h: 1100, alt: ['شاشة تسجيل الدخول برقم الجوال', 'Sign-in with a phone number'], cap: ['تسجيل الدخول (واجهة فقط)', 'Sign-in (interface only)'] },
      { src: '03', w: 530, h: 1100, alt: ['الصفحة الرئيسية بالطقس وموعد الصلاة القادمة وأدوات الرحلة', 'Home with weather, next prayer and trip tools'], cap: ['الرئيسية', 'Home'] },
    ],
  },
};
