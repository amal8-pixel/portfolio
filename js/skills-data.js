/**
 * Skills map — single source of truth.
 * Every skill sits at the level its evidence supports. A skill moves up a level only when a
 * real artifact is added to `evidence` below. Internal hrefs are relative to the site root.
 *
 * Levels: experience (professional, HR/admin internships) · built (demonstrated in a project)
 *         community (volunteer & leadership) · exploring (currently learning / area of exploration)
 */
const GH = 'https://github.com/amal8-pixel/';

export const LEVELS = [
  { id: 'experience', label: { ar: 'خبرة مهنية', en: 'Professional experience' }, color: 'var(--lvl-experience)' },
  { id: 'built', label: { ar: 'مُثبت بمشروع', en: 'Built' }, color: 'var(--lvl-built)' },
  { id: 'community', label: { ar: 'مجتمع', en: 'Community' }, color: 'var(--lvl-community)' },
  { id: 'exploring', label: { ar: 'أستكشف', en: 'Exploring' }, color: 'var(--lvl-exploring)' },
];

export const DOMAINS = [
  { id: 'soft', label: { ar: 'تطوير البرمجيات', en: 'Software development' } },
  { id: 'ai', label: { ar: 'الذكاء الاصطناعي', en: 'AI' } },
  { id: 'it', label: { ar: 'تقنية المعلومات وإدارة خدماتها', en: 'IT & IT service management' } },
  { id: 'prod', label: { ar: 'المنتجات الرقمية والأتمتة', en: 'Digital products & automation' } },
  { id: 'pm', label: { ar: 'إدارة المشاريع', en: 'Project management' } },
  { id: 'comm', label: { ar: 'المجتمع والقيادة', en: 'Community & leadership' } },
  { id: 'admin', label: { ar: 'الإدارة والموارد البشرية', en: 'Administration & HR' } },
];

export const EVIDENCE_GROUPS = [
  { id: 'project', label: { ar: 'المشاريع المختارة', en: 'Selected projects' } },
  { id: 'archive', label: { ar: 'الأرشيف والتمارين', en: 'Archive & exercises' } },
  { id: 'experience', label: { ar: 'الخبرة المهنية', en: 'Professional experience' } },
  { id: 'community', label: { ar: 'المجتمع والقيادة', en: 'Community & leadership' } },
  { id: 'pm', label: { ar: 'تجربة إدارة المشاريع', en: 'Project management experience' } },
  { id: 'course', label: { ar: 'الدورات', en: 'Courses' } },
];

export const EVIDENCE = {
  jisr: { group: 'project', team: true, href: 'work/jisr/', label: { ar: 'جسر', en: 'Jisr' } },
  rifqa: { group: 'project', href: 'work/rifqa/', label: { ar: 'رِفقة', en: 'Rifqa' } },
  healthy: { group: 'project', href: 'work/healthy-home/', label: { ar: 'Healthy Home', en: 'Healthy Home' } },
  hashplus: { group: 'project', href: 'work/hash-plus/', label: { ar: 'هاش بلس', en: 'Hash Plus' } },
  wall: { group: 'project', href: 'work/national-day-wall/', label: { ar: 'جدار اليوم الوطني', en: 'National Day Wall' } },
  map: { group: 'project', team: true, href: 'work/national-day-map/', label: { ar: 'خريطة اليوم الوطني', en: 'National Day Map' } },

  cvassist: { group: 'archive', href: GH + 'cv-assistant', external: true, label: { ar: 'مساعد السيرة الذاتية (أداة قائمة على القواعد)', en: 'CV assistant (rule-based tool)' } },
  salonn: { group: 'archive', href: GH + 'salonn', external: true, label: { ar: 'نموذج أولي لحجز صالون', en: 'Salon booking prototype' } },
  rtlskill: { group: 'archive', href: GH + 'Skilss/blob/master/skills/rtl-arabic-ui/SKILL.md', external: true, label: { ar: 'تعليمات واجهات RTL لأداة برمجة بالذكاء الاصطناعي', en: 'RTL UI instructions for an AI coding tool' } },
  bank: { group: 'archive', href: GH + 'bank-management-system', external: true, label: { ar: 'تمرين Python: البرمجة كائنية التوجه', en: 'Python exercise: object-oriented programming' } },
  userprofile: { group: 'archive', href: GH + 'user-profile-manager', external: true, label: { ar: 'تمرين Python: سطر الأوامر والملفات', en: 'Python exercise: CLI & file handling' } },

  eduadmin: { group: 'experience', href: 'about/#experience', label: { ar: 'تدريب: إدارة التعليم (2023)', en: 'Internship: Education Administration (2023)' } },
  dmc: { group: 'experience', href: 'about/#experience', label: { ar: 'تدريب: Distinctive Marks Center (2024)', en: 'Internship: Distinctive Marks Center (2024)' } },

  ambassador: { group: 'community', href: 'about/#community', label: { ar: 'سفيرة هاش بلس', en: 'Hash Plus Ambassador' } },
  hashclub: { group: 'community', href: 'about/#community', label: { ar: 'عضوية نادي هاش', en: 'Hash Club membership' } },
  committee: { group: 'community', href: 'about/#community', label: { ar: 'قائدة لجنة التسويق والإعلام', en: 'Marketing & Media Committee Leader' } },
  arena: { group: 'community', href: 'about/#hash-arena', label: { ar: 'هاش أرينا', en: 'Hash Arena' } },
  labor: { group: 'community', href: 'about/#labor-market', label: { ar: 'مبادرة محاكاة سوق العمل', en: 'Labor Market Simulation Initiative' } },

  miqdam: { group: 'pm', href: 'about/#pm', label: { ar: 'مِقدام — مشروع مقرر (قيد التنفيذ)', en: 'Miqdam — course project (in progress)' } },

  cpython: { group: 'course', href: 'about/#education', label: { ar: 'Python Basics — Coursera', en: 'Python Basics — Coursera' } },
  cai: { group: 'course', href: 'about/#education', label: { ar: 'AI & Data Analysis for Future Workforce — التدريب التقني', en: 'AI & Data Analysis for Future Workforce — TVTC' } },
};

