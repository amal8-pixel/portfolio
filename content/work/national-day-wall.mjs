// National Day Wall | جدار اليوم الوطني — bilingual case-study content. Each text is [Arabic, English].
// Source: the live site and its screenshots only. Individual project. Technology is NOT described.
// Privacy: only Amal's own message card is shown close up.
export default {
  slug: 'national-day-wall',
  accent: '#8E99F3',
  year: '2026',
  title: ['جدار اليوم الوطني', 'National Day Wall'],
  metaDesc: [
    'جدار اليوم الوطني: جدار مشاركة رقمي لأعضاء نادي هاش، يكتب فيه كل عضو رسالته للوطن ويرى رسائل الآخرين. مشروع فردي.',
    'National Day Wall: a digital participation wall for Hash Club members, where each member writes a message for the nation and sees everyone else’s. An individual project.',
  ],
  lede: [
    'جدار رقمي يكتب فيه أعضاء نادي هاش رسائلهم في اليوم الوطني، ويقرؤون رسائل بعضهم، ويتفاعلون معها.',
    'A digital wall where Hash Club members write their National Day messages, read each other’s, and react to them.',
  ],
  authorship: ['مشروع فردي', 'Individual project'],
  context: ['اليوم الوطني · نادي هاش', 'Saudi National Day · Hash Club'],
  platform: ['تجربة ويب', 'Web experience'],
  links: [
    { href: 'https://saudi-voice-hub.base44.app/', label: ['الجدار المنشور', 'Live wall'] },
  ],
  cover: {
    kind: 'notes',
    items: [
      { src: '03', w: 590, h: 470, alt: ['بطاقة رسالة من الجدار باسم أمل الزهراني، مع عدد الإعجابات وزر المشاركة', 'A message card from the wall signed Amal Alzahrani, with its like count and share button'] },
    ],
  },

  problem: [
    ['في مناسبة مثل اليوم الوطني يريد أعضاء المجتمع أن يشاركوا مشاعرهم، لكن الرسائل تتفرّق عادة بين المحادثات والحسابات الشخصية، ولا تجتمع في مكان واحد يراه الجميع.',
      'On an occasion like Saudi National Day, community members want to share how they feel, but messages usually scatter across chats and personal accounts instead of coming together in one place everyone can see.'],
  ],
  contextBody: [
    ['بنيتُ الجدار بمفردي لنادي هاش بمناسبة اليوم الوطني، تحت عنوان «أصوات أعضاء نادي هاش للوطن»، وطوّرته بمساعدة الذكاء الاصطناعي. الجدار منشور على رابط عام.',
      'I built the wall on my own for Hash Club for Saudi National Day, under the title “Hash Club members’ voices for the nation”, and developed it with AI assistance. The wall is published at a public link.'],
    ['تعرض هذه الصفحة ما يظهر في الجدار المنشور، ولا تحدد الأدوات أو التقنيات المستخدمة في بنائه.',
      'This page describes what is visible on the published wall, and does not specify the tools or technology used to build it.'],
  ],
  idea: [
    ['جدار مشاركة بسيط: يكتب العضو اسمه ورسالة قصيرة، فتظهر رسالته بطاقةً بين رسائل الآخرين، ويمكن لأي زائر أن يعجب بها أو يشاركها.',
      'A simple participation wall: a member writes their name and a short message, which appears as a card among everyone else’s, and any visitor can like it or share it.'],
  ],

  mine: [
    ['عملت على الجدار كاملًا بمفردي، من الفكرة حتى النشر، مستعينةً بالذكاء الاصطناعي في تطويره.',
      'I did the wall entirely on my own, from the idea to publishing it, using AI assistance in its development.'],
  ],
  team: null,
  processIntro: [
    ['هذه هي المراحل التي يتكوّن منها العمل كما يظهر في الجدار المنشور:',
      'These are the parts the work consists of, as they appear on the published wall:'],
  ],
  process: [
    { t: ['الفكرة', 'The idea'], d: ['جدار يجمع رسائل الأعضاء في اليوم الوطني في مكان واحد.', 'A wall that brings members’ National Day messages together in one place.'] },
    { t: ['تدفّق المشاركة', 'The participation flow'], d: ['نموذج قصير بالاسم والرسالة، ثم ظهور الرسالة على الجدار.', 'A short form with name and message, then the message appearing on the wall.'] },
    { t: ['البطاقات والتفاعل', 'Cards and reactions'], d: ['بطاقة لكل رسالة، مع الإعجاب والمشاركة.', 'A card for every message, with likes and sharing.'] },
    { t: ['النشر', 'Publishing'], d: ['نشر الجدار على رابط عام ليشارك فيه الأعضاء.', 'Publishing the wall at a public link for members to take part.'] },
  ],
  design: [
    { t: ['رسالة قصيرة', 'A short message'], d: ['الرسالة محدودة بـ 160 حرفًا، فتبقى البطاقات متقاربة الطول وسهلة القراءة.', 'Messages are limited to 160 characters, so cards stay a similar length and easy to read.'] },
    { t: ['البطاقة صوت العضو', 'The card is the member’s voice'], d: ['كل رسالة في بطاقة مستقلة تحمل اسم صاحبها.', 'Each message sits on its own card with its author’s name.'] },
    { t: ['تفاعل خفيف', 'Light interaction'], d: ['عدّاد إعجاب وزر مشاركة في كل بطاقة، دون تعقيد.', 'A like counter and a share button on each card, nothing more complicated.'] },
    { t: ['هوية فاتحة وهادئة', 'A light, calm look'], d: ['خلفية فاتحة بلون بنفسجي هادئ وشعار النادي، تترك المساحة للرسائل.', 'A light background with a soft violet and the club’s logo, leaving the space to the messages.'] },
  ],
  impl: [
    ['الجدار تجربة ويب منشورة. يظهر فيه نموذج للمشاركة بالاسم ورسالة حتى 160 حرفًا، وشبكة من بطاقات الرسائل، ولكل بطاقة عدّاد إعجاب وزر مشاركة.',
      'The wall is a published web experience. It shows a participation form with a name and a message of up to 160 characters, a grid of message cards, and a like counter and share button on each card.'],
    ['طُوّر الجدار بمساعدة الذكاء الاصطناعي. الأدوات والتقنيات المستخدمة وطريقة حفظ الرسائل غير محددة في هذه الصفحة.',
      'The wall was developed with AI assistance. The tools, technology and how messages are stored are not specified on this page.'],
  ],
  stack: [['بمساعدة الذكاء الاصطناعي', 'AI-assisted'], ['الأدوات غير محددة', 'Tools not specified']],
  features: [
    { f: ['نموذج مشاركة: الاسم ورسالة حتى 160 حرفًا', 'Participation form: name and a message of up to 160 characters'], st: 'seen' },
    { f: ['شبكة بطاقات الرسائل', 'Grid of message cards'], st: 'seen' },
    { f: ['عدّاد الإعجاب', 'Like counter'], st: 'seen' },
    { f: ['زر المشاركة', 'Share button'], st: 'seen' },
  ],
  limits: [
    ['تصف هذه الصفحة ما يظهر في الموقع المنشور فقط؛ لم تُعرض هنا تفاصيل الكود أو التقنيات.', 'This page describes only what is visible on the live site; no code or technology details are shown here.'],
    ['طريقة حفظ الرسائل ومراجعتها غير موثّقة هنا.', 'How messages are stored and moderated is not documented here.'],
    ['احترامًا لخصوصية الأعضاء، تُعرض بطاقتي فقط عن قرب.', 'Out of respect for members’ privacy, only my own card is shown close up.'],
  ],
  outcome: [
    ['جدار منشور على رابط عام، تظهر فيه رسائل من أعضاء نادي هاش، ومنها رسالتي.',
      'A wall published at a public link, showing messages from Hash Club members, mine among them.'],
  ],
  learning: [
    ['تعلّمت أن فكرة بسيطة ومحدّدة قد تكون أنسب لمناسبة مجتمعية من منتج كبير، وأن قيودًا صغيرة مثل طول الرسالة تشكّل التجربة كلها.',
      'I learned that a simple, focused idea can suit a community occasion better than a large product, and that small constraints like message length shape the whole experience.'],
  ],

  gallery: {
    kind: 'wall',
    band: 'navy',
    title: ['جدار من الأصوات', 'A wall of voices'],
    note: ['بطاقتي فقط معروضة عن قرب', 'Only my own card is shown close up'],
    items: [
      { src: '01', w: 1600, h: 1000, wide: true, alt: ['واجهة الجدار: العنوان وزر المشاركة', 'The wall’s interface: the title and the participation button'], cap: ['الجدار', 'The wall'] },
      { src: '02', w: 1600, h: 1000, wide: true, alt: ['نموذج المشاركة بالاسم والرسالة', 'The participation form with name and message'], cap: ['نموذج المشاركة', 'Participation form'] },
      { src: '03', w: 590, h: 470, alt: ['بطاقة رسالتي على الجدار مع الإعجابات وزر المشاركة', 'My message card on the wall with likes and the share button'], cap: ['بطاقة رسالة', 'A message card'] },
    ],
  },
};
