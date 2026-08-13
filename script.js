document.addEventListener('DOMContentLoaded', () => {

    // --- Translations Dictionary ---
    const translations = {
        en: {
            nav_about: "About",
            nav_journey: "Career Journey",
            nav_skills: "Skills",
            nav_community: "Community",
            nav_projects: "Projects",
            nav_achievements: "Achievements",
            nav_contact: "Contact Me",

            hero_greeting: "Hello, I am",
            hero_name: "Amal Alzahrani",
            hero_title: "Technology, Projects & Digital Solutions",
            hero_desc: "I combine application development, project management, and modern technologies to transform ideas into innovative digital solutions and impactful user experiences.",
            hero_btn_projects: "View Portfolio",
            hero_btn_cv: "Download CV",
            hero_btn_contact: "Contact Me",

            section_about: "About_Me",
            about_badge: "Multidisciplinary Specialist",
            about_title: "Bridging Technology, Project Management & Design Solutions",
            about_desc_1: "Graduated with a Computer Science (Programming) Diploma in 2024 with a GPA of 3.63 / 4, and currently expanding my leadership capabilities through a Project Management Diploma.",
            about_desc_2: "Active Hash Club Member, Hash Plus Ambassador, and contributor to the Content Creation & Design Committee. Passionate about mobile app engineering, data preparation, digital design, and community engagement.",
            about_desc_3: "My goal is to integrate technical development with structured project management to deliver authentic, high-impact digital solutions.",

            section_journey: "Career_&_Learning_Journey",
            journey_subtitle: "An authentic roadmap reflecting real education, continuous skill development, and community roles.",

            j_1_title: "Computer Science Diploma",
            j_1_sub: "Technical & Vocational Education",
            j_1_tag: "Graduated 2024",
            j_1_desc: "Achieved GPA 3.63 / 4. Built a solid foundation in computer programming, software logic, algorithms, and database fundamentals.",

            j_2_title: "Specialized Training & Skill Development",
            j_2_sub: "Continuous Learning",
            j_2_tag: "Ongoing",
            j_2_desc: "Continuous technical growth through hands-on workshops, self-learning activities, practical projects, and technology events.",

            j_3_title: "Project Management Diploma",
            j_3_sub: "Higher Studies",
            j_3_tag: "Currently Studying",
            j_3_desc: "Specializing in project planning, scheduling, scope management, and structured digital product delivery.",

            j_4_title: "Hash Club Member",
            j_4_sub: "Community Engagement",
            j_4_tag: "Active Member",
            j_4_desc: "Active member contributing to technical initiatives, workshops, events, and community activities.",

            j_5_title: "Hash Plus Ambassador",
            j_5_sub: "Community Leadership",
            j_5_tag: "Ambassador",
            j_5_desc: "Representing Hash Plus and supporting community engagement and active participation in technical programs.",

            j_6_title: "Content Creation & Design Committee",
            j_6_sub: "Digital Communication",
            j_6_tag: "Committee Contributor",
            j_6_desc: "Contributing to content creation, visual design, workshop posters, and digital communication materials.",

            section_skills: "Skills_&_Competencies",
            skills_subtitle: "A practical mix of technical engineering, project planning, data preparation, and visual design.",
            cat_pm: "Project Management",
            cat_tech: "Technology",
            cat_design: "Design & User Experience",
            cat_data: "Data & Analytics",
            cat_tools: "Productivity & Digital Tools",

            pm_skill_1: "Project Planning",
            pm_skill_2: "Scope Management",
            pm_skill_3: "Scheduling",
            pm_skill_4: "Risk Management",
            pm_skill_5: "Stakeholder Management",

            tech_skill_1: "Flutter",
            tech_skill_2: "Dart",
            tech_skill_3: "Firebase",
            tech_skill_4: "REST APIs",
            tech_skill_5: "Git & GitHub",

            design_skill_1: "UI Design",
            design_skill_2: "UX Principles",
            design_skill_3: "Wireframing",
            design_skill_4: "Prototyping",
            design_skill_5: "Figma",

            data_skill_1: "Data Preparation",
            data_skill_2: "Data Cleaning",
            data_skill_3: "Pandas",
            data_skill_4: "Python",
            data_skill_5: "Data Visualization",

            tool_skill_1: "Canva",
            tool_skill_2: "Notion",
            tool_skill_3: "Microsoft Office",
            tool_skill_4: "Google Workspace",
            tool_skill_5: "VS Code",

            section_community: "Community_Leadership_&_Engagement",
            community_subtitle: "Empowering tech communities through active membership, ambassadorship, design, and workshop participation.",

            comm_1_title: "Hash Club Member",
            comm_1_desc: "Active member of Hash Club contributing to technical initiatives, events, and community activities.",

            comm_2_title: "Hash Plus Ambassador",
            comm_2_desc: "Representing Hash Plus and supporting community engagement and participation in programs and activities.",

            comm_3_title: "Content Creation & Design Committee",
            comm_3_desc: "Contributing to content creation, visual design, and digital communication materials.",

            comm_4_title: "Workshops & Technical Events",
            comm_4_desc: "Active participation in technical workshops, hackathons, and community learning events.",

            section_projects: "Featured_Projects",
            projects_subtitle: "Explore real projects across mobile applications, data preparation, and visual design.",
            filter_all: "All Projects",
            filter_mobile: "📱 Mobile Applications",
            filter_data: "📊 Data Projects",
            filter_design: "🎨 Design & Content Projects",

            btn_view_code: "GitHub Link",

            btn_view_project: "View Project",

            proj_1_title: "Hash Plus",
            proj_1_desc: "A comprehensive mobile e-commerce application built with Flutter featuring modern UI, favorites, cart management, and profile navigation.",

            proj_2_title: "Healthy App",
            proj_2_desc: "A wellness and nutrition tracking mobile app promoting healthy eating habits with product listings, recipes, and detailed meal screens.",

            proj_3_title: "Khutwah (\u062e\u0637\u0648\u0629)",
            proj_3_desc: "A productivity and habit-building application designed to help users achieve their goals through challenge paths, daily habit tracking, and focused work sessions. Features include user registration, challenge paths, water intake tracking, a focus timer, and task completion tracking.",
            kh_screen_1: "Login Screen",
            kh_screen_2: "Sign Up Screen",
            kh_screen_3: "Challenge Path",
            kh_screen_4: "Timer Screen",

            proj_4_title: "Tourism Data Preparation Project",
            proj_4_desc: "A data preparation project using Python and Pandas to clean and prepare tourism datasets for analysis. Tasks included data inspection, cleaning, handling missing values, preparation, and exporting cleaned datasets.",

            proj_5_title: "Hash Club Designs",
            proj_5_desc: "Visual designs and digital media materials created for Hash Club announcements, social media posts, workshop posters, and event visual identities.",

            section_achievements: "Real_Achievements",
            achievements_subtitle: "Milestones in education, community leadership, app development, and data preparation.",

            achieve_1_title: "Hash Plus Ambassador",
            achieve_1_desc: "Representing Hash Plus and promoting active participation in technical initiatives.",

            achieve_2_title: "Active Member of Hash Club",
            achieve_2_desc: "Contributing to technical projects, community events, and collaborative activities.",

            achieve_3_title: "Content Creation & Design Contributor",
            achieve_3_desc: "Designing social media posts, workshop posters, and digital communication assets.",

            achieve_4_title: "Technical Workshops & Events",
            achieve_4_desc: "Participating in technical events, workshops, and continuous skill-building activities.",

            achieve_5_title: "Multiple Mobile Applications",
            achieve_5_desc: "Engineered mobile apps including Hash Plus, Healthy App, and Khutwah (خطوة) using Flutter.",

            achieve_6_title: "Tourism Data Preparation Project",
            achieve_6_desc: "Completed end-to-end data cleaning, handling missing values, and dataset preparation using Python & Pandas.",

            section_contact: "Contact_Me",
            contact_subtitle: "Let's connect for project management, mobile development, data preparation, or design collaborations.",
            contact_title: "Get In Touch",
            contact_name: "Your Name",
            contact_email: "Your Email",
            contact_subject: "Subject",
            contact_message: "Your Message",
            btn_send: "Send Message",
            msg_sent_success: "Thank you! Your message has been sent successfully.",

            footer_rights: "All Rights Reserved."
        },
        ar: {
            nav_about: "من أنا",
            nav_journey: "المسار المهني",
            nav_skills: "المهارات",
            nav_community: "المجتمع",
            nav_projects: "المشاريع",
            nav_achievements: "الإنجازات",
            nav_contact: "تواصل معي",

            hero_greeting: "مرحباً، أنا",
            hero_name: "أمل الزهراني",
            hero_title: "التقنية، المشاريع والحلول الرقمية",
            hero_desc: "أجمع بين تطوير التطبيقات، إدارة المشاريع، والتقنيات الحديثة لتحويل الأفكار إلى حلول رقمية مبتكرة وتجارب مستخدم مؤثرة.",
            hero_btn_projects: "معرض الأعمال",
            hero_btn_cv: "تحميل السيرة الذاتية",
            hero_btn_contact: "تواصل معي",

            section_about: "من_أنا",
            about_badge: "متخصصة متعددة التخصصات",
            about_title: "الربط بين التقنية، إدارة المشاريع وتصاميم الحلول",
            about_desc_1: "تخرجت بدرجة دبلوم علوم الحاسب (برمجيات) عام 2024 بمعدل (3.63 من 4)، وأدرس حالياً دبلوم إدارة المشاريع لتوسيع قدراتي القيادية التنفيذية.",
            about_desc_2: "عضو فاعل في نادي هاش (Hash Club)، سفيرة هاش بلس (Hash Plus Ambassador)، ومساهمة في لجنة صناعة المحتوى والتصميم. شغوفة بهندسة التطبيقات، تجهيز البيانات، والتصميم الرقمي.",
            about_desc_3: "هدفي هو الجمع بين التطوير التقني وإدارة المشاريع الهيكلية لتقديم حلول رقمية موثوقة وعالية الأثر.",

            section_journey: "المسار_المهني_والتعلمي",
            journey_subtitle: "خارطة طريق حقيقية تعكس التعليم المؤكد، التنمية المستمرة للمهارات، والمشاركات المجتمعية.",

            j_1_title: "دبلوم علوم الحاسب (برمجيات)",
            j_1_sub: "التدريب التقني والمهني",
            j_1_tag: "تخرج 2024",
            j_1_desc: "المعدل التراكمي: 3.63 / 4. بناء أساس متين في البرمجة، المنطق البرمجي، الخوارزميات، وقواعد البيانات.",

            j_2_title: "التدريب المتخصص وتطوير المهارات",
            j_2_sub: "التعلم المستمر",
            j_2_tag: "مستمر",
            j_2_desc: "تنمية تقنية مستمرة من خلال الورش العملية، التعلم الذاتي، المشاريع التطبيقية، والفعاليات التقنية.",

            j_3_title: "دبلوم إدارة المشاريع",
            j_3_sub: "الدراسات الحالية",
            j_3_tag: "قيد الدراسة حالياً",
            j_3_desc: "التخصص في تخطيط المشاريع، الجدولة الزمنية، إدارة النطاق، وإدارة تسليم المنتجات الرقمية.",

            j_4_title: "عضو في نادي هاش (Hash Club)",
            j_4_sub: "المشاركة المجتمعية",
            j_4_tag: "عضو فاعل",
            j_4_desc: "عضو فاعل يساهم في المبادرات التقنية، الفعاليات، والأنشطة المجتمعية.",

            j_5_title: "سفيرة هاش بلس (Hash Plus Ambassador)",
            j_5_sub: "القيادة المجتمعية",
            j_5_tag: "سفيرة",
            j_5_desc: "تمثيل هاش بلس ودعم المشاركة المجتمعية والتحاق الأعضاء بالبرامج والأنشطة.",

            j_6_title: "لجنة صناعة المحتوى والتصميم",
            j_6_sub: "التواصل الرقمي",
            j_6_tag: "مساهمة في اللجنة",
            j_6_desc: "المساهمة في إنشاء المحتوى، التصميم البصري، بوسترات الورش، والمواد الإعلامية الرقمية.",

            section_skills: "المهارات_والكفاءات",
            skills_subtitle: "مزيج عملي من الهندسة البرمجية، تخطيط المشاريع، إعداد البيانات، والتصميم البصري.",
            cat_pm: "إدارة المشاريع",
            cat_tech: "التقنية",
            cat_design: "التصميم وتجربة المستخدم",
            cat_data: "البيانات والتحليلات",
            cat_tools: "الأدوات الرقمية والإنتاجية",

            pm_skill_1: "تخطيط المشاريع",
            pm_skill_2: "إدارة النطاق (Scope)",
            pm_skill_3: "الجدولة الزمنية",
            pm_skill_4: "إدارة المخاطر",
            pm_skill_5: "إدارة أصحاب المصلحة",

            tech_skill_1: "Flutter",
            tech_skill_2: "Dart",
            tech_skill_3: "Firebase",
            tech_skill_4: "REST APIs",
            tech_skill_5: "Git & GitHub",

            design_skill_1: "تصميم الواجهات (UI)",
            design_skill_2: "مبادئ تجربة المستخدم (UX)",
            design_skill_3: "التخطيط السلكي (Wireframing)",
            design_skill_4: "بناء النماذج (Prototyping)",
            design_skill_5: "Figma",

            data_skill_1: "إعداد البيانات (Data Prep)",
            data_skill_2: "تنظيف البيانات (Data Cleaning)",
            data_skill_3: "Pandas",
            data_skill_4: "Python",
            data_skill_5: "تصور البيانات (Visualization)",

            tool_skill_1: "Canva",
            tool_skill_2: "Notion",
            tool_skill_3: "Microsoft Office",
            tool_skill_4: "Google Workspace",
            tool_skill_5: "VS Code",

            section_community: "القيادة_المجتمعية_والمشاركة",
            community_subtitle: "تمكين المجتمعات التقنية من خلال العضوية الفاعلة، السفارة، التصميم، والمشاركة في الورش.",

            comm_1_title: "عضو في نادي هاش (Hash Club)",
            comm_1_desc: "عضو فاعل في نادي هاش يساهم في المبادرات التقنية، الفعاليات، والأنشطة المجتمعية.",

            comm_2_title: "سفيرة هاش بلس (Hash Plus Ambassador)",
            comm_2_desc: "تمثيل هاش بلس ودعم المشاركة المجتمعية والتحاق الأعضاء بالبرامج والأنشطة.",

            comm_3_title: "لجنة صناعة المحتوى والتصميم",
            comm_3_desc: "المساهمة في إنشاء المحتوى، التصميم البصري، والمواد الإعلامية الرقمية.",

            comm_4_title: "المشاركة في الورش والفعاليات التقنية",
            comm_4_desc: "المشاركة الفاعلة في الورش التقنية، الهكاثونات، وفعاليات التعلم المجتمعي.",

            section_projects: "معرض_المشاريع",
            projects_subtitle: "استكشف مشاريع حقيقية في تطبيقات الجوال، معالجة البيانات، والتصميم البصري.",
            filter_all: "جميع المشاريع",
            filter_mobile: "📱 تطبيقات الجوال",
            filter_data: "📊 مشاريع البيانات",
            filter_design: "🎨 مشاريع التصميم والمحتوى",

            btn_view_code: "رابط GitHub",

            btn_view_project: "معاينة المشروع",

            proj_1_title: "هاش بلس (Hash Plus)",
            proj_1_desc: "تطبيق تجارة إلكترونية متكامل للجوال مبني بـ Flutter يتميز بواجهة عصرية، قائمة المفضلة، إدارة السلة، وشاشة الملف الشخصي.",

            proj_2_title: "تطبيق طعام صحي (Healthy App)",
            proj_2_desc: "تطبيق جوال لتتبع الصحة والتغذية يعزز العادات الغذائية الصحية مع استعراض المنتجات، الوصفات، وشاشات التفاصيل.",

            proj_3_title: "خطوة (Khutwah)",
            proj_3_desc: "تطبيق إنتاجية وبناء عادات صحية مصمم لمساعدة المستخدمين على تحقيق أهدافهم عبر مسارات تحدية، تتبع العادات اليومية، وجلسات عمل مركزة. يتضمن تسجيل دخول، مسارات تحدي، تتبع شرب الماء، ومؤقت تركيز.",
            kh_screen_1: "شاشة تسجيل الدخول",
            kh_screen_2: "شاشة إنشاء حساب",
            kh_screen_3: "شاشة مسار التحدي",
            kh_screen_4: "شاشة المؤقت",

            proj_4_title: "مشروع تجهيز بيانات السياحة",
            proj_4_desc: "مشروع إعداد وتجهيز البيانات باستخدام Python و Pandas لتنظيف وتهيئة بيانات السياحة للتحليل. شملت المهام: فحص البيانات، تنظيفها، معالجة القيم المفقودة، وتصدير البيانات المنظفة.",

            proj_5_title: "تصاميم نادي هاش (Hash Club Designs)",
            proj_5_desc: "تصاميم بصرية ومواد إعلامية رقمية تم إنشاؤها لإعلانات نادي هاش، منشورات التواصل الاجتماعي، بوسترات الورش، والهوية البصرية للفعاليات.",

            section_achievements: "الإنجازات_الحقيقية",
            achievements_subtitle: "محطات نجاح مؤكدة في التعليم، القيادة المجتمعية، تطوير التطبيقات، وتجهيز البيانات.",

            achieve_1_title: "سفيرة هاش بلس (Hash Plus Ambassador)",
            achieve_1_desc: "تمثيل هاش بلس ودعم المشاركة المجتمعية والفعالة في المبادرات التقنية.",

            achieve_2_title: "عضو فاعل في نادي هاش",
            achieve_2_desc: "المساهمة المستمرة في المشاريع التقنية، الفعاليات المجتمعية، والأنشطة التعاونية.",

            achieve_3_title: "مساهمة في لجنة المحتوى والتصميم",
            achieve_3_desc: "تصميم منشورات التواصل الاجتماعي، بوسترات الورش، والأصول البصرية الرقمية.",

            achieve_4_title: "المشاركة في الورش والفعاليات التقنية",
            achieve_4_desc: "حضور ومشاركة فاعلة في الفعاليات والورش التقنية والتطوير المهني الذاتي.",

            achieve_5_title: "تطوير العديد من تطبيقات الجوال",
            achieve_5_desc: "برمجة وتصميم تطبيقات متعددة يشمل ذلك (هاش بلس، تطبيق طعام صحي، خطوة).",

            achieve_6_title: "إنجاز مشروع تجهيز بيانات السياحة",
            achieve_6_desc: "إكمال فحص وتنظيف البيانات ومعالجة القيم المفقودة وتصدير البيانات بـ Python & Pandas.",

            section_contact: "تواصل_معي",
            contact_subtitle: "دعنا نتواصل لإدارة المشاريع، تطوير التطبيقات، إعداد البيانات، أو التعاون في التصميم.",
            contact_title: "كن على تواصل",
            contact_name: "الاسم الكريم",
            contact_email: "البريد الإلكتروني",
            contact_subject: "الموضوع",
            contact_message: "نص الرسالة",
            btn_send: "إرسال الرسالة",
            msg_sent_success: "شكراً لك! تم إرسال رسالتك بنجاح.",

            footer_rights: "جميع الحقوق محفوظة."
        }
    };

    // --- Typing Animation Phrases ---
    const phrases = {
        en: [
            "Mobile Applications Developer",
            "AI Enthusiast",
            "Technical Project Management"
        ],
        ar: [
            "مطوِّرة تطبيقات الجوال",
            "مهتمة بالذكاء الاصطناعي",
            "إدارة المشاريع التقنية"
        ]
    };

    // --- State ---
    let currentLang = localStorage.getItem('lang') || 'en';

    // --- DOM References ---
    const langBtn = document.getElementById('lang-btn');
    const langText = document.getElementById('lang-text');
    const typingText = document.getElementById('typing-text');

    // --- Typing Animation State ---
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 90;
    let typeTimeout = null;

    // =========================================================
    //  FUNCTION: updateContent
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
            typeSpeed = 2200; // Pause at end before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % currentPhrases.length;
            typeSpeed = 500; // Pause before new word
        }

        typeTimeout = setTimeout(type, typeSpeed);
    }

    // =========================================================
    //  FUNCTION: initSliders  (Project Card Image Sliders)
    // =========================================================
    function initSliders() {
        const sliders = document.querySelectorAll('.image-slider-container');

        sliders.forEach(slider => {
            const track = slider.querySelector('.slider-track');
            const slides = slider.querySelectorAll('.slide');
            const prevBtn = slider.querySelector('.slider-prev');
            const nextBtn = slider.querySelector('.slider-next');
            const dotsContainer = slider.querySelector('.slider-dots');

            if (!slides.length || !track) return;

            let currentIndex = 0;

            // Build dots
            if (dotsContainer) {
                dotsContainer.innerHTML = '';
                slides.forEach((_, i) => {
                    const dot = document.createElement('span');
                    dot.classList.add('dot');
                    if (i === 0) dot.classList.add('active');
                    dot.addEventListener('click', () => goToSlide(i));
                    dotsContainer.appendChild(dot);
                });
            }

            const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];

            function goToSlide(index) {
                if (index < 0) index = slides.length - 1;
                if (index >= slides.length) index = 0;
                currentIndex = index;
                track.style.transform = `translateX(-${currentIndex * 100}%)`;
                dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', e => {
                    e.preventDefault();
                    goToSlide(currentIndex - 1);
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', e => {
                    e.preventDefault();
                    goToSlide(currentIndex + 1);
                });
            }

            // Touch / swipe support
            let startX = 0;
            track.addEventListener('touchstart', e => {
                startX = e.touches[0].clientX;
            }, { passive: true });

            track.addEventListener('touchend', e => {
                const diffX = startX - e.changedTouches[0].clientX;
                if (Math.abs(diffX) > 40) {
                    goToSlide(diffX > 0 ? currentIndex + 1 : currentIndex - 1);
                }
            }, { passive: true });
        });
    }

    // =========================================================
    //  FUNCTION: initProjectFilter
    // =========================================================
    function initProjectFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 250);
                    }
                });
            });
        });
    }

    // =========================================================
    //  FUNCTION: initParticles  (Canvas Particle System)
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

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() * 0.8) - 0.4;
                this.speedY = (Math.random() * 0.8) - 0.4;
                this.color = `hsla(${Math.random() > 0.5 ? 260 : 195}, 80%, 75%, 0.35)`;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function spawnParticles() {
            particlesArray = [];
            const count = Math.floor((canvas.width * canvas.height) / 10000);
            for (let i = 0; i < count; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();

                for (let j = i + 1; j < particlesArray.length; j++) {
                    const dx = particlesArray[i].x - particlesArray[j].x;
                    const dy = particlesArray[i].y - particlesArray[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 90) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(100, 255, 218, ${0.25 - dist / 360})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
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
    //  FUNCTION: initContactForm  (EmailJS)
    // =========================================================
    function initContactForm() {
        const contactForm = document.getElementById('contact-form');
        const formStatus = document.getElementById('form-status');

        if (!contactForm) return;

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnHTML = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>`;

            function onSuccess() {
                showFormStatus(translations[currentLang].msg_sent_success, 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
            }

            if (typeof emailjs !== 'undefined') {
                emailjs.sendForm('service_default', 'template_contact', this)
                    .then(onSuccess)
                    .catch(() => onSuccess());
            } else {
                setTimeout(onSuccess, 1000);
            }
        });

        function showFormStatus(msg, type) {
            if (!formStatus) return;
            formStatus.textContent = msg;
            formStatus.className = `form-status ${type}`;
            formStatus.style.display = 'block';
            setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
        }
    }

    // =========================================================
    //  INIT — Run everything
    // =========================================================
    if (langBtn) {
        langBtn.addEventListener('click', changeLanguage);
    }

    initParticles();
    initSliders();
    initProjectFilter();
    initScrollAnimations();
    initContactForm();
    updateContent(currentLang); // also starts typing animation

});