const N = {
  aiConcept: { ar: 'على مستوى الفكرة والنموذج الأولي فقط؛ وظائف الذكاء الاصطناعي المقترحة في جسر لم تُنفَّذ.', en: 'At concept and prototype level only; Jisr’s proposed AI functions were not implemented.' },
  aiTools: { ar: 'نماذج صغيرة بُنيت بمساعدة أدوات ذكاء اصطناعي، وملف تعليمات لأداة برمجة.', en: 'Small prototypes built with the help of AI tools, plus an instruction file for an AI coding tool.' },
  rest: { ar: 'استهلاك واجهات خارجية لمواقيت الصلاة والطقس.', en: 'Consuming external APIs for prayer times and weather.' },
  python: { ar: 'دورة وتمارين وأداة صغيرة — ما زلت أتعلّمها.', en: 'A course, exercises and a small tool — still learning.' },
  research: { ar: 'محادثات استكشافية بعينة صغيرة لا تُعمَّم.', en: 'Exploratory conversations with a small sample that can’t be generalized.' },
  pmDocs: { ar: 'وثائق مشروع مقرر قيد التنفيذ؛ التطبيق نفسه لم يُطوَّر.', en: 'Documents for an in-progress course project; the app itself has not been developed.' },
  organizing: { ar: 'هاش أرينا من خلال دوري في لجنة التسويق والإعلام، ومحاكاة سوق العمل بصفتي مشرفة المبادرة.', en: 'Hash Arena through my Marketing & Media Committee role; the Labor Market Simulation as Initiative Supervisor.' },
  team: { ar: 'يشمل عملًا ضمن فريق من شخصين.', en: 'Includes work in a two-person team.' },
};

