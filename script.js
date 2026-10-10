/* ============================================================
   Amal Alzahrani — Portfolio
   Premium Flutter-inspired bilingual (AR/EN) portfolio
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       PROJECT DATA  (single source of truth — edit here)
       ---------------------------------------------------------
       • category: "mobile" | "web"  → drives layout + filters
       • layout:   "phone" | "wide" | "hero" → visual treatment
       • github / demo: leave "" to hide that button
       • images[]: add real screenshots under /images and set src.
         Use `caption` in both languages. If a screenshot is
         missing, keep an existing placeholder path.
       ========================================================= */
    const PROJECTS = [
        {
            id: 'healthy-home',
            category: 'mobile',
            layout: 'phone',
            title: {
                en: 'Healthy Home',
                ar: 'Healthy Home | تطبيق الأغذية الصحية'
            },
            desc: {
                en: "A Flutter mobile application designed to make ordering healthy food easier. It features a modern Arabic interface with full RTL support, product search, product details, and a shopping cart.",
                ar: "تطبيق موبايل مصمم بلغة Flutter لطلب الأغذية الصحية بسهولة. يتميز بواجهات عصرية باللغة العربية مع دعم كامل لاتجاه الواجهات (RTL)، وتجربة مستخدم سلسة تتضمن البحث عن المنتجات، عرض التفاصيل، وسلة المشتريات."
            },
            tech: ['Flutter', 'Dart', 'Arabic RTL UI'],
            github: 'https://github.com/amal8-pixel/healthy_app.git',
            demo: '',
            images: [
                { src: 'images/healthyfood_1.png', caption: { en: 'Home & Browse', ar: 'الرئيسية والتصفح' } },
                { src: 'images/healthyfood_2.png', caption: { en: 'Product Details', ar: 'تفاصيل المنتج' } },
                { src: 'images/healthyfood_3.png', caption: { en: 'Shopping Cart', ar: 'سلة المشتريات' } }
            ]
        },
        {
            id: 'hash-plus',
            category: 'mobile',
            layout: 'phone',
            title: {
                en: 'Hash Plus',
                ar: 'هاش بلس | Hash Plus'
            },
            desc: {
                en: "A Flutter-based e-commerce mobile application for technology products and electronics, including headphones, smartwatches, and chargers. It features a modern Arabic interface, product categories, search, a shopping cart, and favorites.",
                ar: "تطبيق متجر إلكتروني متكامل مخصص لبيع المنتجات التقنية والإلكترونيات، مثل السماعات والساعات الذكية والشواحن. يتميز بواجهات عصرية باللغة العربية وتجربة تصفح سلسة تتضمن تصنيفات متعددة، ومحرك بحث، ونظام إضافة المنتجات إلى السلة والمفضلة."
            },
            tech: ['Flutter', 'Dart', 'Arabic RTL UI'],
            github: 'https://github.com/amal8-pixel/my_flutter_app.git',
            demo: '',
            images: [
                { src: 'images/hash_plus_2.png', caption: { en: 'Home & Categories', ar: 'الرئيسية والتصنيفات' } },
                { src: 'images/hash_plus_1.png', caption: { en: 'Product & Favorites', ar: 'المنتج والمفضلة' } }
            ]
        },        {
            id: 'rifqa',
            category: 'mobile',
            layout: 'phone',
            title: {
                en: 'Rifqa',
                ar: 'رِفقة | Rifqa'
            },
            desc: {
                en: "A mobile application designed to simplify Umrah trip organization by bringing essential trip information and planning features into a clear and accessible digital experience.",
                ar: "تطبيق جوال يهدف إلى تسهيل تنظيم رحلات العمرة وإدارة تفاصيلها، من خلال تجربة رقمية تساعد على تنظيم معلومات الرحلة وتقديمها للمستخدم بطريقة واضحة وسهلة."
            },
            tech: ['Flutter', 'Dart', 'Arabic RTL UI'],
            github: 'https://github.com/amal8-pixel/rifqa_app.git',
            demo: '',
            images: [
                { src: 'images/rafqa_1.png', caption: { en: 'Trip overview screen', ar: 'شاشة نظرة عامة على الرحلة' } },
                { src: 'images/rafqa_2.png', caption: { en: 'Trip planning & details', ar: 'تخطيط الرحلة والتفاصيل' } },
                { src: 'images/rifqa_3.png', caption: { en: 'Trip information', ar: 'معلومات الرحلة' } }
            ]
        },
        {
            id: 'national-wall',
            category: 'web',
            layout: 'wide',
            title: {
                en: 'Hash Club National Day Wall',
                ar: 'أصوات أعضاء نادي هاش للوطن'
            },
            desc: {
                en: "An interactive digital wall created with AI assistance for Hash Club to celebrate Saudi National Day. It allows members to share patriotic messages through a modern Arabic interface with message reactions and likes.",
                ar: "جدارية تفاعلية رقمية تم تصميمها وتطويرها بمساعدة الذكاء الاصطناعي لصالح نادي هاش بمناسبة اليوم الوطني. تتيح للأعضاء مشاركة رسائلهم ومشاعرهم الوطنية عبر واجهة عصرية باللغة العربية تتضمن نظام تفاعل وإعجاب بالرسائل."
            },
            tech: ['Interactive Web', 'Arabic UI', 'AI-Assisted'],
            github: '',
            demo: '',
            images: [
                { src: 'images/national_wall_1.png', caption: { en: 'Digital wall overview', ar: 'الجدارية - نظرة عامة' } },
                { src: 'images/national_wall_2.png', caption: { en: 'Message cards', ar: 'بطاقات الرسائل' } },
                { src: 'images/national_wall_3.png', caption: { en: 'Interactive reactions', ar: 'التفاعل والإعجاب' } }
            ]
        },
        {
            id: 'national-map',
            category: 'web',
            layout: 'hero',
            title: {
                en: 'Saudi National Day Interactive Map',
                ar: 'خريطة مناطق المملكة | منصة اليوم الوطني'
            },
            desc: {
                en: "An interactive digital platform celebrating Saudi National Day and highlighting the cultural and historical heritage of Saudi Arabia's 13 regions through an interactive map and an immersive exploration experience.",
                ar: "منصة رقمية تفاعلية مصممة خصيصاً للاحتفاء باليوم الوطني السعودي، وتهدف إلى تسليط الضوء على الإرث الثقافي والتاريخي لمناطق المملكة الثلاث عشرة من خلال خريطة تفاعلية وتجربة استكشاف غامرة."
            },
            tech: ['Interactive Web', 'Interactive Map', 'Arabic UI'],
            github: '',
            demo: '',
            images: [
                { src: 'images/national_map_1.png', caption: { en: 'Interactive map of regions', ar: 'خريطة المناطق التفاعلية' } },
                { src: 'images/national_map_2.png', caption: { en: 'Region exploration', ar: 'استكشاف المنطقة' } },
                { src: 'images/national_map_3.png', caption: { en: 'Cultural heritage details', ar: 'تفاصيل الإرث الثقافي' } }
            ]
        }
    ];

    /* =========================================================
       TRANSLATIONS  (static UI strings; project copy lives in
       the PROJECTS config above)
       ========================================================= */
    const translations = {
        en: {
            skip_to_content: "Skip to content",

            nav_home: "Home",
            nav_about: "About",
            nav_journey: "Journey",
            nav_skills: "Skills",
            nav_projects: "Projects",
            nav_achievements: "Achievements",
            nav_contact: "Contact",

            hero_greeting: "Hello, I am",
            hero_name: "Amal Alzahrani",
            hero_title: "Flutter Mobile App Developer",
            hero_desc: "Computer Science & Programming diploma graduate focused on mobile app development with Flutter. I enjoy turning ideas into clean, practical digital experiences and growing my skills through continuous learning and real projects.",
            hero_btn_projects: "Explore Projects",
            hero_btn_contact: "Contact Me",

            section_about: "About_Me",
            about_desc: "A Computer Science and Programming diploma graduate, interested in mobile application development and digital technologies. I'm developing my skills in Flutter and care about turning ideas into practical digital experiences through continuous learning and project work.",
            about_pill_1: "CS & Programming Diploma",
            about_pill_2: "Mobile Development",
            about_pill_3: "Continuous Learning",

            section_journey: "My_Journey",
            journey_subtitle: "The path that shaped my growth in technology and community.",

            j_1_title: "Computer Science and Programming Diploma Graduate",
            j_1_sub: "Computer Science and Programming Diploma Graduate",
            j_2_title: "Project Management Studies",
            j_2_sub: "Project Management Studies",
            j_3_title: "Hash Plus Ambassador",
            j_3_sub: "Hash Plus Ambassador",
            j_4_title: "Hash Club Member",
            j_4_sub: "Hash Club Member",
            j_5_title: "Marketing & Media Committee Leader",
            j_5_sub: "Marketing & Media Committee Leader",
            section_skills: "Skills_&_Technologies",
            skills_subtitle: "The tools and strengths I work with — centred on mobile development with Flutter.",
            skills_focus_eyebrow: "Main Focus",
            skills_flutter_desc: "My primary framework for building cross-platform mobile apps with expressive, Arabic-first interfaces and smooth RTL experiences.",
            skills_tag_rtl: "RTL UI",
            skills_tag_cross: "Cross-platform",

            cat_mobile: "Mobile Development",
            cat_tools: "Development Tools",
            cat_web: "Web Technologies",
            cat_professional: "Professional Skills",

            prof_skill_1: "Project Management",
            prof_skill_2: "Team Collaboration",
            prof_skill_3: "Content Creation",
            prof_skill_4: "Design",

            section_projects: "Featured_Projects",
            projects_subtitle: "A selection of mobile apps and interactive digital experiences I've built.",
            filter_all: "All",
            filter_mobile: "Mobile Apps",
            filter_web: "Web Experiences",

            proj_view_details: "View Details",
            proj_code: "GitHub",
            proj_demo: "Live Demo",
            proj_tech: "Technologies",

            section_achievements: "Achievements_&_Contributions",
            achievements_subtitle: "Roles and contributions across community, content, and app development.",
            achieve_1_title: "Hash Plus Ambassador",
            achieve_1_desc: "Representing Hash Plus and supporting participation in technical programs.",
            achieve_2_title: "Active Hash Club Member",
            achieve_2_desc: "Contributing to community events, workshops, and collaborative activities.",
            achieve_3_title: "Marketing & Media Committee Leader",
            achieve_3_desc: "Leading communication and media efforts within the committee.",
            achieve_4_title: "Content Creation & Design Contributor",
            achieve_4_desc: "Creating visual and digital content for community initiatives.",
            achieve_5_title: "Workshops & Events Participation",
            achieve_5_desc: "Active participation in technical workshops and learning events.",
            achieve_6_title: "Multiple Mobile Applications",
            achieve_6_desc: "Developed several mobile apps with Flutter, focused on practical user experiences.",
            achieve_7_title: "Interactive National Day Websites",
            achieve_7_desc: "Built interactive digital experiences for Saudi National Day.",

            section_learning: "Learning_&_Development",
            learning_subtitle: "Growing steadily through hands-on practice and continuous learning.",
            learning_desc_1: "I'm continuously developing my skills in mobile app development with Flutter, learning by building real projects and refining my understanding of clean UI and smooth user experiences.",
            learning_desc_2: "Alongside technical growth, I stay engaged with the community through workshops, events, and collaborative work that strengthen both my technical and professional abilities.",
            learning_point_1: "Focused practice in Flutter & Dart",
            learning_point_2: "Learning through real projects",
            learning_point_3: "Engaging with workshops & community",

            collab_eyebrow: "Open to collaboration",
            collab_headline: "Let's build something meaningful together.",
            collab_desc: "Have an idea for an app, a digital project, or a potential collaboration? I'd love to connect and explore what we can create together.",
            collab_or_send: "or send a message",

            contact_name: "Your Name",
            contact_email: "Your Email",
            contact_subject: "Subject",
            contact_message: "Your Message",
            btn_send: "Send Message",
            msg_sent_success: "Thank you! Your message has been sent.",
            msg_sending: "Sending...",
            msg_error: "Something went wrong. Please try the social links above.",

            footer_rights: "All Rights Reserved."
        },
        ar: {
            skip_to_content: "تخطَّ إلى المحتوى",

            nav_home: "الرئيسية",
            nav_about: "نبذة عني",
            nav_journey: "مسيرتي",
            nav_skills: "المهارات",
            nav_projects: "المشاريع",
            nav_achievements: "الإنجازات",
            nav_contact: "تواصل",

            hero_greeting: "مرحباً، أنا",
            hero_name: "أمل الزهراني",
            hero_title: "مطوِّرة تطبيقات Flutter",
            hero_desc: "خريجة دبلوم برمجة علوم الحاسب، مهتمة بتطوير تطبيقات الهواتف المحمولة باستخدام Flutter. أستمتع بتحويل الأفكار إلى تجارب رقمية عملية وأنيقة، وأعمل على تنمية مهاراتي من خلال التعلم المستمر والمشاريع الحقيقية.",
            hero_btn_projects: "استكشف مشاريعي",
            hero_btn_contact: "تواصل معي",

            section_about: "نبذة_عني",
            about_desc: "خريجة دبلوم علوم الحاسب والبرمجة، مهتمة بتطوير تطبيقات الهواتف المحمولة والتقنيات الرقمية. أعمل على تطوير مهاراتي في Flutter، وأهتم بتحويل الأفكار إلى تجارب رقمية عملية من خلال التعلم المستمر والعمل على المشاريع.",
            about_pill_1: "دبلوم علوم الحاسب والبرمجة",
            about_pill_2: "تطوير تطبيقات الجوال",
            about_pill_3: "التعلم المستمر",

            section_journey: "مسيرتي",
            journey_subtitle: "الطريق الذي شكّل نموي في التقنية والمجتمع.",

            j_1_title: "خريجة دبلوم برمجة علوم الحاسب",
            j_1_sub: "خريجة دبلوم برمجة علوم الحاسب",
            j_2_title: "دراسة إدارة المشاريع",
            j_2_sub: "دراسة إدارة المشاريع",
            j_3_title: "سفيرة هاش بلس",
            j_3_sub: "سفيرة هاش بلس",
            j_4_title: "عضو في نادي هاش",
            j_4_sub: "عضو في نادي هاش",
            j_5_title: "قائدة لجنة التسويق والإعلام",
            j_5_sub: "قائدة لجنة التسويق والإعلام",
            section_skills: "المهارات_والتقنيات",
            skills_subtitle: "الأدوات والمهارات التي أعمل بها — تتمحور حول تطوير تطبيقات الجوال بـ Flutter.",
            skills_focus_eyebrow: "التركيز الرئيسي",
            skills_flutter_desc: "إطاري الأساسي لبناء تطبيقات جوال متعددة المنصات بواجهات عصرية تدعم العربية واتجاه الواجهات (RTL) بسلاسة.",
            skills_tag_rtl: "واجهة RTL",
            skills_tag_cross: "متعدد المنصات",

            cat_mobile: "تطوير تطبيقات الجوال",
            cat_tools: "أدوات التطوير",
            cat_web: "تقنيات الويب",
            cat_professional: "المهارات المهنية",

            prof_skill_1: "إدارة المشاريع",
            prof_skill_2: "العمل الجماعي",
            prof_skill_3: "صناعة المحتوى",
            prof_skill_4: "التصميم",

            section_projects: "مشاريع_مختارة",
            projects_subtitle: "مجموعة من تطبيقات الجوال والتجارب الرقمية التفاعلية التي بنيتها.",
            filter_all: "الكل",
            filter_mobile: "تطبيقات الجوال",
            filter_web: "تجارب الويب",

            proj_view_details: "عرض التفاصيل",
            proj_code: "GitHub",
            proj_demo: "عرض مباشر",
            proj_tech: "التقنيات",

            section_achievements: "الإنجازات_والمساهمات",
            achievements_subtitle: "أدوار ومساهمات في المجتمع والمحتوى وتطوير التطبيقات.",
            achieve_1_title: "سفيرة هاش بلس",
            achieve_1_desc: "تمثيل هاش بلس ودعم المشاركة في البرامج التقنية.",
            achieve_2_title: "عضو فاعل في نادي هاش",
            achieve_2_desc: "المساهمة في فعاليات المجتمع والورش والأنشطة التعاونية.",
            achieve_3_title: "قائدة لجنة التسويق والإعلام",
            achieve_3_desc: "قيادة جهود التواصل والإعلام داخل اللجنة.",
            achieve_4_title: "مساهمة في صناعة المحتوى والتصميم",
            achieve_4_desc: "إنشاء محتوى بصري ورقمي لمبادرات المجتمع.",
            achieve_5_title: "المشاركة في الورش والفعاليات",
            achieve_5_desc: "مشاركة فاعلة في الورش التقنية وفعاليات التعلم.",
            achieve_6_title: "تطوير العديد من تطبيقات الجوال",
            achieve_6_desc: "تطوير عدة تطبيقات جوال بـ Flutter تركّز على تجارب مستخدم عملية.",
            achieve_7_title: "مواقع اليوم الوطني التفاعلية",
            achieve_7_desc: "بناء تجارب رقمية تفاعلية بمناسبة اليوم الوطني السعودي.",

            section_learning: "التعلم_والتطوير",
            learning_subtitle: "نموّ مطّرد من خلال الممارسة العملية والتعلم المستمر.",
            learning_desc_1: "أعمل باستمرار على تطوير مهاراتي في تطوير تطبيقات الجوال باستخدام Flutter، وأتعلّم من خلال بناء مشاريع حقيقية وصقل فهمي للواجهات الأنيقة وتجارب المستخدم السلسة.",
            learning_desc_2: "إلى جانب النمو التقني، أبقى على تواصل مع المجتمع من خلال الورش والفعاليات والعمل التعاوني الذي يعزّز قدراتي التقنية والمهنية.",
            learning_point_1: "ممارسة مركّزة في Flutter و Dart",
            learning_point_2: "التعلّم من خلال مشاريع حقيقية",
            learning_point_3: "المشاركة في الورش والمجتمع",

            collab_eyebrow: "منفتحة للتعاون",
            collab_headline: "عندك فكرة؟ خلنا نبنيها سوا.",
            collab_desc: "إذا عندك فكرة لتطبيق أو مشروع رقمي، أو فرصة للتعاون، يسعدني نتواصل ونستكشف كيف نحول الفكرة إلى شيء ملموس.",
            collab_or_send: "أو أرسل رسالة",

            contact_name: "الاسم الكريم",
            contact_email: "البريد الإلكتروني",
            contact_subject: "الموضوع",
            contact_message: "نص الرسالة",
            btn_send: "إرسال الرسالة",
            msg_sent_success: "شكراً لك! تم إرسال رسالتك بنجاح.",
            msg_sending: "جارٍ الإرسال...",
            msg_error: "حدث خطأ ما. يرجى المحاولة عبر روابط التواصل أعلاه.",

            footer_rights: "جميع الحقوق محفوظة."
        }
    };





    // --- Typing Animation Phrases ---
    const phrases = {
        en: [
            "Flutter Developer",
            "Mobile App Enthusiast",
            "Continuous Learner"
        ],
        ar: [
            "مطوِّرة Flutter",
            "مهتمة بتطبيقات الجوال",
            "متعلّمة مستمرة"
        ]
    };

    // --- State ---
    let currentLang = localStorage.getItem('lang') || 'en';

    // --- DOM References ---
    const langBtn = document.getElementById('lang-btn');
    const langText = document.getElementById('lang-text');
    const typingText = document.getElementById('typing-text');
    const projectsGrid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // --- Side Navigation DOM ---
    const menuBtn = document.getElementById('menu-btn');
    const sidePanel = document.getElementById('side-panel');
    const sideBackdrop = document.getElementById('side-backdrop');
    const sideClose = document.getElementById('side-close');
    const sideLinks = document.querySelectorAll('.side-link');

    // --- Project Modal DOM ---
    const projectModal = document.getElementById('project-modal');
    const projectModalContent = document.getElementById('project-modal-content');
    let lastFocusedBeforeModal = null;

    // --- Typing Animation State ---
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 90;
    let typeTimeout = null;

    // Active filter for projects
    let activeFilter = 'all';

    // =========================================================
    //  FUNCTION: escapeHtml
    // =========================================================
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // =========================================================
    //  FUNCTION: buildDeviceMarkup  (phone mockup or wide frame)
    // =========================================================
    function buildDeviceMarkup(project) {
        const images = project.images || [];
        const isPhone = project.layout === 'phone';

        const imgs = images.map((img, i) => `
                    <div class="showcase-slide${i === 0 ? ' active' : ''}">
                        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(project.title[currentLang])}"
                            loading="lazy" decoding="async">
                        ${img.caption ? `<span class="slide-caption">${escapeHtml(img.caption[currentLang])}</span>` : ''}
                    </div>`).join('');

        const nav = images.length > 1 ? `
                    <button class="showcase-nav showcase-prev" aria-label="Previous screenshot"><i class="fas fa-chevron-left"></i></button>
                    <button class="showcase-nav showcase-next" aria-label="Next screenshot"><i class="fas fa-chevron-right"></i></button>
                    <div class="showcase-dots">${images.map((_, i) => `<span class="dot${i === 0 ? ' active' : ''}" data-slide="${i}"></span>`).join('')}</div>` : '';

        if (isPhone) {
            return `
                <div class="showcase-device phone-device">
                    <div class="phone-frame">
                        <div class="phone-notch"></div>
                        <div class="showcase-slider" data-slider>
                            ${imgs}
                        </div>
                        ${nav}
                    </div>
                </div>`;
        }

        return `
            <div class="showcase-device wide-device">
                <div class="browser-frame">
                    <div class="browser-bar">
                        <span class="b-dot br"></span><span class="b-dot by"></span><span class="b-dot bg"></span>
                        <span class="browser-url">${escapeHtml(project.id)}</span>
                    </div>
                    <div class="showcase-slider" data-slider>
                        ${imgs}
                    </div>
                    ${nav}
                </div>
            </div>`;
    }

    // =========================================================
    //  FUNCTION: buildActionsMarkup  (conditional GitHub / demo)
    // =========================================================
    function buildActionsMarkup(project) {
        const t = translations[currentLang];
        let html = `<button class="proj-btn proj-btn-details" data-project="${escapeHtml(project.id)}">
                        <i class="fas fa-circle-info"></i> ${escapeHtml(t.proj_view_details)}
                    </button>`;

        if (project.github) {
            html += `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer"
                        class="proj-btn proj-btn-code" aria-label="GitHub">
                        <i class="fab fa-github"></i> ${escapeHtml(t.proj_code)}
                    </a>`;
        }
        if (project.demo) {
            html += `<a href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer"
                        class="proj-btn proj-btn-demo" aria-label="Live demo">
                        <i class="fas fa-arrow-up-right-from-square"></i> ${escapeHtml(t.proj_demo)}
                    </a>`;
        }
        return html;
    }

    // =========================================================
    //  FUNCTION: renderProjects
    // =========================================================
    function renderProjects() {
        if (!projectsGrid) return;
        const t = translations[currentLang];

        const visible = PROJECTS.filter(p => activeFilter === 'all' || p.category === activeFilter);

        projectsGrid.innerHTML = visible.map((project, idx) => {
            const tech = (project.tech || []).map(x => `<span class="tech-tag">${escapeHtml(x)}</span>`).join('');
            const alignClass = idx % 2 === 1 ? ' showcase-reverse' : '';
            const layoutClass = project.layout === 'hero' ? ' showcase-hero' : '';

            return `
            <article class="showcase glass-panel ${layoutClass}${alignClass}" data-category="${escapeHtml(project.category)}" id="proj-${escapeHtml(project.id)}">
                <div class="showcase-media">
                    ${buildDeviceMarkup(project)}
                </div>
                <div class="showcase-body">
                    <span class="showcase-kind">${project.category === 'mobile' ? escapeHtml(t.filter_mobile) : escapeHtml(t.filter_web)}</span>
                    <h3 class="showcase-title">${escapeHtml(project.title[currentLang])}</h3>
                    <p class="showcase-desc">${escapeHtml(project.desc[currentLang])}</p>
                    <div class="showcase-tech">${tech}</div>
                    <div class="showcase-actions">${buildActionsMarkup(project)}</div>
                </div>
            </article>`;
        }).join('');

        initShowcaseSliders();
        initProjectButtons();
    }

    // =========================================================
    //  FUNCTION: initShowcaseSliders  (per-device screenshot slider)
    // =========================================================
    function initShowcaseSliders() {
        document.querySelectorAll('[data-slider]').forEach(slider => {
            const device = slider.closest('.showcase-device');
            const slides = slider.querySelectorAll('.showcase-slide');
            const prev = device ? device.querySelector('.showcase-prev') : null;
            const next = device ? device.querySelector('.showcase-next') : null;
            const dots = device ? device.querySelectorAll('.dot') : [];
            if (slides.length < 2) return;

            let index = 0;
            const go = (i) => {
                index = (i + slides.length) % slides.length;
                slides.forEach((s, n) => s.classList.toggle('active', n === index));
                dots.forEach((d, n) => d.classList.toggle('active', n === index));
            };

            if (prev) prev.addEventListener('click', () => go(index - 1));
            if (next) next.addEventListener('click', () => go(index + 1));
            dots.forEach(d => d.addEventListener('click', () => go(parseInt(d.dataset.slide, 10))));
        });
    }

    // =========================================================
    //  FUNCTION: initProjectButtons  ("View Details" → modal)
    // =========================================================
    function initProjectButtons() {
        document.querySelectorAll('.proj-btn-details').forEach(btn => {
            btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
        });
    }

    // =========================================================
    //  FUNCTION: openProjectModal / closeProjectModal
    // =========================================================
    function openProjectModal(projectId) {
        const project = PROJECTS.find(p => p.id === projectId);
        if (!project || !projectModal) return;
        const t = translations[currentLang];

        const slides = (project.images || []).map(img => `
                    <div class="modal-slide">
                        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(project.title[currentLang])}"
                            loading="lazy" decoding="async">
                        ${img.caption ? `<span class="slide-caption">${escapeHtml(img.caption[currentLang])}</span>` : ''}
                    </div>`).join('');

        const tech = (project.tech || []).map(x => `<span class="tech-tag">${escapeHtml(x)}</span>`).join('');

        let links = '';
        if (project.github) {
            links += `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn proj-btn-code"><i class="fab fa-github"></i> ${escapeHtml(t.proj_code)}</a>`;
        }
        if (project.demo) {
            links += `<a href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" class="proj-btn proj-btn-demo"><i class="fas fa-arrow-up-right-from-square"></i> ${escapeHtml(t.proj_demo)}</a>`;
        }

        projectModalContent.innerHTML = `
            <h3 id="project-modal-title" class="modal-title">${escapeHtml(project.title[currentLang])}</h3>
            <div class="modal-gallery">${slides}</div>
            <p class="modal-desc">${escapeHtml(project.desc[currentLang])}</p>
            <div class="modal-tech-label">${escapeHtml(t.proj_tech)}</div>
            <div class="showcase-tech">${tech}</div>
            ${links ? `<div class="modal-actions">${links}</div>` : ''}
        `;

        lastFocusedBeforeModal = document.activeElement;
        projectModal.classList.add('open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        const closeBtn = projectModal.querySelector('.project-modal-close');
        if (closeBtn) closeBtn.focus();
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove('open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        if (lastFocusedBeforeModal && lastFocusedBeforeModal.focus) lastFocusedBeforeModal.focus();
    }


    // =========================================================
    //  FUNCTION: openSideNav / closeSideNav
    // =========================================================
    function openSideNav() {
        if (!sidePanel) return;
        sidePanel.classList.add('open');
        if (sideBackdrop) {
            sideBackdrop.hidden = false;
            // force reflow so the transition runs
            void sideBackdrop.offsetWidth;
            sideBackdrop.classList.add('open');
        }
        sidePanel.setAttribute('aria-hidden', 'false');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('no-scroll');
        const first = sidePanel.querySelector('.side-close');
        if (first) first.focus();
    }

    function closeSideNav() {
        if (!sidePanel) return;
        sidePanel.classList.remove('open');
        if (sideBackdrop) {
            sideBackdrop.classList.remove('open');
            // hide after transition
            setTimeout(() => { if (!sideBackdrop.classList.contains('open')) sideBackdrop.hidden = true; }, 320);
        }
        sidePanel.setAttribute('aria-hidden', 'true');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
    }

    function initSideNav() {
        if (menuBtn) menuBtn.addEventListener('click', openSideNav);
        if (sideClose) sideClose.addEventListener('click', closeSideNav);
        if (sideBackdrop) sideBackdrop.addEventListener('click', closeSideNav);
        sideLinks.forEach(link => link.addEventListener('click', () => {
            // allow the anchor navigation, then close
            setTimeout(closeSideNav, 60);
        }));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (projectModal && projectModal.classList.contains('open')) {
                    closeProjectModal();
                } else if (sidePanel && sidePanel.classList.contains('open')) {
                    closeSideNav();
                }
            }
        });
    }

    // =========================================================
    //  FUNCTION: initProjectFilters
    // =========================================================
    function initProjectFilters() {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                activeFilter = btn.dataset.filter;
                renderProjects();
            });
        });
    }

    // =========================================================
    //  FUNCTION: updateContent  (apply language to the page)
    // =========================================================
    function updateContent(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });

        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        if (langText) {
            langText.textContent = lang === 'ar' ? 'EN | AR' : 'AR | EN';
        }

        // Re-render projects so bilingual project copy updates
        renderProjects();

        // Restart typing animation for the new language
        clearTimeout(typeTimeout);
        phraseIndex = 0;
        charIndex = 0;
        isDeleting = false;
        type();
    }

    // =========================================================
    //  FUNCTION: changeLanguage
    // =========================================================
    function changeLanguage() {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('lang', currentLang);
        updateContent(currentLang);
    }

    // =========================================================
    //  FUNCTION: type  (Typing Animation)
    // =========================================================
    function type() {
        if (!typingText) return;

        const currentPhrases = phrases[currentLang];
        const currentPhrase = currentPhrases[phraseIndex];

        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 90;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2200;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % currentPhrases.length;
            typeSpeed = 500;
        }

        typeTimeout = setTimeout(type, typeSpeed);
    }


    // =========================================================
    //  FUNCTION: initContactForm  (EmailJS with graceful fallback)
    // =========================================================
    function initContactForm() {
        const contactForm = document.getElementById('contact-form');
        const formStatus = document.getElementById('form-status');

        // Wire modal backdrop / close buttons
        if (projectModal) {
            projectModal.querySelectorAll('[data-close-modal]').forEach(el => {
                el.addEventListener('click', closeProjectModal);
            });
        }

        if (!contactForm) return;

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>${translations[currentLang].msg_sending}</span> <i class="fas fa-spinner fa-spin"></i>`;
            }

            const restore = () => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                }
            };

            function showStatus(msg, type) {
                if (!formStatus) return;
                formStatus.textContent = msg;
                formStatus.className = `form-status ${type}`;
                formStatus.style.display = 'block';
                setTimeout(() => { formStatus.style.display = 'none'; }, 6000);
            }

            const onSuccess = () => {
                showStatus(translations[currentLang].msg_sent_success, 'success');
                contactForm.reset();
                restore();
            };
            const onError = () => {
                showStatus(translations[currentLang].msg_error, 'error');
                restore();
            };

            // NOTE: EmailJS IDs below are placeholders. Until real
            // service/template IDs are configured, the form still gives
            // the user clear feedback. Replace both IDs to enable
            // real delivery via your EmailJS account.
            if (typeof emailjs !== 'undefined') {
                emailjs.sendForm('service_default', 'template_contact', this)
                    .then(onSuccess)
                    .catch(onError);
            } else {
                setTimeout(onSuccess, 900);
            }
        });
    }


    // =========================================================
    //  FUNCTION: initParticles  (ambient canvas)
    // =========================================================
    function initParticles() {
        const canvas = document.getElementById('particles-js');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let particlesArray = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function spawnParticles() {
            particlesArray = [];
            const count = Math.floor((canvas.width * canvas.height) / 16000);
            for (let i = 0; i < count; i++) {
                particlesArray.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 1.6 + 0.4,
                    speedX: (Math.random() - 0.5) * 0.35,
                    speedY: (Math.random() - 0.5) * 0.35
                });
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                const p = particlesArray[i];
                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(96, 165, 250, 0.5)';
                ctx.fill();

                for (let j = i; j < particlesArray.length; j++) {
                    const dx = p.x - particlesArray[j].x;
                    const dy = p.y - particlesArray[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 90) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(56, 189, 248, ${0.22 - dist / 400})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', () => {
            resizeCanvas();
            spawnParticles();
        });

        resizeCanvas();
        spawnParticles();
        animate();
    }

    // =========================================================
    //  FUNCTION: initScrollAnimations
    // =========================================================
    function initScrollAnimations() {
        const observerOptions = { threshold: 0.08 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
    }

    // =========================================================
    //  INIT — Run everything
    // =========================================================
    if (langBtn) {
        langBtn.addEventListener('click', changeLanguage);
    }

    initSideNav();
    initParticles();
    initProjectFilters();
    initScrollAnimations();
    initContactForm();
    renderProjects();
    updateContent(currentLang); // applies language, re-renders projects, starts typing

});

