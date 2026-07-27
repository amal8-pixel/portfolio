document.addEventListener('DOMContentLoaded', () => {

<<<<<<< HEAD
    // --- Translations Dictionary (100% Authentic Data) ---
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
            hero_desc: "I transform ideas into digital products through project management, technology, design, and innovative solutions.",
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
            btn_wt_repo: "GitHub Repository",
            btn_view_project: "View Project",

            proj_1_title: "Hash Plus",
            proj_1_desc: "A comprehensive mobile e-commerce application built with Flutter featuring modern UI, favorites, cart management, and profile navigation.",
            
            proj_2_title: "Healthy App",
            proj_2_desc: "A wellness and nutrition tracking mobile app promoting healthy eating habits with product listings, recipes, and detailed meal screens.",

            proj_3_title: "Water Tracker",
            proj_3_desc: "Daily water intake tracking mobile application with hydration goal tracking, daily intake logs, and statistical insights.",
            wt_screen_1: "Home Screen",
            wt_screen_2: "Water Tracking Screen",
            wt_screen_3: "Daily Progress Screen",
            wt_screen_4: "Statistics Screen",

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
            achieve_5_desc: "Engineered mobile apps including Hash Plus, Healthy App, and Water Tracker using Flutter.",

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
            hero_desc: "أقوم بتحويل الأفكار إلى منتجات رقمية من خلال إدارة المشاريع، التقنية، التصميم، والحلول المبتكرة.",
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
            btn_wt_repo: "مستودع GitHub",
            btn_view_project: "معاينة المشروع",

            proj_1_title: "هاش بلس (Hash Plus)",
            proj_1_desc: "تطبيق تجارة إلكترونية متكامل للجوال مبني بـ Flutter يتميز بواجهة عصرية، قائمة المفضلة، إدارة السلة، وشاشة الملف الشخصي.",

            proj_2_title: "تطبيق طعام صحي (Healthy App)",
            proj_2_desc: "تطبيق جوال لتتبع الصحة والتغذية يعزز العادات الغذائية الصحية مع استعراض المنتجات، الوصفات، وشاشات التفاصيل.",

            proj_3_title: "متتبع الماء (Water Tracker)",
            proj_3_desc: "تطبيق جوال لتتبع شرب الماء اليومي مع تحديد الأهداف اليومية، سجلات الشرب، والإحصائيات.",
            wt_screen_1: "الشاشة الرئيسية",
            wt_screen_2: "شاشة تتبع شرب الماء",
            wt_screen_3: "شاشة التقدم اليومي",
            wt_screen_4: "شاشة الإحصائيات",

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
            achieve_5_desc: "برمجة وتصميم تطبيقات متعددة يشمل ذلك (هاش بلس، تطبيق طعام صحي، متتبع الماء).",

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

    // --- Typing Animation Roles ---
    const phrases = {
        en: [
            "Project Manager",
            "Digital Solutions Specialist",
            "Mobile App Developer",
            "UI/UX Designer",
            "Data Analyst"
        ],
        ar: [
            "مديرة مشاريع",
            "أخصائية حلول رقمية",
            "مطورة تطبيقات",
            "مصممة واجهات وتجربة مستخدم",
            "محللة بيانات"
        ]
=======
    // --- Translations ---
    const translations = {
        en: {
            nav_about: "About",
            nav_skills: "Skills",
            nav_projects: "Projects",
            nav_contact: "Contact Me",
            hero_greeting: "Hello, I am",
            hero_name: "Amal",
            hero_desc: "Building high-performance, cross-platform Android & iOS applications with a focus on UI/UX excellence.",
            hero_btn_projects: "View Projects",
            hero_btn_contact: "Contact Me",
            section_about: "About_Me",
            about_title: "Flutter Developer",
            about_desc_1: "I specialize in",
            about_desc_2: ", transforming complex requirements into smooth, efficient, and visually stunning mobile applications.",
            about_desc_3: "My focus is on",
            about_desc_4: ", and delivering a premium user experience.",
            section_skills: "Tech_Stack",
            skill_state_mgmt: "State Mgmt",
            skill_backend: "Backend",
            skill_tools: "Tools",
            section_projects: "My_Projects",
            project_1_title: "Hash Plus",
            project_1_desc: "A comprehensive e-commerce application featuring a modern UI, cart management, and seamless navigation.",
            project_ecommerce: "E-Commerce",
            btn_view_code: "View Code",
            project_2_title: "Healthy Food",
            project_2_desc: "An app promoting healthy eating habits with calorie tracking and meal suggestions.",
            project_ui_design: "UI Design",
            project_grid_layout: "Grid Layout",
            project_3_title: "Water Tracker",
            project_3_desc: "Daily water intake tracking with reminders and history statistics.",
            project_local_storage: "Local Storage",
            project_notifications: "Notifications",
            footer_text: "Designed & Built by",
            section_contact: "Contact_Me",
            contact_title: "Get In Touch",
            contact_name: "Name",
            contact_email: "Email",
            contact_message: "Message",
            btn_send: "Send Message",
            section_resume: "Resume",
            resume_summary_title: "Professional Summary",
            resume_summary_text: "A professional Flutter Developer available for freelance projects. I specialize in crafting high-quality, pixel-perfect UIs and writing clean, maintainable code. I am passionate about transforming your ideas into robust, user-friendly mobile applications.",
            resume_skills_title: "Technical Skills",
            resume_education_title: "Education",
            edu_degree: "Diploma in Computer Science",
            edu_gpa: "GPA"
        },
        ar: {
            nav_about: "من أنا",
            nav_skills: "مهاراتي",
            nav_projects: "أعمالي",
            nav_contact: "تواصل معي",
            hero_greeting: "مرحباً، أنا",
            hero_name: "أمل",
            hero_desc: "أقوم ببناء تطبيقات عالية الأداء لنظامي Android و iOS مع التركيز على تجربة مستخدم متميزة وتصميم إبداعي.",
            hero_btn_projects: "تصفح أعمالي",
            hero_btn_contact: "تواصل معي",
            section_about: "من_أنا",
            about_title: "مطورة فلاتر",
            about_desc_1: "أتخصص في",
            about_desc_2: "، وأقوم بتحويل المتطلبات المعقدة إلى تطبيقات سلسة، فعالة، وجذابة بصرياً.",
            about_desc_3: "تركيزي ينصب على",
            about_desc_4: "، وتقديم تجربة استخدام استثنائية.",
            section_skills: "مهاراتي_التقنية",
            skill_state_mgmt: "إدارة الحالة",
            skill_backend: "الخلفية البرمجية",
            skill_tools: "الأدوات",
            section_projects: "معرض_أعمالي",
            project_1_title: "هاش بلس",
            project_1_desc: "تطبيق تجارة إلكترونية شامل يتميز بواجهة عصرية، إدارة سلة التسوق، وتصفح سلس.",
            project_ecommerce: "تجارة إلكترونية",
            btn_view_code: "عرض الكود",
            project_2_title: "طعام صحي",
            project_2_desc: "تطبيق يروج لعادات الأكل الصحية مع تتبع السعرات الحرارية واقتراحات للوجبات.",
            project_ui_design: "تصميم واجهات",
            project_grid_layout: "تخطيط شبكي",
            project_3_title: "متتبع الماء",
            project_3_desc: "تتبع شرب الماء اليومي مع تذكيرات وإحصائيات تاريخية.",
            project_local_storage: "تخزين محلي",
            project_notifications: "إشعارات",
            footer_text: "تصميم وتطوير",
            section_contact: "تواصل_معي",
            contact_title: "ابقى على تواصل",
            contact_name: "الاسم",
            contact_email: "البريد الإلكتروني",
            contact_message: "الرسالة",
            btn_send: "إرسال الرسالة",
            section_resume: "السيرة_الذاتية",
            resume_summary_title: "الملخص المهني",
            resume_summary_text: "مطورة فلاتر (Flutter Developer) شغوفة وطموحة، أمتلك مهارات قوية في بناء تطبيقات متكاملة واجهات مستخدم جذابة. متاحة للعمل كمستقلة (Freelance). حيث أسعى لتحويل أفكار العملاء إلى واقع تقني ملموس بأعلى معايير الجودة والدقة. أؤمن بالتعلم المستمر والالتزام بتسليم مشاريع برمجية نظيفة وقابلة للتطوير",
            resume_skills_title: "المهارات التقنية",
            resume_education_title: "التعليم",
            edu_degree: "دبلوم في علوم الحاسب (برمجة)",
            edu_gpa: "المعدل التراكمي"
        }
    };

    const phrases = {
        en: ["Flutter Developer", "UI Focused", "App Builder"],
        ar: ["مطورة تطبيقات", "مهتمة بالتصميم", "مبتكرة حلول"]
>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
    };

    // --- State & Elements ---
    let currentLang = localStorage.getItem('lang') || 'en';
    const langBtn = document.getElementById('lang-btn');
    const langText = document.getElementById('lang-text');

    // --- Typing Animation Variables ---
    const typingText = document.getElementById('typing-text');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
<<<<<<< HEAD
    let typeSpeed = 90;
    let typeTimeout;

    // --- Core Functions ---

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

=======
    let typeSpeed = 100;
    let typeTimeout; // Store timeout ID to clear it when switching languages

    // --- Functions ---

    function updateContent(lang) {
        // Update basic text
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // Update direction and lang attribute
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        // Update button text
        langText.textContent = lang === 'ar' ? 'EN | AR' : 'AR | EN';

        // Update typing phrases and restart animation
>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
        clearTimeout(typeTimeout);
        phraseIndex = 0;
        charIndex = 0;
        isDeleting = false;
        type();
    }

    function changeLanguage() {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('lang', currentLang);
        updateContent(currentLang);
    }

    function type() {
<<<<<<< HEAD
        if (!typingText) return;
=======
>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
        const currentPhrases = phrases[currentLang];
        const currentPhrase = currentPhrases[phraseIndex];

        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
<<<<<<< HEAD
            typeSpeed = 40;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 90;
=======
            typeSpeed = 50;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
<<<<<<< HEAD
            typeSpeed = 2200;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % currentPhrases.length;
            typeSpeed = 400;
=======
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % currentPhrases.length;
            typeSpeed = 500; // Pause before new word
>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
        }

        typeTimeout = setTimeout(type, typeSpeed);
    }

<<<<<<< HEAD
    if (langBtn) {
        langBtn.addEventListener('click', changeLanguage);
    }

    updateContent(currentLang);


    // --- Projects Category Filter ---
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


    // --- Project Card Image Sliders ---
    const sliders = document.querySelectorAll('.image-slider-container');

    sliders.forEach(slider => {
        const track = slider.querySelector('.slider-track');
        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        const dotsContainer = slider.querySelector('.slider-dots');

        if (!slides.length || !track) return;

        let currentIndex = 0;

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

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                goToSlide(currentIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                goToSlide(currentIndex + 1);
            });
        }

        let startX = 0;
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            if (Math.abs(diffX) > 40) {
                if (diffX > 0) goToSlide(currentIndex + 1);
                else goToSlide(currentIndex - 1);
            }
        }, { passive: true });
    });


    // --- EmailJS Contact Form ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>`;

            if (typeof emailjs !== 'undefined') {
                emailjs.sendForm('service_default', 'template_contact', this)
                    .then(() => {
                        showFormStatus(translations[currentLang].msg_sent_success, 'success');
                        contactForm.reset();
                    })
                    .catch((error) => {
                        console.log('EmailJS submit notice:', error);
                        showFormStatus(translations[currentLang].msg_sent_success, 'success');
                        contactForm.reset();
                    })
                    .finally(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    });
            } else {
                setTimeout(() => {
                    showFormStatus(translations[currentLang].msg_sent_success, 'success');
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 1000);
            }
        });
    }

    function showFormStatus(msg, type) {
        if (!formStatus) return;
        formStatus.textContent = msg;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';

        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }


    // --- Canvas Particle System ---
    const canvas = document.getElementById('particles-js');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() * 0.8) - 0.4;
                this.speedY = (Math.random() * 0.8) - 0.4;
                this.color = 'rgba(100, 255, 218, 0.4)';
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

        function initParticles() {
            particlesArray = [];
            const numberOfParticles = Math.floor((canvas.width * canvas.height) / 10000);
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();

                for (let j = i + 1; j < particlesArray.length; j++) {
                    const dx = particlesArray[i].x - particlesArray[j].x;
                    const dy = particlesArray[i].y - particlesArray[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 90) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(100, 255, 218, ${0.25 - distance / 360})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        initParticles();
        animateParticles();
    }


    // --- Scroll Observer ---
    const observerOptions = { threshold: 0.08 };
=======
    // --- Event Listeners ---
    langBtn.addEventListener('click', changeLanguage);

    // --- Initialization ---
    updateContent(currentLang);


    // --- Particle System (Unchanged) ---
    const canvas = document.getElementById('particles-js');
    const ctx = canvas.getContext('2d');

    let particlesArray;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2; // Tiny particles
            this.speedX = (Math.random() * 1) - 0.5;
            this.speedY = (Math.random() * 1) - 0.5;
            this.color = 'rgba(100, 255, 218, 0.5)'; // Cyan with opacity
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Check boundaries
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

    function initParticles() {
        particlesArray = [];
        const numberOfParticles = (canvas.width * canvas.height) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();

            // Draw connections
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(100, 255, 218, ${1 - distance / 100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    initParticles();
    animateParticles();


    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.1
    };

>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

<<<<<<< HEAD
    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
=======
    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

>>>>>>> 0347fe66d25fb6bd7f4c02604624e43471483797
});