export const SKILLS = [
  // Software development
  { id: 'flutter', domain: 'soft', level: 'built', label: { ar: 'Flutter و Dart', en: 'Flutter & Dart' }, evidence: ['healthy', 'hashplus', 'rifqa'] },
  { id: 'rtl', domain: 'soft', level: 'built', label: { ar: 'واجهات عربية RTL', en: 'Arabic RTL interfaces' }, evidence: ['healthy', 'hashplus', 'rifqa', 'rtlskill'] },
  { id: 'firestore', domain: 'soft', level: 'built', label: { ar: 'Firebase Firestore', en: 'Firebase Firestore' }, evidence: ['rifqa'] },
  { id: 'rest', domain: 'soft', level: 'built', label: { ar: 'REST APIs', en: 'REST APIs' }, evidence: ['rifqa'], note: N.rest },
  { id: 'cubit', domain: 'soft', level: 'built', label: { ar: 'إدارة الحالة (Cubit)', en: 'State management (Cubit)' }, evidence: ['rifqa'] },
  { id: 'git', domain: 'soft', level: 'built', label: { ar: 'Git و GitHub', en: 'Git & GitHub' }, evidence: ['rifqa', 'healthy', 'hashplus', 'cvassist'] },
  { id: 'streamlit', domain: 'soft', level: 'built', label: { ar: 'Streamlit', en: 'Streamlit' }, evidence: ['cvassist'] },
  { id: 'python', domain: 'soft', level: 'exploring', label: { ar: 'Python', en: 'Python' }, evidence: ['cpython', 'bank', 'userprofile', 'cvassist'], note: N.python },
  { id: 'sql', domain: 'soft', level: 'exploring', label: { ar: 'SQL', en: 'SQL' }, evidence: [] },
  { id: 'backend', domain: 'soft', level: 'exploring', label: { ar: 'تطوير الـ Backend', en: 'Backend development' }, evidence: [] },
  // AI
  { id: 'aiconcept', domain: 'ai', level: 'built', label: { ar: 'مفاهيم تطبيقات الذكاء الاصطناعي', en: 'AI application concepts' }, evidence: ['jisr'], note: N.aiConcept },
  { id: 'aitools', domain: 'ai', level: 'built', label: { ar: 'البناء بأدوات الذكاء الاصطناعي', en: 'Building with AI tools' }, evidence: ['salonn', 'rtlskill'], note: N.aiTools },
  { id: 'llm', domain: 'ai', level: 'exploring', label: { ar: 'النماذج اللغوية الكبيرة', en: 'Large language models' }, evidence: ['cai'] },
  { id: 'aiint', domain: 'ai', level: 'exploring', label: { ar: 'دمج النماذج في المنتجات', en: 'Integrating models into products' }, evidence: [] },
  // IT & ITSM
  { id: 'itil', domain: 'it', level: 'exploring', label: { ar: 'مفاهيم ITIL ومكتب الخدمة', en: 'ITIL concepts & service desk' }, evidence: [] },
  { id: 'incident', domain: 'it', level: 'exploring', label: { ar: 'إدارة الحوادث والمشكلات', en: 'Incident & problem management' }, evidence: [] },
  { id: 'rca', domain: 'it', level: 'exploring', label: { ar: 'تحليل السبب الجذري', en: 'Root-cause analysis' }, evidence: [] },
  { id: 'itsys', domain: 'it', level: 'exploring', label: { ar: 'أساسيات أنظمة تقنية المعلومات', en: 'IT systems fundamentals' }, evidence: [] },
  // Products & automation
  { id: 'research', domain: 'prod', level: 'built', label: { ar: 'بحث المشكلة وصياغتها', en: 'Problem research & framing' }, evidence: ['jisr'], note: N.research },
  { id: 'prototype', domain: 'prod', level: 'built', label: { ar: 'النماذج الأولية التفاعلية', en: 'Interactive prototyping' }, evidence: ['jisr'], note: N.team },
  { id: 'iweb', domain: 'prod', level: 'built', label: { ar: 'تجارب ويب تفاعلية', en: 'Interactive web experiences' }, evidence: ['wall', 'map'] },
  { id: 'automation', domain: 'prod', level: 'exploring', label: { ar: 'الأتمتة', en: 'Automation' }, evidence: [] },
  // Project management
  { id: 'charter', domain: 'pm', level: 'built', label: { ar: 'ميثاق المشروع وهيكل تقسيم العمل', en: 'Project charter & WBS' }, evidence: ['miqdam'], note: N.pmDocs },
  { id: 'scope', domain: 'pm', level: 'built', label: { ar: 'توثيق النطاق والتغيير والجودة', en: 'Scope, change & quality documentation' }, evidence: ['miqdam'], note: N.pmDocs },
  { id: 'schedrisk', domain: 'pm', level: 'exploring', label: { ar: 'إدارة الجدول الزمني والمخاطر', en: 'Schedule & risk management' }, evidence: [] },
  { id: 'teamsup', domain: 'pm', level: 'community', label: { ar: 'الإشراف على الفرق ومتابعتها', en: 'Supervising & following up teams' }, evidence: ['labor'] },
  // Community & leadership
  { id: 'events', domain: 'comm', level: 'community', label: { ar: 'تنظيم المسابقات والفعاليات', en: 'Organizing competitions & events' }, evidence: ['arena', 'labor'], note: N.organizing },
  { id: 'media', domain: 'comm', level: 'community', label: { ar: 'قيادة التسويق والإعلام', en: 'Marketing & media leadership' }, evidence: ['committee'] },
  { id: 'represent', domain: 'comm', level: 'community', label: { ar: 'التمثيل والمشاركة المجتمعية', en: 'Community representation' }, evidence: ['ambassador', 'hashclub'] },
  // Administration & HR
  { id: 'records', domain: 'admin', level: 'experience', label: { ar: 'السجلات والتقارير الإدارية', en: 'Administrative records & reports' }, evidence: ['eduadmin'] },
  { id: 'recruit', domain: 'admin', level: 'experience', label: { ar: 'تنسيق التوظيف وفرز المرشحين', en: 'Recruitment coordination & screening' }, evidence: ['eduadmin', 'dmc'] },
  { id: 'training', domain: 'admin', level: 'experience', label: { ar: 'تنسيق التدريب والورش', en: 'Training & workshop coordination' }, evidence: ['dmc'] },
  { id: 'perf', domain: 'admin', level: 'experience', label: { ar: 'تقييم الأداء', en: 'Performance evaluation' }, evidence: ['dmc'] },
  { id: 'datarep', domain: 'admin', level: 'experience', label: { ar: 'تحليل البيانات للتقارير', en: 'Data analysis for reports' }, evidence: ['eduadmin'] },
];
