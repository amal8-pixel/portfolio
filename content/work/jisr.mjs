// Jisr | جسر — bilingual case-study content. Each text is [Arabic, English].
// Sources: the final deck (amal8-pixel.github.io/jisr) and the prototype (ialwejdan.github.io/JISR).
// Rules: team of two, shared across every stage; no split of responsibilities; no AI tools named;
// prototype only, simulated data; participation, no award claim.
export default {
  slug: 'jisr',
  accent: '#14B8A6',
  year: '2026',
  title: ['جسر', 'Jisr'],
  metaDesc: [
    'جسر: مفهوم ونموذج أولي تفاعلي بواجهتين — للمسعف ولقسم الطوارئ — قُدّم في هاكاثون نمكن للذكاء الاصطناعي 2026. مشروع ثنائي، ببيانات تجريبية.',
    'Jisr: a concept and a two-sided interactive prototype — for paramedics and the emergency department — presented at Namkan AI Hackathon 2026. A two-person project, built with sample data.',
  ],
  lede: [
    'بين لحظة الاستجابة ولحظة الوصول: فكرة لنقل معلومات المريض من سيارة الإسعاف إلى الطوارئ أولًا بأول، ونموذج أولي تفاعلي يوضّحها.',
    'Between the moment of response and the moment of arrival: an idea for passing patient information from the ambulance to the emergency department as it is confirmed, and an interactive prototype that shows it.',
  ],
  authorship: ['مشروع ثنائي — مع وجدان المفلحي', 'Two-person project — with Wijdan Al-Muflihi'],
  context: ['هاكاثون نمكن للذكاء الاصطناعي 2026 · مشاركة', 'Namkan AI Hackathon 2026 · participation'],
  platform: ['نموذج أولي على الويب: واجهة جوال للمسعف ولوحة لقسم الطوارئ', 'Web prototype: a mobile view for paramedics and a dashboard for the ER'],
  links: [
    { href: 'https://ialwejdan.github.io/JISR/', label: ['النموذج التفاعلي', 'Interactive prototype'] },
    { href: 'https://amal8-pixel.github.io/jisr/', label: ['العرض النهائي', 'Final presentation'] },
  ],
  cover: {
    kind: 'pair',
    items: [
      { src: 'desk-01', w: 1600, h: 1000, wide: true, alt: ['لوحة قسم الطوارئ في نموذج جسر: قائمة الحالات الواردة ببيانات تجريبية', 'Jisr ER dashboard: the incoming-cases list, with sample data'] },
      { src: 'phone-02', w: 509, h: 1100, alt: ['شاشة المسعف في نموذج جسر: التقييم السريري والعلامات الحيوية ببيانات تجريبية', 'Jisr paramedic screen: clinical assessment and vital signs, with sample data'] },
    ],
  },

  problem: [
    ['قد تصل المعلومة الطبية إلى قسم الطوارئ ناقصة قبل وصول المريض. تُنقل عادة مرة واحدة في مكالمة، بينما تتغيّر حالة المريض أثناء النقل، ويضيف ضغط العمل احتمال سقوط تفاصيل مهمة.',
      'Medical information can reach the emergency department incomplete before the patient arrives. It is usually passed on once, in a phone call, while the patient’s condition keeps changing during transport — and workload makes it easier for important details to drop.'],
    ['في المقابلات الاستكشافية قال مسعف بخبرة تتجاوز 18 سنة إن الاتصال الهاتفي وضغط العمل قد يُسقطان تفاصيل، وإن الحالة تتغيّر أثناء النقل. فريقان يحتاجان الصورة نفسها عن المريض: المسعف الذي يوثّق، وكادر الطوارئ الذي يستعد.',
      'In our exploratory interviews, a paramedic with more than 18 years of experience told us that phone handovers and workload can drop details, and that the condition changes on the way. Two teams need the same picture of the patient: the paramedic who documents it, and the ER staff who prepare for it.'],
  ],
  contextBody: [
    ['بنينا جسر ضمن مشاركتنا في هاكاثون نمكن للذكاء الاصطناعي 2026، كفريق من شخصين. كانت مشاركة في الهاكاثون؛ والمشروع مفهوم ونموذج أولي، وليس نظامًا مستخدمًا.',
      'We made Jisr as a two-person team for our participation in Namkan AI Hackathon 2026. It was a hackathon entry; the project is a concept and a prototype, not a system in use.'],
    ['استندت الفكرة إلى إفادات استكشافية من مسعفين وطالبة طب. هي عينة صغيرة لا تُعمم على القطاع، وقد ذكرنا ذلك صراحة في العرض.',
      'The idea drew on exploratory conversations with paramedics and a medical student. That is a small sample that cannot be generalised to the sector, and we said so plainly in the presentation.'],
  ],
  idea: [
    ['جسر ميزة تُضاف إلى الأنظمة الإسعافية القائمة ولا تستبدلها: يوثّق المسعف الحالة بالصوت، ويراجع ما التُقط ويؤكده، فتصل كل معلومة معتمدة إلى الطوارئ فور اعتمادها، دون انتظار اكتمال التقرير.',
      'Jisr is a feature that adds to existing ambulance systems rather than replacing them: the paramedic documents the case by voice, reviews and confirms what was captured, and each confirmed item reaches the ER as soon as it is approved — without waiting for the full report.'],
    ['بدل معلومة أولية مختصرة تُنقل مرة واحدة، تصبح الصورة محدّثة حتى لحظة تسليم المريض، ويستعد فريق الطوارئ بصورة أفضل قبل الوصول.',
      'Instead of a short first report passed on once, the picture stays up to date until the patient is handed over, and the ER team can prepare better before arrival.'],
  ],

  mine: [
    ['عملتُ مع وجدان على جسر معًا في جميع مراحله: البحث واستكشاف المشكلة، وتطوير الفكرة، وتصميم الحل، وبناء النموذج الأولي، وإعداد العرض وتقديمه.',
      'Wijdan and I worked on Jisr together through every stage: research and problem exploration, developing the idea, designing the solution, building the prototype, and preparing and delivering the presentation.'],
  ],
  team: [
    ['جسر عمل مشترك بالكامل. لم نقسّمه إلى مسؤوليات منفصلة؛ شارك كل منا في كل مرحلة، وما تراه هنا نتيجة عملنا نحن الاثنتين.',
      'Jisr is fully shared work. We did not divide it into separate responsibilities; each of us took part in every stage, and what you see here is the result of both of our work.'],
  ],
  process: [
    { t: ['البحث واستكشاف المشكلة', 'Research and problem exploration'], d: ['إفادات استكشافية من مسعفين وطالبة طب لفهم كيف تنتقل المعلومة اليوم وأين تضيع.', 'Exploratory conversations with paramedics and a medical student, to understand how information moves today and where it gets lost.'] },
    { t: ['تحديد المشكلة والمستفيدين', 'Framing the problem and the people involved'], d: ['المسعف يوثّق ويعتمد أثناء النقل، وكادر الطوارئ يتابع ويستعد ويؤكد الاستلام، والمستفيد النهائي هو المريض.', 'The paramedic documents and confirms during transport; ER staff follow, prepare and confirm the handover; the patient is the one who benefits.'] },
    { t: ['تطوير الفكرة', 'Developing the idea'], d: ['من «تقرير يُنقل مرة» إلى «معلومات معتمدة تصل أولًا بأول»، وكميزة تتكامل مع الأنظمة الحالية لا بديل عنها.', 'From “a report passed on once” to “confirmed information that arrives as it happens” — as a feature that works with current systems, not a replacement.'] },
    { t: ['تصميم الحل', 'Designing the solution'], d: ['تدفّق الحالة من بدايتها حتى التسليم، والمساعد الصوتي ومراحله، وشاشات الطرفين.', 'The flow of a case from start to handover, the voice assistant and its states, and the screens on both sides.'] },
    { t: ['النموذج الأولي', 'Prototype'], d: ['نموذج تفاعلي بواجهتين مترابطتين: خمس شاشات للمسعف وأربع لقسم الطوارئ، ببيانات تجريبية.', 'An interactive prototype with two linked interfaces: five screens for the paramedic and four for the ER, using sample data.'] },
    { t: ['الهوية والعرض', 'Identity and presentation'], d: ['شعار وألوان وخطوط، وتطبيقات للهوية، ثم العرض النهائي في الهاكاثون.', 'A logo, colours and type, identity applications, and then the final presentation at the hackathon.'] },
  ],
  design: [
    { t: ['لا يُرسل شيء قبل التأكيد', 'Nothing is sent before confirmation'], d: ['المساعد الصوتي يلتقط كلام المسعف ويقرؤه عليه، ولا يرسل شيئًا قبل كلمة «تأكيد». القرار يبقى عند المسعف.', 'The voice assistant captures what the paramedic says and reads it back, and sends nothing until they say “confirm”. The decision stays with the paramedic.'] },
    { t: ['الاقتراح يعتمده الإنسان', 'Suggestions are approved by a person'], d: ['التصنيف الإسعافي يظهر كاقتراح «بانتظار تأكيدك»، ويعتمده المسعف أو يصحّحه.', 'The triage level appears as a suggestion “awaiting your confirmation”, which the paramedic approves or corrects.'] },
    { t: ['البدء فورًا، حتى دون هوية', 'Start immediately, even without an ID'], d: ['تبدأ الحالة برقم ثابت ولو كان المريض مجهول الهوية، حتى لا ينتظر التوثيق أي بيانات.', 'A case starts with a fixed number even if the patient is unidentified, so documentation never waits for data.'] },
    { t: ['إضافة لا استبدال', 'Add, don’t replace'], d: ['الأنظمة الحالية تربط الإسعاف بالمستشفيات؛ جسر يضيف فوقها طبقة توثيق صوتي وتحديثات معتمدة.', 'Current systems already connect ambulances and hospitals; Jisr adds a layer of voice documentation and confirmed updates on top.'] },
    { t: ['هوية هادئة وواضحة', 'A calm, clear identity'], d: ['خلفيات فاتحة وكحلي عميق وزوايا مستديرة، وألوان أساسية: ‎#0B192C و‎#1E293B و‎#0D9488 و‎#0EA5E9، مع خط ثمانية للعربية وIBM Plex Sans للإنجليزية.', 'Light backgrounds, deep navy and rounded corners, with a core palette of #0B192C, #1E293B, #0D9488 and #0EA5E9, set in Thmanyah for Arabic and IBM Plex Sans for English.'] },
  ],
  impl: [
    ['النموذج الأولي تطبيق ويب بواجهتين: واجهة جوال للمسعف (الحالات النشطة، تفاصيل الحالة، سجل الحالات، التقرير النهائي) ولوحة لقسم الطوارئ (الحالات الواردة، تفاصيل الحالة، الحالات المستلمة، التقرير النهائي).',
      'The prototype is a web app with two interfaces: a mobile view for the paramedic (active cases, case details, case log, final report) and a dashboard for the ER (incoming cases, case details, received cases, final report).'],
    ['كل البيانات فيه تجريبية. الصوت والسجلات والمزامنة محاكاة: تتزامن الواجهتان داخل المتصفح نفسه فقط لأغراض العرض، وتُقرأ النصوص بصوت المتصفح المدمج.',
      'All of its data is sample data. Voice, records and sync are simulated: the two views stay in sync only inside the same browser, for demonstration, and text is read aloud with the browser’s built-in speech.'],
  ],
  stack: ['React', ['واجهة جوال للمسعف', 'Paramedic mobile view'], ['لوحة الطوارئ', 'ER dashboard'], ['بيانات تجريبية', 'Sample data']],
  features: [
    { f: ['بدء حالة فورًا برقم ثابت', 'Start a case immediately with a fixed number'], st: 'proto' },
    { f: ['المساعد الصوتي: يستمع، يقرأ، ينتظر التأكيد', 'Voice assistant: listens, reads back, waits for confirmation'], note: ['تسلسل المراحل معروض؛ التقاط الكلام نفسه محاكاة', 'The states are shown; the speech capture itself is simulated'], st: 'sim' },
    { f: ['التقييم السريري وفق ABC والعلامات الحيوية', 'Clinical assessment (ABC) and vital signs'], st: 'proto' },
    { f: ['تصنيف مقترح يعتمده المسعف', 'Suggested triage, approved by the paramedic'], note: ['الاقتراح في النموذج مبني على بيانات تجريبية', 'In the prototype the suggestion comes from sample data'], st: 'sim' },
    { f: ['التاريخ الطبي برقم الهوية أو الباركود', 'Medical history by ID number or barcode'], note: ['سجلات تجريبية، دون ربط بأي نظام', 'Sample records, not connected to any system'], st: 'sim' },
    { f: ['تحديثات تصل إلى لوحة الطوارئ', 'Updates arriving on the ER dashboard'], note: ['داخل المتصفح نفسه فقط', 'Inside the same browser only'], st: 'sim' },
    { f: ['تسليم واستلام بتأكيد الطرفين، وتقرير نهائي', 'Handover confirmed by both sides, and a final report'], st: 'proto' },
    { f: ['التكامل مع الأنظمة الصحية القائمة', 'Integration with existing health systems'], st: 'proposed' },
    { f: ['التعرّف الفعلي على الكلام', 'Real speech recognition'], st: 'no' },
  ],
  limits: [
    ['نموذج أولي للعرض، وليس نظامًا للإنتاج.', 'A demonstration prototype, not a production system.'],
    ['لا يوجد ربط بسجلات طبية حقيقية؛ كل البيانات تجريبية.', 'No connection to real medical records; all data is sample data.'],
    ['لا توجد مزامنة حقيقية عبر الشبكة؛ الواجهتان تتزامنان داخل المتصفح نفسه فقط.', 'No real network sync; the two views only sync inside the same browser.'],
    ['لا يوجد تعرّف على الكلام؛ التفاعل الصوتي محاكاة، ودقة التعرّف على الصوت لم تُختبر.', 'No speech recognition; the voice interaction is simulated, and recognition accuracy has not been tested.'],
    ['لم يُنشر ولم يُختبر في بيئة طبية حقيقية. التكامل الفعلي يتطلب موافقات وحماية للبيانات.', 'Not deployed or tested in a real medical setting. Real integration would require approvals and data protection.'],
  ],
  outcome: [
    ['قدّمنا جسر في هاكاثون نمكن للذكاء الاصطناعي 2026: مفهوم موثّق، ونموذج تفاعلي يمكن تجربته عبر الرابط، وعرض نهائي. حدّدنا في العرض كيف يُقاس نجاحه: بتجارب استخدام مع المسعفين وكوادر الطوارئ.',
      'We presented Jisr at Namkan AI Hackathon 2026: a documented concept, an interactive prototype anyone can try from the link, and a final presentation. In it we set out how success would be measured: through usability sessions with paramedics and ER staff.'],
  ],
  learning: [
    ['تعلّمت في جسر أن أبدأ بتحليل المشكلة وفهم احتياجات المستخدمين قبل التفكير في الحل، وأن أحدّد نطاقًا واضحًا لما سنبنيه، ثم أبني نموذجًا أوليًا يوضّح الفكرة — بالتعاون مع زميلتي وجدان في كل مرحلة.',
      'In Jisr I learned to start by analysing the problem and understanding users’ needs before thinking about the solution, to define a clear scope for what we would build, and then to build a prototype that shows the idea — in collaboration with my teammate Wijdan at every stage.'],
  ],

  gallery: {
    kind: 'jisr',
    band: 'navy',
    title: ['واجهتان، صورة واحدة عن المريض', 'Two interfaces, one picture of the patient'],
    note: ['نموذج أولي · بيانات تجريبية', 'Prototype · sample data'],
    phones: [
      { src: 'phone-01', w: 509, h: 1100, alt: ['شاشة الحالات النشطة لدى المسعف', 'The paramedic’s active-cases screen'], cap: ['المسعف · الحالات النشطة', 'Paramedic · active cases'] },
      { src: 'phone-02', w: 509, h: 1100, alt: ['شاشة تفاصيل الحالة: التقييم والعلامات الحيوية', 'Case details: assessment and vital signs'], cap: ['تفاصيل الحالة', 'Case details'] },
      { src: 'phone-03', w: 509, h: 1100, alt: ['المساعد الصوتي في حالة الاستماع', 'The voice assistant while listening'], cap: ['المساعد الصوتي (محاكاة)', 'Voice assistant (simulated)'] },
    ],
    desk: [
      { src: 'desk-01', w: 1600, h: 1000, wide: true, alt: ['لوحة الطوارئ: الحالات الواردة', 'ER dashboard: incoming cases'], cap: ['الطوارئ · الحالات الواردة', 'ER · incoming cases'] },
      { src: 'desk-02', w: 1600, h: 1000, wide: true, alt: ['لوحة الطوارئ: تفاصيل حالة واردة', 'ER dashboard: details of an incoming case'], cap: ['الطوارئ · تفاصيل الحالة', 'ER · case details'] },
    ],
  },
};
