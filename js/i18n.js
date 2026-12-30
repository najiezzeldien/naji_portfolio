/* ============================================================
   I18N.JS — Bilingual Content & Project Case Studies (EN / AR)
   ============================================================ */

const translations = {
  en: {
    // Accessibility & Navigation
    "nav.skip": "Skip to main content",
    "nav.primaryLabel": "Primary",
    "nav.logo": "N",
    "nav.title": "Naji Ezzeldien",
    "nav.roleTag": "Senior Flutter Engineer",
    "nav.menuBtn": "Menu",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.langSwitch": "العربية",
    "nav.langSwitchShort": "AR",
    "nav.cvShort": "CV",
    "theme.toDark": "Switch to dark theme",
    "theme.toLight": "Switch to light theme",

    // Hero
    "hero.badge": "Available for Senior Flutter & Mobile Engineering Roles · Riyadh, KSA",
    "hero.greeting": "Hello, I am",
    "hero.name": "Naji Ezzeldien",
    "hero.title": "Senior Mobile Applications Engineer",
    "hero.subtitle": "Flutter & Dart · Clean Architecture · iOS, Android, Web & POS",
    "hero.description": "Over 5 years of hands-on experience architecting, building, and shipping high-trust Flutter applications across FinTech, POS hardware, InsurTech, and enterprise platforms—augmented by disciplined AI-assisted native bridges and full-stack delivery.",
    "hero.cta.cv": "Download CV (PDF)",
    "hero.cta.projects": "Explore 10 Published Apps",
    "hero.cta.contact": "Get in Touch",
    "hero.stat.downloads.num": "102K+",
    "hero.stat.downloads.label": "Cumulative Store Downloads",
    "hero.stat.apps.num": "10",
    "hero.stat.apps.label": "Published Production Apps",
    "hero.stat.years.num": "5+",
    "hero.stat.years.label": "Years of Production Experience",
    "hero.stat.stores": "Google Play · Apple App Store · Sunmi POS",
    "hero.stat.oss.num": "160/160",
    "hero.stat.oss.label": "Open-Source SDK Score on pub.dev",
    "hero.stat.oss.meta": "formio_kit · 100% Pure Dart · 6 Platforms & WebAssembly",

    // About
    "about.eyebrow": "Engineering Profile",
    "about.title": "About Me",
    "about.description": "Senior Mobile Applications Engineer with 5+ years of hands-on experience designing, building, and shipping cross-platform iOS, Android, Web, and POS applications using Flutter and Dart. Shipped 10 production applications across Google Play, the Apple App Store, and the Sunmi POS Store surpassing 102,000 cumulative downloads across Saudi Arabia and Libya (plus a release-ready 30-module real estate app)—while leveraging AI-augmented engineering workflows to deliver supporting native bridges and full-stack enterprise systems.",
    "about.strengths": "Core Engineering Pillars",
    "about.s1.title": "Scalable Flutter Architecture",
    "about.s1.desc": "Feature-first Clean Architecture, SOLID principles, MVVM, multi-flavor builds, and full RTL/LTR & Umm Al-Qura localization.",
    "about.s2.title": "Predictable State & Modular DI",
    "about.s2.desc": "Scalable multi-module codebases built with Riverpod 3, Bloc/Cubit, Provider, GetX, Freezed, fpdart, and get_it/Injectable.",
    "about.s3.title": "Mobile Security & Cloud Sync",
    "about.s3.desc": "Client-side AES-256-GCM encryption, SSL pinning, Biometrics, App Check (Play Integrity / App Attest), Firestore, and Drift/SQLite.",
    "about.s4.title": "FinTech, POS Hardware & Realtime",
    "about.s4.desc": "Multi-rail payment gateways, Sunmi POS dart:ui Canvas thermal printing, SignalR, Socket.IO, WebSockets, Pushy MQTT, and Agora.",
    "about.s5.title": "AI Integrations & Augmented Delivery",
    "about.s5.desc": "Integrating Gemini API, Retell AI voice agents, and ML Kit OCR into Flutter apps, plus structured AI-augmented delivery of supporting Swift/Kotlin bridges, ASP.NET Core 10 APIs, Angular RTL dashboards, and automated verification suites.",

    // Experience
    "exp.eyebrow": "Career Trajectory",
    "exp.title": "Professional Experience",
    "exp.subtitle": "Leading cross-platform Flutter architecture across enterprise, FinTech, POS, InsurTech, and EdTech ecosystems.",
    "exp.role.mic_current": "Senior Flutter Engineer",
    "exp.date.mic_current": "Oct 2025 – Present · On-Site",
    "exp.company.mic_current": "Management Intelligence Company (MIC) · Riyadh, Saudi Arabia",
    "exp.desc.mic_current": "Rejoined Management Intelligence Company (MIC) to lead Flutter mobile architecture (Riverpod 3, Clean Architecture) and complex enterprise REST/OData integrations—rebuilding O-Anywhere with AI-assisted background geofencing, shipping AppKey, Home Secretary, and Munasiq (iOS, Android & Web Wasm), engineering the 30-module Proplink real estate app, and directing AI-augmented engineering workflows for 4 enterprise ASP.NET Core 10 production systems.",
    "exp.role.becom": "Flutter Engineer",
    "exp.date.becom": "Mar 2025 – Present · On-Site (Mar–Sep 2025) | Part-Time Remote (Sep 2025–Present)",
    "exp.company.becom": "Becom بِكُمْ Company · Tripoli, Libya",
    "exp.desc.becom": "FinTech company delivering digital payment, InsurTech, and POS ecosystems. Developing and maintaining production Android, iOS, and Sunmi POS Flutter applications with modular Clean Architecture, 6-gateway payment flows, on-device ML Kit passport OCR, 26 automated test suites, SSL pinning, App Check, and POS thermal printing.",
    "exp.role.ebtekar": "Flutter Engineer",
    "exp.date.ebtekar": "Aug 2023 – Dec 2024",
    "exp.company.ebtekar": "Ebtekar Information Systems Company (EISC) · Tripoli, Libya",
    "exp.desc.ebtekar": "Full-service technology agency delivering mobile and media solutions. Led end-to-end architecture and delivery of production Android and iOS applications, including live audio/video classrooms with Agora and localized weather & marine forecasting.",
    "exp.role.mic": "Flutter Engineer",
    "exp.date.mic": "Nov 2019 – Mar 2022",
    "exp.company.mic": "Management Intelligence Company (MIC) · Riyadh, Saudi Arabia",
    "exp.desc.mic": "Full-lifecycle Flutter mobile application development and REST API integration with ASP.NET Core backends serving 3+ major Saudi real estate enterprises—contributing to the v1 foundation of O-Anywhere, multi-channel workflow alerts (Push, WhatsApp, SMS), and Hijri/Gregorian billing schedule alignment.",
    "exp.tag.backend": "Enterprise REST Integration",
    "exp.tag.aiSystems": "AI-Augmented Systems (4)",

    // Projects
    "proj.eyebrow": "Production Portfolio",
    "proj.title": "Featured Published Applications",
    "proj.subtitle": "10 live applications shipped across the Apple App Store, Google Play, and Sunmi POS Store.",
    "proj.filterLabel": "Filter applications by domain",
    "proj.filter.all": "All Apps (10)",
    "proj.filter.enterprise": "Enterprise & AI (4)",
    "proj.filter.fintech": "FinTech & POS (3)",
    "proj.filter.insurtech": "InsurTech (1)",
    "proj.filter.consumer": "EdTech & Consumer (2)",
    "proj.showing": "Showing {count} of 10 published applications",
    "proj.caseStudyBtn": "Architecture & Details",
    "proj.modalClose": "Close",
    "proj.modalHighlights": "Key Engineering & Architecture Highlights",
    "proj.modalStack": "Technology Stack",
    "proj.modalStores": "Live Store Links",

    // Open-Source SDK Spotlight (formio_kit)
    "proj.formiokit.badge": "Open-Source Flutter SDK · Apache-2.0",
    "proj.formiokit.score": "160 / 160 pub.dev Score",
    "proj.formiokit.title": "formio_kit — Enterprise Form.io Dynamic Form, Wizard & JSONLogic SDK",
    "proj.formiokit.platforms": "pub.dev (160/160) · Android · iOS · WebAssembly · macOS · Windows · Linux",
    "proj.formiokit.summary": "Published, zero-native-dependency Form.io dynamic form renderer, multi-step wizard engine, pure-Dart JSONLogic & bounded AST JavaScript/moment evaluator, exact BigInt FormioDecimal (SAR ZATCA & 3-decimal LYD), and zero-latency submission viewer—scoring 160/160 on pub.dev with 100% Dartdoc, 80 automated tests, and battle-tested across 210+ live enterprise templates.",

    // Project Card Summaries (Complete, un-truncated executive summaries)
    "proj.oanywhere.badge": "MIC · Enterprise Workflow",
    "proj.oanywhere.title": "O-Anywhere",
    "proj.oanywhere.platforms": "iOS · Android",
    "proj.oanywhere.summary": "Ground-up Flutter UI/UX & Clean Architecture rebuild of MIC's multi-tenant enterprise workflow client featuring a native Flutter Form.io engine (formio_kit, 210+ templates), an AI-assisted Android/iOS background geofencing attendance bridge, biometric auth, and enterprise OData integrations.",

    "proj.appkey.badge": "MIC · Security & Smart Autofill",
    "proj.appkey.title": "AppKey",
    "proj.appkey.platforms": "iOS · Android · Web & Extension Companions",
    "proj.appkey.summary": "Zero-knowledge AES-256-GCM identity vault architected in Flutter (Riverpod 3, fpdart) with Gemini API smart form mapping, integrated via AI-augmented workflows with native iOS/Android autofill bridges and ASP.NET Core sync APIs.",

    "proj.homesecretary.badge": "MIC · AI Voice & Smart Scheduling",
    "proj.homesecretary.title": "Home Secretary",
    "proj.homesecretary.platforms": "iOS · Android",
    "proj.homesecretary.summary": "AI voice-agent and smart calling mobile app built in Flutter (Riverpod 3, custom ar-SA streaming dictation, live SignalR call tracking, Umm Al-Qura Hijri sync), integrated with AI-assisted ASP.NET Core, Retell AI, and Gemini NLP services.",

    "proj.munasiq.badge": "MIC · Cloud & Collaboration",
    "proj.munasiq.title": "Munasiq",
    "proj.munasiq.platforms": "iOS · Android · Web",
    "proj.munasiq.summary": "Cross-platform shared group calendar shipped across iOS, Android, and Flutter Web (Wasm + Firebase Hosting) with Riverpod 3, Firestore WriteBatches, Drift/SQLite (sql-wasm), Firebase Secret Manager Custom Token OTP, and Umm Al-Qura Hijri sync.",

    "proj.albaraka.badge": "Becom · InsurTech",
    "proj.albaraka.title": "Albaraka Insurance",
    "proj.albaraka.platforms": "iOS · Android",
    "proj.albaraka.summary": "Multi-line InsurTech app (Bloc/Cubit Clean Architecture) where I owned Claims and Wallet end-to-end, built an on-device ML Kit MRZ/VIZ passport OCR scanner, unified 6 Libyan payment rails, and contributed to Vehicle/Marine/Travel policy flows and FFI security.",

    "proj.sanad.badge": "Becom · FinTech Super-App",
    "proj.sanad.title": "Sanad Customer",
    "proj.sanad.platforms": "iOS · Android",
    "proj.sanad.summary": "26-module B2C FinTech super-app uniting digital vouchers, international eSIMs, QR ticketing, embedded insurance, GECOL meters, sales returns, auth-session validation, 6 payment gateways (incl. Yusser Pay), Play Integrity / App Attest, and 19 automated test suites.",

    "proj.merchant.badge": "Becom · B2B FinTech & POS",
    "proj.merchant.title": "Sanad Merchant",
    "proj.merchant.platforms": "iOS · Android · Sunmi POS",
    "proj.merchant.summary": "23-module multi-flavor (store/pos) B2B reseller and POS platform featuring sub-reseller hierarchies, prepaid/debt/profit ledgers, profit conversion & balance transfers, LYPAY & 5-rail top-ups, a dart:ui Canvas RTL thermal engine for Sunmi V2/P2/P3 POS, Socket.IO, Pushy MQTT, and 7 test suites.",

    "proj.sanadagent.badge": "Becom · Event Operations",
    "proj.sanadagent.title": "Sanad Agent",
    "proj.sanadagent.platforms": "iOS · Android",
    "proj.sanadagent.summary": "Dedicated event gate & ticket verification app implementing a two-step validate-then-admit QR state machine preventing accidental ticket burns, paired with camera lifecycle guards, manual fallback, multi-environment FlavorConfig SSL pinning, and iOS privacy/debugger guards.",

    "proj.lingo.badge": "Ebtekar · EdTech Live Streaming",
    "proj.lingo.title": "Lingo",
    "proj.lingo.platforms": "iOS · Android",
    "proj.lingo.summary": "Interactive EdTech platform delivering live audio/video classrooms via Agora Interactive Live Streaming, real-time participation over Laravel WebSockets, and structured recorded coursework playback.",

    "proj.shin.badge": "Ebtekar · Weather & Marine",
    "proj.shin.title": "Shin Aljaw",
    "proj.shin.platforms": "iOS · Android",
    "proj.shin.summary": "Localized Libyan weather, marine navigation, and agricultural forecasting application architected with Riverpod, Dio, and GoRouter for real-time coastal conditions and trip planning.",

    // Pre-Launch & AI-Augmented Engineering Systems Subsection
    "proj.extra.title": "Pre-Launch Mobile & AI-Augmented Engineering Systems",
    "proj.extra.subtitle": "Additional enterprise deliveries at MIC — clearly distinguishing hands-on Flutter pre-launch builds from full-stack platforms delivered via structured AI-augmented engineering workflows.",

    "proj.proplink.badge": "MIC · Real Estate · Pre-Launch",
    "proj.proplink.title": "Proplink",
    "proj.proplink.platforms": "iOS · Android (Flutter — 30 Modules)",
    "proj.proplink.summary": "Hands-on 30-module Flutter real estate marketplace (Riverpod 3, GoRouter, fpdart, Clean Architecture) spanning property discovery, virtual tours, broker & owner license verification, bookings, messaging, payments, and bilingual EN/AR ARB localization.",

    "proj.designcreator.badge": "MIC · AI-Augmented Workflow · Live",
    "proj.designcreator.title": "DesignCreator",
    "proj.designcreator.platforms": "ASP.NET Core 10 · Web Studio (Zero-DB)",
    "proj.designcreator.summary": "Stateless Zero-Database card design studio delivered via AI-augmented engineering workflows with Blueprint Engine v2, Playwright Chromium, offline BiRefNet ONNX WASM background removal, Pure Vector/CMYK print PDF export, and 32 automated tests.",

    "proj.leaseradar.badge": "MIC · AI-Augmented Workflow · Integrated",
    "proj.leaseradar.title": "LeaseRadar",
    "proj.leaseradar.platforms": "ASP.NET Core 10 · SQL Server API",
    "proj.leaseradar.summary": "Plug-and-play Clean Architecture lease-opportunity REST API integrated with O-Anywhere, featuring 942 auto-seeded Saudi opportunities, daily high-watermark drift-safe sync, Swagger/ETag/Rate Limiting, and 20 automated tests.",

    "proj.marketintel.badge": "MIC · AI-Augmented Workflow · Enterprise",
    "proj.marketintel.title": "Market & Pricing Intelligence",
    "proj.marketintel.platforms": "ASP.NET Core 10 · Angular 22 · SQL Server",
    "proj.marketintel.summary": "RTL-first FMCG market and retail pricing intelligence platform delivered via AI-augmented Clean Architecture workflows with EF Core 10, SQL Server 2022, Angular 22 Signals, Google Gemini integration, and 171 automated xUnit tests.",

    "proj.xstudio.badge": "MIC · AI-Augmented Workflow · Zero-DB-Server",
    "proj.xstudio.title": "Executive X Account Studio",
    "proj.xstudio.platforms": "ASP.NET Core 10 · SQLite WAL · X API v2",
    "proj.xstudio.summary": "Official X API v2 editorial publishing, scheduling, and analytics platform built with embedded SQLite WAL, OAuth 2.0 PKCE, AES-256-GCM token encryption, crash-resumable threads, Zero-LOH media upload, RBAC, and 8 automated tests.",

    // Store & Status Labels
    "store.apple": "App Store",
    "store.google": "Google Play",
    "store.pos": "Sunmi POS Store",
    "store.web": "Live Web",
    "store.pubdev": "pub.dev (160/160)",
    "store.github": "GitHub Source",
    "store.wasmDemo": "Live Studio (WASM)",
    "status.liveProd": "Live in Production",
    "status.prelaunch": "Pre-Launch (Release-Ready)",
    "status.aiWorkflow": "AI-Augmented Workflow",
    "status.integratedOa": "Integrated with O-Anywhere",

    // Skills
    "skills.eyebrow": "Technical Capabilities",
    "skills.title": "Skills & Ecosystem",
    "skills.subtitle": "Deep hands-on Flutter & Dart mastery paired with disciplined AI-augmented platform interop and backend integration.",
    "skills.cat.languages": "Core Mobile & UI",
    "skills.cat.frameworks": "Supporting Interop & Backend (AI-Augmented)",
    "skills.cat.state": "State Management & DI",
    "skills.cat.arch": "Architecture & Principles",
    "skills.cat.security": "Mobile Security & Auth",
    "skills.cat.tools": "Cloud, Data & Networking",
    "skills.cat.integrations": "Hardware, Payments & Realtime",
    "skills.cat.ai": "AI Product Integrations",
    "skills.oop": "OOP & OOD",
    "skills.solid": "SOLID Principles",
    "skills.patterns": "Design Patterns",
    "skills.cleanArch": "Clean Architecture",
    "skills.cleanCode": "Clean Code & MVVM",
    "skills.e2ee": "Client-Side AES-256-GCM E2EE",
    "skills.autofill": "iOS & Android Geofencing & Autofill",
    "skills.ffi": "Dart FFI Integration",
    "skills.ssl": "SSL Pinning & App Attest",
    "skills.ndk": "Biometrics (Keychain / Keystore)",
    "skills.payment": "Multi-Rail Payment Gateways",
    "skills.pos": "Sunmi POS Thermal Printing",
    "skills.realtime": "SignalR, Socket.IO & WebSockets",
    "skills.l10n": "RTL/LTR & Umm Al-Qura Calendars",
    "skills.prompt": "Structured LLM Output & Prompting",

    // Education & Languages
    "edu.eyebrow": "Academic Foundation",
    "edu.title": "Education & Languages",
    "edu.master.degree": "Master in Information Technology",
    "edu.master.date": "Oct 2018",
    "edu.master.school": "University of Sciences and Technology · Omdurman, Sudan",
    "edu.master.desc": "Master's thesis in economic data mining—collecting, preprocessing, and classifying public sentiment on the Sudanese economy using RapidMiner Studio.",
    "edu.bachelor.degree": "Bachelor of Computer Sciences",
    "edu.bachelor.date": "Oct 2015",
    "edu.bachelor.school": "University of Sciences and Technology · Omdurman, Sudan",
    "edu.bachelor.desc": "Graduation project: Engineered a native Java Android application enabling encrypted peer-to-peer voice calls directly over Wi-Fi Direct.",
    "edu.langsTitle": "Spoken Languages",
    "contact.lang.ar.name": "Arabic",
    "contact.lang.ar.level": "Native / Bilingual Proficiency",
    "contact.lang.en.name": "English",
    "contact.lang.en.level": "Limited Working Proficiency (Technical Reading & Writing)",

    // Contact & Footer
    "contact.eyebrow": "Direct Channels",
    "contact.title": "Let's Build Something Reliable",
    "contact.subtitle": "Open to Senior Flutter & Mobile Architecture leadership roles and technical consulting opportunities.",
    "contact.emailLabel": "Email Address",
    "contact.copyBtn": "Copy",
    "contact.copied": "Email copied to clipboard",
    "contact.phoneLabel": "Phone & WhatsApp",
    "contact.linkedinLabel": "Professional Network",
    "contact.githubLabel": "Source & Repositories",
    "contact.cvPdf": "Download CV (PDF)",
    "contact.cvDocx": "Download CV (DOCX)",
    "contact.copyright": "© 2026 Naji Ezzeldien. Engineered with semantic HTML, modern CSS, and Cairo typography.",
    "contact.references": "References available upon request."
  },

  ar: {
    // Accessibility & Navigation
    "nav.skip": "تخطَّ إلى المحتوى الرئيسي",
    "nav.primaryLabel": "التنقل الرئيسي",
    "nav.logo": "ن",
    "nav.title": "ناجي عزالدين",
    "nav.roleTag": "مهندس Flutter أول",
    "nav.menuBtn": "القائمة",
    "nav.home": "الرئيسية",
    "nav.about": "عنّي",
    "nav.experience": "الخبرات",
    "nav.projects": "المشاريع",
    "nav.skills": "المهارات",
    "nav.education": "التعليم",
    "nav.contact": "تواصل",
    "nav.langSwitch": "English",
    "nav.langSwitchShort": "EN",
    "nav.cvShort": "السيرة",
    "theme.toDark": "التبديل إلى الوضع الليلي",
    "theme.toLight": "التبديل إلى الوضع النهاري",

    // Hero
    "hero.badge": "متاح للفرص القيادية في هندسة Flutter وتطبيقات الجوّال · الرياض، السعودية",
    "hero.greeting": "مرحبًا، أنا",
    "hero.name": "ناجي عزالدين",
    "hero.title": "مهندس أول لتطبيقات الجوّال",
    "hero.subtitle": "Flutter & Dart · العمارة النظيفة · iOS و Android والويب وأجهزة POS",
    "hero.description": "خبرة عملية يدوية تتجاوز 5 سنوات في هندسة وبناء وإطلاق تطبيقات Flutter عالية الموثوقية في قطاعات التقنية المالية، أجهزة نقاط البيع (POS)، التأمين، والأنظمة المؤسسية — مع توظيف منضبط لسير العمل الهندسي المعزّز بالذكاء الاصطناعي لتسليم الجسور الأصلية والمنظومات الخلفية المساندة.",
    "hero.cta.cv": "تحميل السيرة الذاتية (PDF)",
    "hero.cta.projects": "استعراض 10 تطبيقات منشورة",
    "hero.cta.contact": "تواصل معي",
    "hero.stat.downloads.num": "+102K",
    "hero.stat.downloads.label": "عملية تحميل عبر المتاجر",
    "hero.stat.apps.num": "10",
    "hero.stat.apps.label": "تطبيقات إنتاجية منشورة",
    "hero.stat.years.num": "+5",
    "hero.stat.years.label": "سنوات خبرة عملية",
    "hero.stat.stores": "Google Play · Apple App Store · Sunmi POS",
    "hero.stat.oss.num": "160/160",
    "hero.stat.oss.label": "العلامة الكاملة لحزمة مفتوحة المصدر على pub.dev",
    "hero.stat.oss.meta": "formio_kit · مبنية بـ Pure Dart · تدعم 6 منصات و WebAssembly",

    // About
    "about.eyebrow": "الملف الهندسي",
    "about.title": "نبذة عنّي",
    "about.description": "مهندس أول لتطبيقات الجوّال بخبرة عملية تتجاوز 5 سنوات في تصميم وبناء ونشر تطبيقات iOS وأندرويد والويب وأجهزة نقاط البيع باستخدام Flutter و Dart. أطلقت 10 تطبيقات إنتاجية على Google Play و Apple App Store ومتجر Sunmi POS بإجمالي يتجاوز 102,000 عملية تحميل في السعودية وليبيا (إضافةً إلى تطبيق عقاري مكتمل من 30 وحدة قيد النشر)، مع توظيف منضبط لسير العمل الهندسي المعزّز بالذكاء الاصطناعي لتسليم الجسور الأصلية والمنظومات المؤسسية المتكاملة.",
    "about.strengths": "الركائز الهندسية الأساسية",
    "about.s1.title": "معمارية Flutter قابلة للتوسّع",
    "about.s1.desc": "تطبيق Clean Architecture ومبادئ SOLID و MVVM وتعدد البيئات (Flavors) والتعريب الكامل وتقويم أم القرى الهجري.",
    "about.s2.title": "إدارة حالة موثوقة وحقن تبعيات معياري",
    "about.s2.desc": "تصميم قواعد كود معيارية قابلة للتوسع بـ Riverpod 3 و Bloc/Cubit و Provider و GetX و Freezed و fpdart و get_it/Injectable.",
    "about.s3.title": "أمن الجوّال والمزامنة السحابية",
    "about.s3.desc": "التشفير المحلي AES-256-GCM، ربط شهادات SSL، المصادقة البيومترية، App Check (Play Integrity / App Attest)، و Firestore و Drift/SQLite.",
    "about.s4.title": "التقنية المالية وأجهزة POS والاتصال الفوري",
    "about.s4.desc": "بوابات الدفع المتعددة، الطباعة الحرارية عبر dart:ui Canvas لأجهزة Sunmi POS، و SignalR و Socket.IO و WebSockets و Pushy MQTT و Agora.",
    "about.s5.title": "تكامل الذكاء الاصطناعي والتسليم المعزّز",
    "about.s5.desc": "دمج Gemini API ووكلاء المكالمات Retell AI ومسح الجوازات بـ ML Kit OCR داخل تطبيقات Flutter، مع تسليم منظّم عبر AI-Augmented Workflows للجسور الأصلية (Swift/Kotlin) ومنظومات ASP.NET Core 10 ولوحات Angular والاختبارات المؤتمتة.",

    // Experience
    "exp.eyebrow": "المسيرة المهنية",
    "exp.title": "الخبرات العملية",
    "exp.subtitle": "قيادة معمارية وتطوير تطبيقات Flutter عبر قطاعات الأعمال، التقنية المالية، نقاط البيع، التأمين، والتعليم.",
    "exp.role.mic_current": "مهندس Flutter أول",
    "exp.date.mic_current": "أكتوبر 2025 – الحالي · حضوري",
    "exp.company.mic_current": "شركة الذكاء الإداري (MIC) · الرياض، المملكة العربية السعودية",
    "exp.desc.mic_current": "عدتُ للانضمام إلى شركة الذكاء الإداري (MIC) لقيادة معمارية تطبيقات الجوّال بـ Flutter (Riverpod 3, Clean Architecture) وتكامل الأنظمة المؤسسية عبر REST/OData — شمل إعادة بناء O-Anywhere مع جسر الحضور الجغرافي في الخلفية، وإطلاق AppKey والسكرتير المنزلي ومنسّق (iOS و Android و Web Wasm)، وبناء تطبيق Proplink العقاري (30 وحدة)، إلى جانب توجيه سير عمل الهندسة المعزّزة بالذكاء الاصطناعي لتسليم 4 منظومات مؤسسية بـ ASP.NET Core 10.",
    "exp.role.becom": "مهندس Flutter",
    "exp.date.becom": "مارس 2025 – الحالي · حضوري (مارس–سبتمبر 2025) | جزئي عن بُعد (سبتمبر 2025–الحالي)",
    "exp.company.becom": "شركة بِكُمْ (Becom) · طرابلس، ليبيا",
    "exp.desc.becom": "شركة تقنية مالية تقدّم حلول الدفع الرقمي والتأمين ونقاط البيع. تطوير وصيانة تطبيقات Flutter على أندرويد و iOS وأجهزة Sunmi POS بمعمارية نظيفة، 6 بوابات دفع، مسح الجوازات على الجهاز بـ ML Kit OCR، و26 حزمة اختبارات مؤتمتة، وربط شهادات SSL، و App Check، والطباعة الحرارية.",
    "exp.role.ebtekar": "مهندس Flutter",
    "exp.date.ebtekar": "أغسطس 2023 – ديسمبر 2024",
    "exp.company.ebtekar": "شركة ابتكار لنظم المعلومات (EISC) · طرابلس، ليبيا",
    "exp.desc.ebtekar": "شركة تقنية متكاملة لتطوير الحلول الرقمية وتطبيقات الجوّال. قيادة معمارية وإطلاق تطبيقات أندرويد و iOS إنتاجية شملت الفصول التفاعلية بالبث المباشر عبر Agora ومنصة الطقس والملاحة البحرية.",
    "exp.role.mic": "مهندس Flutter",
    "exp.date.mic": "نوفمبر 2019 – مارس 2022",
    "exp.company.mic": "شركة الذكاء الإداري (MIC) · الرياض، المملكة العربية السعودية",
    "exp.desc.mic": "تطوير تطبيقات الجوّال بـ Flutter وربطها مع واجهات REST APIs المبنية بـ ASP.NET Core لخدمة 3+ من كبرى شركات العقارات في السعودية، شمل تأسيس النسخة الأولى من تطبيق O-Anywhere وتكامل إشعارات سير العمل (Push, WhatsApp, SMS) ومواءمة جداول الفوترة الهجرية والميلادية.",
    "exp.tag.backend": "تكامل الأنظمة المؤسسية REST",
    "exp.tag.aiSystems": "منظومات معزّزة بالذكاء الاصطناعي (4)",

    // Projects
    "proj.eyebrow": "أعمال إنتاجية موثّقة",
    "proj.title": "التطبيقات المنشورة المميزة",
    "proj.subtitle": "10 تطبيقات إنتاجية منشورة على متاجر Apple App Store و Google Play و Sunmi POS.",
    "proj.filterLabel": "تصفية التطبيقات حسب القطاع",
    "proj.filter.all": "الكل (10)",
    "proj.filter.enterprise": "الأنظمة المؤسسية والذكاء الاصطناعي (4)",
    "proj.filter.fintech": "التقنية المالية ونقاط البيع (3)",
    "proj.filter.insurtech": "التأمين الرقمي (1)",
    "proj.filter.consumer": "التعليم وتطبيقات الأفراد (2)",
    "proj.showing": "عرض {count} من أصل 10 تطبيقات منشورة",
    "proj.caseStudyBtn": "التفاصيل المعمارية",
    "proj.modalClose": "إغلاق",
    "proj.modalHighlights": "أبرز القرارات الهندسية والمعمارية",
    "proj.modalStack": "التقنيات المستخدمة",
    "proj.modalStores": "روابط المتاجر الرسمية",

    // Open-Source SDK Spotlight (formio_kit)
    "proj.formiokit.badge": "حزمة Flutter مفتوحة المصدر · Apache-2.0",
    "proj.formiokit.score": "160 / 160 على pub.dev",
    "proj.formiokit.title": "formio_kit — محرك وحزمة نماذج Form.io الديناميكية و JSONLogic لـ Flutter",
    "proj.formiokit.platforms": "pub.dev (160/160) · Android · iOS · WebAssembly · macOS · Windows · Linux",
    "proj.formiokit.summary": "حزمة مفتوحة المصدر منشورة على pub.dev بالعلامة الكاملة (160/160) لعرض نماذج Form.io الديناميكية والـ Wizard متعدد الخطوات بلغة Pure Dart بالكامل بدون WebView أو ثنائيات C/QuickJS، مع مقيم JSONLogic و AST JavaScript/moment، وحسابات مالية دقيقة عبر FormioDecimal (BigInt للريال السعودي والدينار الليبي)، وتوثيق 100% Dartdoc و80 اختباراً مؤتمتاً، ومختبرة فعلياً على أكثر من 210 قوالب مؤسسية حية.",

    // Project Card Summaries
    "proj.oanywhere.badge": "MIC · أنظمة العمل المؤسسية",
    "proj.oanywhere.title": "O-Anywhere",
    "proj.oanywhere.platforms": "iOS · Android",
    "proj.oanywhere.summary": "إعادة تصميم وبناء شامل لتطبيق إدارة سير العمل المؤسسي بـ Flutter (Riverpod 3, Clean Architecture) مع محرك Form.io أصلي في Flutter (formio_kit لأكثر من 210 قوالب)، وجسر حضور جغرافي في الخلفية بمساندة الذكاء الاصطناعي (Kotlin/Swift)، والمصادقة البيومترية، وتكامل OData المؤسسي.",

    "proj.appkey.badge": "MIC · الأمن السيبراني والتعبئة الذكية",
    "proj.appkey.title": "مفتاح التطبيقات (AppKey)",
    "proj.appkey.platforms": "iOS · Android · تطبيقات مساندة للويب والمتصفح",
    "proj.appkey.summary": "خزنة هوية مشفّرة محليًا بـ AES-256-GCM مبنية بـ Flutter (Riverpod 3, fpdart) مع تصنيف الحقول عبر Gemini API، ومتكاملة عبر سير عمل معزّز بالذكاء الاصطناعي مع جسور التعبئة التلقائية في iOS/Android وخدمات مزامنة ASP.NET Core.",

    "proj.homesecretary.badge": "MIC · الذكاء الاصطناعي الصوتي والجدولة",
    "proj.homesecretary.title": "السكرتير المنزلي",
    "proj.homesecretary.platforms": "iOS · Android",
    "proj.homesecretary.summary": "تطبيق جوّال للمكالمات الصوتية الذكية وجدولة المهام مبني بـ Flutter (Riverpod 3، محرك إملاء صوتي عربي ar-SA، تتبع مكالمات لحظي عبر SignalR، وتقويم أم القرى)، متكامل مع خدمات ASP.NET Core المساندة و Retell AI و Gemini NLP.",

    "proj.munasiq.badge": "MIC · الحوسبة السحابية والتعاون",
    "proj.munasiq.title": "منسّق",
    "proj.munasiq.platforms": "iOS · Android · Web",
    "proj.munasiq.summary": "منصة تقويم مشترك وجدولة جماعية منشورة على iOS وأندرويد و Flutter Web (Wasm + Firebase Hosting) بـ Riverpod 3 و Firestore WriteBatches و Drift/SQLite (sql-wasm) ومصادقة OTP عبر Firebase Secret Manager وتقويم أم القرى.",

    "proj.albaraka.badge": "بِكُمْ · التأمين الرقمي",
    "proj.albaraka.title": "البركة للتأمين",
    "proj.albaraka.platforms": "iOS · Android",
    "proj.albaraka.summary": "تطبيق تأمين متعدد الوثائق (Bloc/Cubit, Clean Architecture) قمت فيه ببناء وحدتَي المطالبات والمحفظة بالكامل، وماسح الجوازات الذكي على الجهاز (ML Kit MRZ/VIZ OCR)، وتوحيد تدفقات 6 قنوات دفع ليبية، مع المساهمة في وثائق المركبات والبحري والسفر وحماية FFI.",

    "proj.sanad.badge": "بِكُمْ · تطبيق مالي شامل",
    "proj.sanad.title": "سند (Sanad Customer)",
    "proj.sanad.platforms": "iOS · Android",
    "proj.sanad.summary": "تطبيق خدمات مالية ورقمية شامل (Super-App بـ 26 وحدة Riverpod 3) يجمع القسائم الرقمية، شرائح eSIM، تذاكر الفعاليات QR، التأمين المدمج، شحن الكهرباء GECOL، مرتجعات المبيعات، التحقق من الجلسات، و6 بوابات دفع (بما فيها يسر باي) مع 19 حزمة اختبارات مؤتمتة.",

    "proj.merchant.badge": "بِكُمْ · نقاط البيع والتجار",
    "proj.merchant.title": "سند التاجر",
    "proj.merchant.platforms": "iOS · Android · Sunmi POS",
    "proj.merchant.summary": "منصة تجار وموزعين من 23 وحدة برمجية (store/pos) تشمل هرمية الموزعين الفرعيين، دفاتر الرصيد المسبق والمديونية والأرباح، تحويل ونقل الأرباح، طلبات شحن LYPAY و5 قنوات دفع، محرك طباعة حرارية عبر dart:ui Canvas لأجهزة Sunmi POS، ومزامنة Socket.IO و Pushy MQTT و7 حزم اختبارات.",

    "proj.sanadagent.badge": "بِكُمْ · عمليات الفعاليات",
    "proj.sanadagent.title": "سند العميل (Sanad Agent)",
    "proj.sanadagent.platforms": "iOS · Android",
    "proj.sanadagent.summary": "تطبيق التحقق من تذاكر الفعاليات عند البوابات يطبّق آلة حالة من خطوتين (فحص التذكرة ثم تأكيد الدخول) لمنع إحراق التذاكر بالخطأ، مع حراس دورة حياة الكاميرا والإدخال اليدوي وربط شهادات SSL متعدد البيئات وحماية الخصوصية على iOS.",

    "proj.lingo.badge": "ابتكار · التعليم التفاعلي",
    "proj.lingo.title": "لينقو (Lingo)",
    "proj.lingo.platforms": "iOS · Android",
    "proj.lingo.summary": "منصة تعليمية لبث الفصول التفاعلية المباشرة صوتًا وصورة عبر Agora Interactive Live Streaming مع تفاعل لحظي عبر Laravel WebSockets وتشغيل المحتوى المسجّل.",

    "proj.shin.badge": "ابتكار · الطقس والملاحة البحرية",
    "proj.shin.title": "شن الجو",
    "proj.shin.platforms": "iOS · Android",
    "proj.shin.summary": "تطبيق طقس وملاحة بحرية محلي يغطي الأحوال الجوية الفورية وحالة البحر وتخطيط الرحلات والمواسم الزراعية، مصمم بمعمارية Riverpod و Dio و GoRouter.",

    // Pre-Launch & AI-Augmented Engineering Systems Subsection
    "proj.extra.title": "تطبيقات ما قبل الإطلاق ومنظومات الهندسة المعزّزة بالذكاء الاصطناعي",
    "proj.extra.subtitle": "مشاريع مؤسسية إضافية منجزة في شركة MIC — مع التمييز الصريح بين تطبيقات Flutter المبنية يدوياً والمنظومات المتكاملة المُنجَزة عبر سير عمل الهندسة المعزّزة بالذكاء الاصطناعي.",

    "proj.proplink.badge": "MIC · عقارات · قيد النشر",
    "proj.proplink.title": "بروبلينك (Proplink)",
    "proj.proplink.platforms": "iOS · Android (Flutter — 30 وحدة)",
    "proj.proplink.summary": "تطبيق سوق عقاري مبني يدوياً بـ Flutter من 30 وحدة برمجية (Riverpod 3, GoRouter, fpdart, Clean Architecture) يشمل البحث والفلترة، الجولات الافتراضية، الوسطاء ورخصة المالك، الحجوزات، المحادثات، الدفع، والتوطين الكامل EN/AR.",

    "proj.designcreator.badge": "MIC · سير عمل AI-Augmented · يعمل بالإنتاج",
    "proj.designcreator.title": "استوديو التصميم (DesignCreator)",
    "proj.designcreator.platforms": "ASP.NET Core 10 · استوديو ويب (Zero-DB)",
    "proj.designcreator.summary": "استوديو تصميم بطاقات عديم قاعدة البيانات مُنجَز عبر سير عمل الهندسة المعزّزة بالذكاء الاصطناعي مع محرك Blueprint v2 و Playwright وعزل خلفيات محلي عبر BiRefNet ONNX WASM وتصدير Vector/CMYK PDF و32 اختباراً مؤتمتاً.",

    "proj.leaseradar.badge": "MIC · سير عمل AI-Augmented · مربوط",
    "proj.leaseradar.title": "رصد فرص الإيجار (LeaseRadar)",
    "proj.leaseradar.platforms": "ASP.NET Core 10 · SQL Server API",
    "proj.leaseradar.summary": "واجهة برمجية نظيفة قابلة للدمج مربوطة مع O-Anywhere لرصد 942 فرصة استئجار عقاري في السعودية مع مزامنة يومية مقاومة لانزلاق الصفحات و Swagger و ETag و Rate Limiting و20 اختباراً مؤتمتاً.",

    "proj.marketintel.badge": "MIC · سير عمل AI-Augmented · مؤسسي",
    "proj.marketintel.title": "منصة ذكاء السوق والتسعير",
    "proj.marketintel.platforms": "ASP.NET Core 10 · Angular 22 · SQL Server",
    "proj.marketintel.summary": "منصة ذكاء سوق ومقارنة أسعار تجزئة عربية بالكامل (RTL) مُنجَزة وفق Clean Architecture بـ ASP.NET Core 10 و SQL Server 2022 و Angular 22 Signals وتكامل Gemini و171 اختبار xUnit مؤتمت.",

    "proj.xstudio.badge": "MIC · سير عمل AI-Augmented · Zero-DB-Server",
    "proj.xstudio.title": "استوديو إدارة حسابات X التنفيذية",
    "proj.xstudio.platforms": "ASP.NET Core 10 · SQLite WAL · X API v2",
    "proj.xstudio.summary": "منصة نشر وجدولة وسلاسل وتحليلات عبر Official X API v2 بقاعدة SQLite WAL مدمجة مع OAuth 2.0 PKCE وتشفير توكنات AES-256-GCM وسلاسل قابلة للاستئناف ورفع وسائط Zero-LOH وصلاحيات RBAC و8 اختبارات.",

    // Store & Status Labels
    "store.apple": "App Store",
    "store.google": "Google Play",
    "store.pos": "متجر Sunmi POS",
    "store.web": "الرابط المباشر",
    "store.pubdev": "pub.dev (160/160)",
    "store.github": "مستودع GitHub",
    "store.wasmDemo": "التجربة الحية (WASM)",
    "status.liveProd": "يعمل في الإنتاج",
    "status.prelaunch": "مكتمل — قيد النشر",
    "status.aiWorkflow": "سير عمل AI-Augmented",
    "status.integratedOa": "مربوط مع O-Anywhere",

    // Skills
    "skills.eyebrow": "القدرات التقنية",
    "skills.title": "المهارات والمنظومة التقنية",
    "skills.subtitle": "إتقان يدوي عميق لـ Flutter و Dart مقترن بسير عمل منضبط للهندسة المعزّزة بالذكاء الاصطناعي للجسور الأصلية والمنظومات الخلفية.",
    "skills.cat.languages": "أساسيات الجوّال وبناء الواجهات",
    "skills.cat.frameworks": "التكامل والمنظومات المساندة (AI-Augmented)",
    "skills.cat.state": "إدارة الحالة وحقن التبعيات",
    "skills.cat.arch": "المعمارية والمبادئ الهندسية",
    "skills.cat.security": "أمن الجوّال والمصادقة",
    "skills.cat.tools": "السحابة وقواعد البيانات والشبكات",
    "skills.cat.integrations": "الأجهزة وبوابات الدفع والاتصال الفوري",
    "skills.cat.ai": "تكامل منتجات الذكاء الاصطناعي",
    "skills.oop": "البرمجة والتصميم كائني التوجه (OOP/OOD)",
    "skills.solid": "مبادئ SOLID",
    "skills.patterns": "أنماط التصميم (Design Patterns)",
    "skills.cleanArch": "العمارة النظيفة (Clean Architecture)",
    "skills.cleanCode": "الكود النظيف و MVVM",
    "skills.e2ee": "تشفير محلي طرفي (AES-256-GCM)",
    "skills.autofill": "جسور الحضور الجغرافي والتعبئة التلقائية",
    "skills.ffi": "تكامل Dart FFI",
    "skills.ssl": "ربط شهادات SSL و App Attest",
    "skills.ndk": "المصادقة البيومترية (Keychain / Keystore)",
    "skills.payment": "تكامل بوابات الدفع المتعددة",
    "skills.pos": "الطباعة الحرارية لأجهزة Sunmi POS",
    "skills.realtime": "SignalR و Socket.IO و WebSockets",
    "skills.l10n": "التعريب وتقويم أم القرى الهجري",
    "skills.prompt": "مخرجات النماذج المهيكلة وهندسة الأوامر",

    // Education & Languages
    "edu.eyebrow": "التأهيل الأكاديمي",
    "edu.title": "التعليم واللغات",
    "edu.master.degree": "ماجستير تقنية المعلومات",
    "edu.master.date": "أكتوبر 2018",
    "edu.master.school": "جامعة العلوم والتقانة · أم درمان، السودان",
    "edu.master.desc": "رسالة الماجستير في تنقيب البيانات الاقتصادية، شملت جمع ومعالجة وتصنيف توجهات الرأي العام حول الاقتصاد السوداني باستخدام RapidMiner Studio.",
    "edu.bachelor.degree": "بكالوريوس علوم الحاسب",
    "edu.bachelor.date": "أكتوبر 2015",
    "edu.bachelor.school": "جامعة العلوم والتقانة · أم درمان، السودان",
    "edu.bachelor.desc": "مشروع التخرج: تطوير تطبيق أندرويد أصلي بلغة Java لإجراء مكالمات صوتية مشفرة مباشرة بين الأجهزة عبر تقنية Wi-Fi Direct.",
    "edu.langsTitle": "اللغات",
    "contact.lang.ar.name": "اللغة العربية",
    "contact.lang.ar.level": "اللغة الأم",
    "contact.lang.en.name": "اللغة الإنجليزية",
    "contact.lang.en.level": "كفاءة عمل محدودة (قراءة وكتابة تقنية)",

    // Contact & Footer
    "contact.eyebrow": "قنوات التواصل المباشر",
    "contact.title": "لنبني معًا منتجًا يُعتمد عليه",
    "contact.subtitle": "متاح للفرص القيادية في هندسة Flutter ومعمارية تطبيقات الجوّال والاستشارات التقنية.",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.copyBtn": "نسخ",
    "contact.copied": "تم نسخ البريد الإلكتروني",
    "contact.phoneLabel": "الهاتف وواتساب",
    "contact.linkedinLabel": "الشبكة المهنية",
    "contact.githubLabel": "المستودعات البرمجية",
    "contact.cvPdf": "تحميل السيرة الذاتية (PDF)",
    "contact.cvDocx": "تحميل السيرة الذاتية (DOCX)",
    "contact.copyright": "© 2026 ناجي عزالدين. صُمّم وبُني بأحدث معايير الويب القياسية وبخط Cairo.",
    "contact.references": "المراجع متاحة عند الطلب."
  }
};

/* ── Detailed Project Case Studies (Zero Truncation) ────────── */
const projectCaseStudies = {
  formiokit: {
    pubdev: "https://pub.dev/packages/formio_kit",
    web: "https://najiezzeldien.github.io/formio_kit/",
    webLabelKey: "store.wasmDemo",
    github: "https://github.com/najiezzeldien/formio_kit",
    pos: false,
    stack: [
      "Flutter & Pure Dart (All 6 Platforms)",
      "WebAssembly (--wasm) & Android 15/16 16KB Safe",
      "O(1) Granular ValueNotifier Engine",
      "Pure-Dart JSONLogic & Bounded AST JS/moment",
      "FormioDecimal (BigInt SAR ZATCA & LYD)",
      "Universal Backend Contracts & HTTP 422 Mapping",
      "160/160 pub.dev · 100% Dartdoc · 80 Tests"
    ],
    en: {
      title: "formio_kit — Official Open-Source Form.io SDK for Flutter",
      org: "Open-Source Package on pub.dev · Apache-2.0 License",
      role: "Package Author & Principal Architect (AI-Augmented Engineering & Verification)",
      overview: "Architected, tested, and published an enterprise-grade, design-system-agnostic Form.io dynamic form renderer, multi-step wizard, expression engine, and zero-latency submission viewer for Flutter—achieving a perfect 160/160 score on pub.dev and powering 210+ real production schemas.",
      highlights: [
        "100% Pure Dart Across All 6 Platforms & WebAssembly: Eliminated heavy WebViews and native QuickJS C binaries (preventing Android 15/16 16KB ELF page-size crashes and enabling full Flutter Web --wasm compilation) via a pure-Dart JSONLogic evaluator and AST-cached JavaScript/moment(...) interpreter.",
        "O(1) Per-Node Reactivity & FinTech BigInt Precision: Engineered Map.identity() per-node isolation (handling duplicate Form.io keys cleanly without GlobalKey/FocusNode collisions), virtualized SliverList forms, lazyLoad cascading remote selects, and exact FormioDecimal arithmetic (2-decimal SAR ZATCA AwayFromZero, 3-decimal LYD truncation, and AR/EN Tafqeet).",
        "Transport-Agnostic Universal Backend Fit & 160/160 Quality Gate: Supports FormioNetworkAdapter/FormioFileAdapter without forcing dio or http, FormioDecimalSerialization (exactString, numbersOnly, jsonNumber), HTTP 422 server field-error injection with auto-scroll, persistent modes, async double-submit locking, 100% Dartdoc (617/617 symbols), and 80 automated tests across VM, JS, and WASM."
      ]
    },
    ar: {
      title: "formio_kit — الحزمة الرسمية مفتوحة المصدر لنماذج Form.io في Flutter",
      org: "حزمة مفتوحة المصدر على pub.dev · رخصة Apache-2.0",
      role: "مؤلف ومصمم المعمارية الرئيسي (مع تسريع هندسي وتحقق مؤتمت بمساندة الذكاء الاصطناعي)",
      overview: "تصميم وبناء ونشر حزمة Flutter مؤسسية مستقلة عن أنظمة التصميم لعرض نماذج Form.io الديناميكية، والـ Wizard متعدد الخطوات، ومقيم القواعد المنطقية، وعارض البيانات الفوري — محققة العلامة الكاملة 160/160 على pub.dev ومختبرة في الإنتاج الفعلي على أكثر من 210 قوالب مؤسسية.",
      highlights: [
        "مبنية بلغة Pure Dart بالكامل عبر المنصات الست و WebAssembly: الاستغناء الجذري عن WebView وعن مكتبات C/QuickJS الأصلية (مما ينهي مشاكل محاذاة صفحات الذاكرة 16KB في Android 15/16 ويدعم ترجمة Flutter Web --wasm بالكامل) عبر مقيم JSONLogic ومفسر AST لتعابير JavaScript ودوال moment(...).",
        "تحديثات موضعية بتعقيد O(1) ودقة مالية بـ BigInt: عزل هوية كل عقدة عبر Map.identity() لمعالجة تكرار مفاتيح Form.io دون تصادم GlobalKey أو FocusNode، مع قوائم SliverList الافتراضية، والتحميل الكسول للقوائم المترابطة، وحسابات FormioDecimal العشرية الدقيقة (تقريب ZATCA للريال السعودي وقطع 3 خانات للدينار الليبي والتفقيط العربي/الإنجليزي).",
        "توافق شامل مع كافة الخوادم وبوابة جودة 160/160: استقلالية تامة عن طبقة الشبكة مع أوضاع تسلسل الأرقام العشرية، وحقن أخطاء السيرفر (HTTP 422) مع التمرير التلقائي لأول حقل خاطئ، وقفل منع الإرسال المزدوج، وتوثيق 100% لجميع الرموز البرمجية (617/617) مع 80 اختباراً مؤتمتاً."
      ]
    }
  },

  oanywhere: {
    apple: "https://apps.apple.com/sa/app/o-anywhere/id1599979909?l=ar",
    google: "https://play.google.com/store/apps/details?id=com.mic.anyware",
    pos: false,
    stack: [
      "Flutter",
      "Riverpod 3",
      "Clean Architecture",
      "Native Form.io Engine (formio_kit)",
      "Dio & OData REST APIs",
      "Biometric Auth",
      "Geofencing Platform Bridge (AI-Assisted)",
      "ASP.NET C# Integrations"
    ],
    en: {
      title: "O-Anywhere — Enterprise Workflow Platform",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Lead Flutter Architecture & Ground-Up UI/UX Rebuild",
      overview: "Redesigned and re-architected MIC's flagship internal operations and multi-tenant workflow mobile client from the ground up using Flutter (Riverpod 3, GoRouter, Freezed, Feature-First Clean Architecture), integrating seamlessly with MIC's enterprise OData backend.",
      highlights: [
        "Native Flutter Form.io Engine (210+ Production Templates): Replaced the legacy JS WebView with a native Flutter formio_kit rendering engine featuring O(1) field reactivity, JSONLogic rules, FormioDecimal financial calculations, cached schema EN/AR localization, a unified attachment/PDF viewer, and comprehensive integration tests.",
        "AI-Assisted Background Geofencing Bridge: Integrated an Android/iOS background attendance monitoring bridge (Kotlin/Swift platform channels) featuring geofence zone classification, coarse cellular-jump filtering, push-wake triggers, and encrypted local token persistence.",
        "Enterprise Approvals, Biometrics & Supporting Backend Bridges: Engineered multi-tier HR, finance, and operational approval pipelines with custom Dio tenant/OData interceptors, FaceID/Fingerprint login, PDF request printing/export, and supporting ASP.NET C# integrations for Retell AI and LeaseRadar."
      ]
    },
    ar: {
      title: "O-Anywhere — منصة إدارة سير العمل المؤسسي",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "قيادة معمارية Flutter وإعادة تصميم وبناء التطبيق من الصفر",
      overview: "قمت بإعادة تصميم وبناء تطبيق العمليات المؤسسية متعدد المستأجرين الخاص بشركة MIC بالكامل من الصفر باستخدام Flutter (Riverpod 3, GoRouter, Freezed, Clean Architecture) وربطه بالواجهة الخلفية المؤسسية عبر OData.",
      highlights: [
        "محرك Form.io أصلي في Flutter (أكثر من 210 قوالب إنتاجية): استبدال محرك WebView القديم بالكامل بمحرك formio_kit أصلي يدعم تفاعل الحقول بتعقيد O(1)، وقواعد JSONLogic، وحسابات FormioDecimal المالية الدقيقة، وترجمة مخططات النماذج مع التخزين المؤقت، وعارض مرفقات/PDF موحّد، واختبارات تكامل شاملة.",
        "جسر الحضور الجغرافي في الخلفية (AI-Assisted): دمج جسر تتبع حضور جغرافي على Android و iOS عبر قنوات المنصات (Kotlin/Swift) مع تصنيف النطاقات الجغرافية وتصفية قفزات الأبراج الخلوية وإيقاظ الخلفية عبر Push وتشفير التوكن محلياً.",
        "الاعتمادات والمصادقة البيومترية والربط الخلفي: هندسة مسارات اعتماد الموارد البشرية والمالية والعمليات عبر معترضات Dio/OData، تسجيل الدخول بالبصمة/FaceID، طباعة وتصدير الطلبات بصيغة PDF، ومساهمات ربط في باك إند ASP.NET C# لكل من Retell AI و LeaseRadar."
      ]
    }
  },

  appkey: {
    apple: "https://apps.apple.com/us/app/appkey/id6827119695",
    google: "https://play.google.com/store/apps/details?id=com.mic.appkey",
    pos: false,
    stack: [
      "Flutter (Riverpod 3, Freezed, fpdart)",
      "Client-Side AES-256-GCM E2EE",
      "Biometric Unlock",
      "Google Gemini API",
      "iOS & Android Autofill Bridges (AI-Assisted)",
      "ASP.NET Core Sync API Integration"
    ],
    en: {
      title: "AppKey — Zero-Knowledge Identity Vault & Smart Autofill",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Lead Flutter Architect & AI-Augmented End-to-End Delivery",
      overview: "Architected the core Flutter zero-knowledge identity vault (Riverpod 3, Freezed, fpdart, Clean Architecture) and directed AI-augmented engineering workflows to deliver supporting native iOS/Android autofill extensions, ASP.NET Core sync APIs, and web/browser companions.",
      highlights: [
        "Flutter Vault & Client-Side E2EE: Designed the modular Flutter vault state machines, biometric unlock flows, client-side AES-256-GCM encryption, and FFI-backed secret protection so plaintext credentials remain on the user's device.",
        "Smart Form Mapping with Gemini API: Integrated Google Gemini API with local secret redaction and deterministic fallbacks to classify web and mobile form schemas for accurate Arabic and English profile autofill.",
        "AI-Augmented Cross-Surface Integration: Leveraged AI-assisted workflows to build, review, and integrate native iOS Credential Provider (Swift) and Android Autofill/IME bridges (Kotlin) alongside ASP.NET Core sync endpoints."
      ]
    },
    ar: {
      title: "مفتاح التطبيقات (AppKey) — خزنة هوية مشفّرة وتعبئة ذكية",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "معماري تطبيق Flutter الرئيسي والتسليم المتكامل المعزّز بالذكاء الاصطناعي",
      overview: "تصميم وهندسة تطبيق الخزنة المشفّرة الأساسي بـ Flutter (Riverpod 3, Freezed, fpdart, Clean Architecture)، وتوجيه سير العمل المعزّز بالذكاء الاصطناعي لتسليم وربط جسور التعبئة التلقائية الأصلية في iOS/Android وخدمات المزامنة بـ ASP.NET Core والتطبيقات المرافقة.",
      highlights: [
        "خزنة Flutter والتشفير المحلي الطرفي: تصميم آلات الحالة المعيارية في Flutter، الفتح البيومتري، والتشفير المحلي بـ AES-256-GCM مع حماية الأسرار عبر FFI لضمان بقاء البيانات الحساسة مشفرة على جهاز المستخدم.",
        "تصنيف الحقول الذكي عبر Gemini API: ربط Google Gemini API مع تنقية البيانات الحساسة محليًا والبدائل الحتمية لفهم وتصنيف حقول النماذج بالعربية والإنجليزية.",
        "التكامل متعدد المنصات بمساندة الذكاء الاصطناعي: توظيف أدوات الهندسة المعزّزة بالذكاء الاصطناعي لبناء ومراجعة وربط امتدادات التعبئة التلقائية الأصلية (Swift / Kotlin) وواجهات المزامنة الخلفية بـ ASP.NET Core."
      ]
    }
  },

  homesecretary: {
    apple: "https://apps.apple.com/us/app/%D8%A7%D9%84%D8%B3%D9%83%D8%B1%D8%AA%D9%8A%D8%B1-%D8%A7%D9%84%D9%85%D9%86%D8%B2%D9%84%D9%8A/id6807824158",
    google: "https://play.google.com/store/apps/details?id=com.mic.home_secretary",
    pos: false,
    stack: [
      "Flutter (Riverpod 3, Freezed, fpdart)",
      "Cairo RTL/LTR Typography",
      "Arabic Streaming Dictation",
      "SignalR Realtime Tracking",
      "Retell AI Voice Agents",
      "Gemini NLP Scheduling",
      "ASP.NET Core Integration (AI-Assisted)"
    ],
    en: {
      title: "Home Secretary — AI Voice-Agent & Smart Scheduling Platform",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Lead Flutter Mobile Engineer & AI-Augmented Backend Integration",
      overview: "Designed and built the Flutter mobile client powering an Arabic AI voice secretary that places autonomous phone calls, tracks live conversations, and manages Hijri/Gregorian schedules—paired with AI-assisted ASP.NET Core backend orchestration.",
      highlights: [
        "Custom Arabic Dictation State Machine: Engineered a multi-run ar-SA streaming speech dictation flow in Flutter with watchdog timers, transient error recovery, and seamless transcript stitching over speech_to_text.",
        "Live SignalR Call Tracking & Hijri UX: Built real-time outbound/inbound call status streaming via SignalR, interactive post-call summaries, contact/group disambiguation, WhatsApp OTP auth, and Umm Al-Qura Hijri/Gregorian scheduling.",
        "AI Telephony & NLP Integration: Directed AI-assisted ASP.NET Core Web API services connecting the Flutter app to Retell AI autonomous phone agents and Google Gemini API natural-language date extraction."
      ]
    },
    ar: {
      title: "السكرتير المنزلي — وكيل مكالمات ذكي وجدولة مهام",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "مهندس تطبيق Flutter الرئيسي وتكامل الخدمات الذكية المساندة",
      overview: "تصميم وبناء تطبيق الجوّال بـ Flutter لمساعد صوتي ذكي يُجري مكالمات هاتفية عربية تلقائية نيابةً عن المستخدم ويتابع حالتها لحظيًا ويدير المواعيد بالهجري والميلادي، بالتكامل مع خدمات خلفية بـ ASP.NET Core مطوّرة بمساندة الذكاء الاصطناعي.",
      highlights: [
        "آلة حالة مخصّصة للإملاء الصوتي العربي: هندسة محرك إملاء صوتي متدفق للهجة السعودية (ar-SA) في Flutter مزوّد بمؤقتات مراقبة واستئناف تلقائي ودمج سلس للنصوص.",
        "تتبع المكالمات لحظيًا وتجربة التقويم الهجري: بناء تدفقات متابعة حالة المكالمات مباشرة عبر SignalR، ملخصات المكالمات التفاعلية، توثيق WhatsApp OTP، وجدولة المهام بتقويم أم القرى.",
        "تكامل المكالمات الذكية ومعالجة اللغة: توجيه وربط خدمات ASP.NET Core المساندة لربط التطبيق بمحرك المكالمات Retell AI واستخراج المواعيد لغويًا عبر Google Gemini API."
      ]
    }
  },

  munasiq: {
    apple: "https://apps.apple.com/us/app/منسق/id6758393913?l=ar",
    google: "https://play.google.com/store/apps/details?id=com.mic.sharedCalendar",
    pos: false,
    stack: [
      "Flutter (iOS, Android, Web Wasm)",
      "Riverpod 3",
      "Cloud Firestore & Firebase Hosting",
      "Firebase Cloud Functions & Secret Manager",
      "Drift / SQLite (sql-wasm)",
      "GoRouter Deep Links",
      "Umm Al-Qura Hijri Calendar",
      "FakeAsync Verification Tests"
    ],
    en: {
      title: "Munasiq — Cross-Platform Shared Calendar & Group Sync",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Lead Flutter & Firebase Cloud Architecture Engineer",
      overview: "Built a unified collaborative scheduling platform running across iOS, Android, and Flutter Web (Wasm + content hashing on Firebase Hosting) from a single codebase, tailored for families and teams coordinating across Umm Al-Qura Hijri and Gregorian calendars.",
      highlights: [
        "Offline-First Hybrid Persistence & Web Wasm: Combined Cloud Firestore atomic WriteBatches with conditional local Drift/SQLite caching (compiling to sql-wasm on Flutter Web), deployed with Wasm and content hashing on Firebase Hosting.",
        "Secret-Managed OTP & Auto-Join Deep Links: Migrated Cloud Functions secrets to Firebase Secret Manager for custom SMS OTP authentication issuing Firebase Custom Tokens, paired with unauthenticated `/join/:groupId` invite previews and post-auth auto-join restoration.",
        "Dual Calendar Engine & Automated Verification: Merged shared group events, native calendars (plus Web RFC 5545 `.ics` export), and Saudi public holidays via a memoized Umm Al-Qura engine verified with FakeAsync test suites."
      ]
    },
    ar: {
      title: "منسّق — منصة التقويم التشاركي وتنسيق المجموعات",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "مهندس رئيسي لتطبيق Flutter والبنية السحابية Firebase",
      overview: "بناء منصة جدولة تشاركية موحّدة تعمل على iOS وأندرويد و Flutter Web (Wasm مع content hashing على Firebase Hosting) من قاعدة كود واحدة، مصممة لتنسيق مواعيد العائلات وفرق العمل بالتقويمين الهجري (أم القرى) والميلادي.",
      highlights: [
        "تخزين هجين ودعم Web Wasm: الدمج بين العمليات الذرية Firestore WriteBatches وقاعدة بيانات Drift/SQLite المحلية (مع sql-wasm على الويب) ونشر نسخة الويب بـ Wasm و content hashing على Firebase Hosting.",
        "مصادقة OTP مؤمّنة وروابط انضمام تلقائية: ترحيل أسرار الدوال السحابية إلى Firebase Secret Manager لإصدار Firebase Custom Tokens عبر SMS OTP، مع معاينة فورية عبر `/join/:groupId` والانضمام التلقائي بعد الدخول.",
        "محرك تقويم مزدوج واختبارات مؤتمتة: دمج فعاليات المجموعات والتقويمات الأصلية (مع تصدير `.ics` على الويب) والعطل السعودية عبر محرك أم القرى المحسّن بـ Memoization مع اختبارات `FakeAsync`."
      ]
    }
  },

  albaraka: {
    apple: "https://apps.apple.com/us/app/البركة-للتأمين/id6755429999",
    google: "https://play.google.com/store/apps/details?id=ly.albaraka.insurancep",
    pos: false,
    stack: [
      "Flutter",
      "Bloc / Cubit & Dartz",
      "Layer-First Clean Architecture",
      "Claims & Wallet Modules",
      "Google ML Kit OCR (MRZ/VIZ)",
      "6 Libyan Payment Gateways",
      "PDF Policy Viewer & FFI Security"
    ],
    en: {
      title: "Albaraka Insurance — Digital InsurTech & Claims Platform",
      org: "Becom بِكُمْ Company · Tripoli, Libya",
      role: "Flutter Mobile Engineer (Core 3-Engineer Mobile Team)",
      overview: "Delivered key core modules within an 844-file Layer-First Clean Architecture (Bloc/Cubit, Dartz, get_it, GoRouter) mobile insurance platform enabling policyholders to quote, issue, pay for, and manage Vehicle, Orange Card, Marine, and Travel policies, submit claims, and view official PDF certificates.",
      highlights: [
        "End-to-End Claims & Wallet Ownership: Designed and implemented the complete Claims submission/tracking workflows and in-app digital Wallet architecture across presentation (Blocs/UI), domain, and data layers.",
        "On-Device ML Kit Passport Scanner: Built a real-time camera OCR pipeline parsing ICAO MRZ lines and VIZ passport fields locally on-device with Libyan city normalization to eliminate manual data entry errors.",
        "6-Gateway Payment Unification & Security: Integrated Libyana Pay and consolidated multi-gateway payment status verification across 6 rails (Sadad, Adfali, Tadawul, Yusor Pay, Libyana Pay, Wallet), alongside policy flow contributions, FFI secret protection, and iOS app-switcher privacy blur."
      ]
    },
    ar: {
      title: "البركة للتأمين — منصة التأمين الرقمي وإدارة المطالبات",
      org: "شركة بِكُمْ (Becom) · طرابلس، ليبيا",
      role: "مهندس تطبيقات Flutter (ضمن الفريق الأساسي للتطبيق)",
      overview: "تطوير وحدات جوهرية ضمن منصة تأمين رقمية متكاملة من 844 ملف برمجي بمعمارية Layer-First Clean Architecture (Bloc/Cubit, Dartz, get_it, GoRouter) لإصدار وإدارة وثائق المركبات والبطاقة البرتقالية والبحري والسفر ورفع المطالبات واستعراض شهادات PDF.",
      highlights: [
        "ملكية كاملة لوحدتَي المطالبات والمحفظة: تصميم وبناء مسارات تقديم ومتابعة المطالبات التأمينية والمنظومة المالية للمحفظة الرقمية بالكامل عبر طبقات العرض (Blocs/UI) والنطاق والبيانات.",
        "ماسح الجوازات الذكي على الجهاز: بناء خط معالجة كاميرا فوري باستخدام Google ML Kit لقراءة حقول MRZ و VIZ من جوازات السفر محليًا بدقة عالية دون إرسال الصور لخوادم خارجية.",
        "توحيد 6 بوابات دفع وأمان التطبيق: دمج ليبيانا باي وتوحيد التحقق من حالة الدفع عبر 6 قنوات (سداد، ادفعلي، تداول، يسر باي، ليبيانا باي، والمحفظة الرقمية)، إلى جانب المساهمة في مسارات الوثائق وحماية FFI وتمويه الخصوصية على iOS."
      ]
    }
  },

  sanad: {
    apple: "https://apps.apple.com/us/app/سنـد/id6749844909",
    google: "https://play.google.com/store/apps/details?id=ly.becom.sanadcustomers&hl=en",
    pos: false,
    stack: [
      "Flutter",
      "Riverpod 3 (26 Modules)",
      "Freezed & fpdart",
      "6 Payment Gateways (incl. Yusser Pay)",
      "Auth Session Architecture",
      "Play Integrity & App Attest",
      "19 Automated Test Suites"
    ],
    en: {
      title: "Sanad Customer — B2C FinTech & Digital Services Super-App",
      org: "Becom بِكُمْ Company · Tripoli, Libya",
      role: "Lead Contributor — Flutter Mobile Engineer",
      overview: "Architected and scaled a 26-module, 791-file B2C FinTech super-app serving consumers across Libya with instant digital vouchers, global eSIM provisioning, QR event ticketing, embedded insurance, GECOL utility top-ups, and sales returns.",
      highlights: [
        "Modular 26-Feature Super-App & Sales Returns: Structured independent feature modules under Riverpod 3 (Freezed, fpdart, GoRouter) covering telecom/gaming vouchers, international eSIMs, QR event passes, embedded insurance, GECOL electricity meters, and customer sales-return workflows.",
        "Idempotent 6-Gateway Checkout & Precision LYD Ledger: Integrated Yusser Pay alongside Moamalat, Sadad, T-Lync, Adfali, and Libyana Pay (6 gateways) under a unit-tested two-phase payment coordinator preventing double charges, paired with downward-truncated 3-decimal LYD balance formatting.",
        "Auth-Session Validation & 19 Automated Test Suites: Engineered centralized auth-session lifecycle validation, Firebase App Check (Play Integrity & App Attest), PIN/KYC/2FA security, SSL pinning, and 19 automated unit/widget test suites."
      ]
    },
    ar: {
      title: "سند (Sanad Customer) — تطبيق الخدمات المالية والرقمية الشامل",
      org: "شركة بِكُمْ (Becom) · طرابلس، ليبيا",
      role: "المساهم الهندسي الأول — مهندس تطبيقات Flutter",
      overview: "تطوير وتوسيع تطبيق Super-App مالي وخدمي يضم 26 وحدة برمجية مستقلة (791 ملف Dart) لخدمة الأفراد في القسائم الرقمية، الشرائح الدولية eSIM، تذاكر الفعاليات، التأمين المدمج، شحن الكهرباء، ومرتجعات المبيعات.",
      highlights: [
        "معمارية معيارية من 26 وحدة ومرتجعات المبيعات: تنظيم التطبيق بـ Riverpod 3 (Freezed, fpdart, GoRouter) ليشمل بطاقات الشحن والألعاب، شرائح eSIM، تذاكر الفعاليات QR، وثائق التأمين، عدادات الكهرباء (GECOL)، ومسارات مرتجعات المبيعات.",
        "منسق دفع محمي من التكرار عبر 6 بوابات ودقة الدينار الليبي: ربط بوابة يسر باي إلى جانب معاملات وسداد و T-Lync وادفعلي وليبيانا باي (6 بوابات) مع منسق دفع ثنائي المرحلة يمنع الخصم المزدوج، واقتطاع دقيق لرصيد المحفظة بـ 3 خانات عشرية (LYD) لمنع أخطاء التقريب.",
        "حوكمة جلسات المصادقة و19 حزمة اختبارات مؤتمتة: بناء معمارية مركزية للتحقق من صلاحية الجلسات، مع تفعيل Play Integrity و App Attest عبر Firebase App Check وتوثيق PIN/KYC/2FA وربط شهادات SSL و19 حزمة اختبارات برمجية."
      ]
    }
  },

  merchant: {
    apple: "https://apps.apple.com/us/app/سند-التاجر/id6770513889",
    google: "https://play.google.com/store/apps/details?id=ly.becom.sanadmerchantapp",
    pos: true,
    stack: [
      "Flutter Multi-Flavor (store/pos)",
      "Riverpod 3 (23 Modules)",
      "Sunmi POS (V2 / P2 / P3)",
      "dart:ui Canvas Thermal Engine",
      "Profit Transfers & LYPAY Top-Ups",
      "Socket.IO & Pushy MQTT (GMS-Free)",
      "SSL Pinning & 7 Test Suites"
    ],
    en: {
      title: "Sanad Merchant — B2B Reseller & Sunmi POS Platform",
      org: "Becom بِكُمْ Company · Tripoli, Libya",
      role: "Primary Architect — Flutter & POS Hardware Engineer",
      overview: "Architected and owned a 23-module, dual-flavor (`store` for smartphones and `pos` for dedicated Android POS terminals) B2B distribution and point-of-sale platform powering merchants, sub-resellers, and cashiers.",
      highlights: [
        "Custom RTL Bitmap Thermal Printing Engine: Built a `dart:ui` Canvas rasterizer rendering crisp Arabic RTL receipts, vouchers, and QR codes directly onto Sunmi V2/P2/P3 thermal printers (plus legacy Java POS bridge support).",
        "B2B Multi-Ledger, Profit Transfers & 5 Top-Up Rails: Implemented prepaid, credit/debt, and profit-commission ledgers, profit conversion and profit-balance transfer workflows, sub-reseller hierarchies, GECOL utility sales, and 5 top-up rails (Moamalat, T-Lync, Sadad, Adfali, and LYPAY bank-transfer requests).",
        "GMS-Free POS Reliability & Automated Tests: Integrated Pushy MQTT push delivery for Google-Play-less POS hardware, real-time Socket.IO dynamic-QR pairing, strict SHA-256 SSL certificate pinning, and 7 automated unit test suites."
      ]
    },
    ar: {
      title: "سند التاجر — منصة الموزعين وأجهزة نقاط البيع Sunmi POS",
      org: "شركة بِكُمْ (Becom) · طرابلس، ليبيا",
      role: "المعماري الرئيسي — مهندس Flutter وتكامل أجهزة POS",
      overview: "تصميم وتطوير منصة أعمال وتوزيع B2B من 23 وحدة برمجية تعمل ببيئتي تشغيل (`store` للهواتف الذكية و `pos` لأجهزة نقاط البيع) لتمكين التجار والموزعين الفرعيين من البيع الفوري وإدارة الحسابات.",
      highlights: [
        "محرك طباعة حرارية مخصص للعربية: هندسة محرك رسم نقطي عبر `dart:ui` Canvas لتوليد إيصالات عربية واضحة مع رموز QR وطباعتها مباشرة على أجهزة Sunmi V2/P2/P3 (مع دعم جسر Java للأجهزة القديمة).",
        "المحافظ المتعددة وتحويل ونقل الأرباح و5 قنوات شحن: تطوير دفاتر الرصيد المسبق والمديونية والأرباح، مسارات تحويل ونقل رصيد الأرباح، إدارة الموزعين الفرعيين، مبيعات الكهرباء (GECOL)، وطلبات التحويل المصرفي عبر LYPAY ضمن 5 قنوات شحن.",
        "تشغيل موثوق بدون خدمات جوجل واختبارات مؤتمتة: دمج إشعارات Pushy MQTT للعمل بكفاءة على أجهزة POS الخالية من خدمات جوجل، مع مزامنة فورية عبر Socket.IO وربط صارم لشهادات SSL و7 حزم اختبارات برمجية."
      ]
    }
  },

  sanadagent: {
    apple: "https://apps.apple.com/us/app/سند-العميل/id6761775476",
    google: "https://play.google.com/store/apps/details?id=ly.becom.sanadCompany",
    pos: false,
    stack: [
      "Flutter",
      "Riverpod 3 & GoRouter",
      "fpdart Functional Error Handling",
      "mobile_scanner",
      "Two-Step QR State Machine",
      "Multi-Env FlavorConfig SSL Pinning"
    ],
    en: {
      title: "Sanad Agent — Event Gate & Ticket Verification System",
      org: "Becom بِكُمْ Company · Tripoli, Libya",
      role: "Sole Flutter Architect & Engineer",
      overview: "Built a high-speed venue gate operations application restricted to authorized COMPANY-role staff for scanning, inspecting, and admitting event attendees under high-throughput crowd conditions.",
      highlights: [
        "Two-Step Validate-Then-Admit State Machine: Eliminated accidental ticket burns by separating non-destructive QR inspection (holder profile, seat tier, prior-scan status) from explicit gate admission confirmation.",
        "Resilient Camera & Venue UX: Engineered `WidgetsBindingObserver` camera lifecycle guards, duplicate-scan debouncing, instant manual ticket-code fallback for damaged screens, and force-update version enforcement.",
        "Multi-Environment Security & Functional Error Handling: Configured environment-scoped `FlavorConfig` SSL certificate pinning, iOS app-switcher privacy blur & runtime debugger checks, and explicit `fpdart` (`Either`) failure modeling."
      ]
    },
    ar: {
      title: "سند العميل (Sanad Agent) — نظام بوابات الفعاليات والتحقق من التذاكر",
      org: "شركة بِكُمْ (Becom) · طرابلس، ليبيا",
      role: "المهندس والمعماري الوحيد للتطبيق (Flutter)",
      overview: "تطوير تطبيق تشغيلي مخصص لفرق تنظيم الفعاليات وحسابات الشركات (`COMPANY`) لفحص التذاكر والتحكم في دخول الحضور بسرعة وموثوقية عالية عند البوابات.",
      highlights: [
        "آلة حالة من خطوتين لمنع إحراق التذاكر: فصل خطوة الفحص الاستعلامي لرمز QR (عرض بيانات الحامل والفئة وحالة الاستخدام) عن خطوة تأكيد الدخول الفعلي لمنع استهلاك التذاكر بالخطأ.",
        "إدارة ذكية للكاميرا وظروف الميدان: بناء حراس دورة حياة الكاميرا لمنع التجمد واستنزاف البطارية، منع المسح المزدوج، توفير إدخال يدوي فوري لرمز التذكرة، وآلية التحديث الإلزامي للإصدارات.",
        "تأمين متعدد البيئات ومعالجة وظيفية للأخطاء: تفعيل ربط شهادات SSL لكل بيئة عبر `FlavorConfig`، مع تمويه شاشة التطبيق وفحص سلامة التشغيل على iOS ومعالجة كافة الأخطاء وظيفيًا بـ `fpdart`."
      ]
    }
  },

  lingo: {
    apple: "https://apps.apple.com/us/app/lingo-%D9%84%D9%8A%D9%86%D9%82%D9%88/id1559887910",
    google: "https://play.google.com/store/apps/details?id=com.ebtekar.lingo",
    pos: false,
    stack: [
      "Flutter",
      "Agora Interactive Live Streaming",
      "Laravel WebSockets",
      "Video & Audio Playback",
      "RESTful APIs"
    ],
    en: {
      title: "Lingo — Live Interactive Classrooms & EdTech Platform",
      org: "Ebtekar Information Systems Company (EISC) · Tripoli, Libya",
      role: "Lead Flutter Mobile Engineer",
      overview: "Led the end-to-end mobile architecture and store delivery of an interactive language and academic learning platform combining real-time live streaming classrooms with on-demand coursework.",
      highlights: [
        "Low-Latency Live Classrooms: Integrated Agora Interactive Live Streaming SDK supporting real-time teacher/student audio-video broadcasting, role switching, and unstable-network recovery.",
        "Real-Time Classroom Signaling: Synchronized live chat, hand-raising, and session state transitions over Laravel WebSockets.",
        "On-Demand Media & Course Progression: Built structured curriculum browsing, recorded lesson playback, and student progress tracking across Android and iOS."
      ]
    },
    ar: {
      title: "لينقو (Lingo) — منصة التعليم التفاعلي والفصول المباشرة",
      org: "شركة ابتكار لنظم المعلومات (EISC) · طرابلس، ليبيا",
      role: "مهندس Flutter رئيسي",
      overview: "قيادة تصميم وتطوير وإطلاق تطبيق تعليمي تفاعلي يجمع بين الفصول الافتراضية المباشرة بالصوت والصورة والمناهج التعليمية المسجّلة على أندرويد و iOS.",
      highlights: [
        "بث مباشر منخفض التأخير: دمج حزمة Agora Interactive Live Streaming لدعم البث الصوتي والمرئي التفاعلي بين المعلم والطلاب مع التكيف التلقائي مع جودة الشبكة.",
        "تفاعل لحظي داخل الفصل: مزامنة المحادثات الفورية ورفع اليد وتحديثات الجلسة عبر Laravel WebSockets.",
        "تجربة تعلم متكاملة: بناء مشغل دروس مسجلة وتصفح مناهج منظم ومتابعة تقدم الطالب."
      ]
    }
  },

  shin: {
    apple: "https://apps.apple.com/us/app/%D8%B4%D9%86-%D8%A7%D9%84%D8%AC%D9%88/id6503896230?platform=iphone",
    google: "https://play.google.com/store/apps/details?id=com.ebtekar.shin_aljaw",
    pos: false,
    stack: [
      "Flutter",
      "Riverpod",
      "Dio HTTP Client",
      "GoRouter",
      "Geolocation & Weather APIs",
      "Arabic Cultural Localization"
    ],
    en: {
      title: "Shin Aljaw — Localized Weather, Marine & Agricultural Forecasting",
      org: "Ebtekar Information Systems Company (EISC) · Tripoli, Libya",
      role: "Lead Flutter Mobile Engineer",
      overview: "Designed and shipped a culturally localized meteorological and marine forecasting app tailored to Libyan cities, coastal fishermen, travelers, and farmers.",
      highlights: [
        "Marine & Coastal Intelligence: Delivered hourly wind speed/direction, wave height, visibility, and sea-state indicators for safe coastal navigation and trip planning.",
        "Seasonal & Agricultural Calendars: Modeled traditional regional weather seasons and agricultural guidance alongside multi-day meteorological forecasts.",
        "Clean Reactive Architecture: Built with Riverpod state management, Dio interceptors/caching, and declarative GoRouter navigation."
      ]
    },
    ar: {
      title: "شن الجو — تطبيق الطقس والملاحة البحرية والمواسم الزراعية",
      org: "شركة ابتكار لنظم المعلومات (EISC) · طرابلس، ليبيا",
      role: "مهندس Flutter رئيسي",
      overview: "تصميم وبناء وإطلاق تطبيق أرصاد جوية وملاحة بحرية بهوية محلية مخصصة للمدن الليبية والبحّارة والمسافرين والمزارعين.",
      highlights: [
        "بيانات الملاحة وحالة البحر: عرض تفصيلي لسرعة واتجاه الرياح وارتفاع الأمواج والرؤية الأفقية لدعم سلامة الرحلات البحرية والبرية.",
        "التقويم الزراعي والمواسم الشعبية: دمج المواسم المناخية والزراعية المحلية مع التوقعات الجوية الساعية والأسبوعية.",
        "معمارية نظيفة وسريعة الاستجابة: بناء التطبيق باستخدام Riverpod و Dio مع التخزين المؤقت والتوجيه التصريحي عبر GoRouter."
      ]
    }
  },

  proplink: {
    pos: false,
    statusKey: "status.prelaunch",
    stack: [
      "Flutter (iOS & Android)",
      "Riverpod 3 (30 Modules)",
      "GoRouter",
      "fpdart & Clean Architecture",
      "Virtual Tours & Bookings",
      "Owner License Verification",
      "Bilingual EN/AR ARB Localization"
    ],
    en: {
      title: "Proplink — Real Estate Marketplace (Pre-Launch)",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Lead Flutter Mobile Engineer (iOS & Android Client)",
      overview: "Engineered a complete 30-module Flutter mobile client for a Saudi real estate marketplace (iOS & Android), achieving clean static analysis and feature parity with the separate web team's frontend prior to store publication.",
      highlights: [
        "30-Module Feature-First Clean Architecture: Built independent Riverpod 3 + fpdart modules spanning property search/filtering, cities & districts, virtual tours, listing uploads, broker directory, bookings, messaging, payments, reviews, and favorites.",
        "Saudi Regulatory & Owner License Workflows: Implemented end-to-end owner license application, live license-number validation, and RBAC flows (Guest / User / Agent) with instant Riverpod state invalidation.",
        "Bilingual Localization & Native Security Hardening: Enforced full EN/AR ARB localization across all views alongside hardened secure storage and native memory/security configurations."
      ]
    },
    ar: {
      title: "بروبلينك (Proplink) — منصة السوق العقاري (قيد النشر)",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "مهندس تطبيق Flutter الرئيسي (تطبيق Android و iOS فقط)",
      overview: "هندسة وبناء تطبيق الجوّال الكامل بـ Flutter لمنصة سوق عقاري سعودي يضم 30 وحدة برمجية مستقلة على iOS و Android بمعمارية نظيفة وتطابق وظيفي مع نسخة الويب قبل الإطلاق الرسمي على المتاجر.",
      highlights: [
        "معمارية معيارية من 30 وحدة: بناء وحدات مستقلة بـ Riverpod 3 و fpdart تغطي البحث والفلترة المتقدمة للعقارات والمدن والأحياء، الجولات الافتراضية، إضافة الإعلانات، دليل الوسطاء، الحجوزات، المحادثات، الدفع، والتقييمات.",
        "مسارات رخصة المالك والصلاحيات: تنفيذ طلب رخصة المالك والتحقق اللحظي من رقم الرخصة ونظام صلاحيات RBAC (زائر / مستخدم / وسيط) مع تحديث تلقائي للحالة عبر Riverpod.",
        "توطين ثنائي اللغة وتحصين أمني أصلي: تعريب وترجمة كاملة عبر ملفات ARB للغتين العربية والإنجليزية مع تحصين التخزين الآمن وإعدادات الأمان الأصلية للمنصتين."
      ]
    }
  },

  designcreator: {
    pos: false,
    statusKey: "status.liveProd",
    stack: [
      "ASP.NET Core 10 (Zero-DB Stateless)",
      "Blueprint Engine v2",
      "Playwright Chromium",
      "Offline BiRefNet ONNX WASM",
      "Pure Vector & CMYK Print PDF",
      "Windows IIS / Plesk",
      "32 Automated Tests"
    ],
    en: {
      title: "DesignCreator — Zero-Database Card Design & Print Studio",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Architecture, Specifications, Verification & Production Deployment (AI-Augmented Workflow)",
      overview: "Delivered via structured AI-augmented engineering workflows: a live, zero-database stateless card studio and REST API generating PSD-faithful social and offset-print (CMYK) cards in production.",
      highlights: [
        "Declarative Blueprint Engine v2 & PSD Authoring: Dynamically renders editor forms from `template.json` definitions, supports browser-side `.psd` layer extraction (`ag-psd`), local `IndexedDB` projects with 30-step Undo/Redo, and secure admin template imports.",
        "Offline AI Background Removal & Print Precision: Runs `BiRefNet_lite` ONNX FP16 locally via WASM SIMD inside an isolated Chromium worker for clean portrait cutouts without server-side photo storage, exporting WhatsApp JPEG, 300 DPI PNG, Pure Vector PDF, and `/DeviceCMYK` print PDFs with 3mm bleed.",
        "Stateless Security & IIS Production Verification: Enforced HMAC-SHA256 ephemeral media capability tokens with silent 401/410 self-healing, Zip-Slip/SVG-XSS import guards, 32 automated tests, and Plesk/IIS `outofprocess` deployment."
      ]
    },
    ar: {
      title: "استوديو التصميم (DesignCreator) — محرك تصميم وطباعة عديم قاعدة البيانات",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "المعمارية والمواصفات والتحقق المؤتمت والنشر الإنتاجي (AI-Augmented Workflow)",
      overview: "منظومة إنتاجية تم تسليمها عبر سير عمل الهندسة المعزّزة بالذكاء الاصطناعي لتصميم وتوليد البطاقات بدقة الفوتوشوب لواتساب ومطابع الأوفست (CMYK) بدون أي قاعدة بيانات.",
      highlights: [
        "محرك القوالب التعريفي Blueprint Engine v2: توليد استمارات التحرير تلقائياً من ملفات `template.json` مع دعم استخراج طبقات ملفات Photoshop (`.psd`) محلياً، وحفظ محلي عبر `IndexedDB` مع تراجع/إعادة حتى 30 خطوة.",
        "عزل الخلفيات محلياً بالذكاء الاصطناعي ودقة الطباعة: تشغيل نموذج `BiRefNet_lite` ONNX عبر WASM داخل عامل Chromium معزول دون تخزين دائم للصور، مع تصدير WhatsApp JPEG و PNG 300 DPI و Pure Vector PDF وملفات طباعة `/DeviceCMYK`.",
        "أمان عديم الحالة ونشر إنتاجي على IIS: توقيع رموز الوسائط المؤقتة بـ HMAC-SHA256 مع تعافٍ صامت تلقائي، فحوصات أمان ضد Zip-Slip و SVG XSS، و32 اختباراً مؤتمتاً."
      ]
    }
  },

  leaseradar: {
    pos: false,
    statusKey: "status.integratedOa",
    stack: [
      "ASP.NET Core 10 Clean Architecture",
      "SQL Server (Auto-Seed: 942 Opportunities)",
      "High-Watermark Drift-Safe Cursor",
      "Bilingual Swagger REST API",
      "ETag & Rate Limiting",
      "20 Automated Tests"
    ],
    en: {
      title: "LeaseRadar — Real Estate Lease Opportunities Engine",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Architecture, Verification & O-Anywhere Integration (AI-Augmented Workflow)",
      overview: "Delivered via structured AI-augmented engineering workflows: a plug-and-play Clean Architecture ASP.NET Core 10 + SQL Server REST API powering daily lease-tender discovery and integrated directly into MIC's O-Anywhere platform.",
      highlights: [
        "Plug-and-Play 5-Layer Clean Architecture: Encapsulated Domain, Contracts, Application, Infrastructure, and Web layers for one-line DI integration (`AddLeaseTendersModule`) alongside automated T-SQL schema provisioning and 942 auto-seeded opportunities.",
        "Drift-Safe Daily Synchronization: Engineered an automated daily Riyadh-time sync job with high-watermark early-stop and pagination-drift cursor compensation, plus distributed `--sync-agent` execution support.",
        "Production REST Hardening: Bilingual `ar/en` Swagger API with multi-select filtering, Brotli/Gzip compression, `ETag` (`304 Not Modified`), rate limiting, and 20 automated tests."
      ]
    },
    ar: {
      title: "رصد فرص الإيجار (LeaseRadar) — محرك فرص الاستئجار العقاري",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "المعمارية والتحقق والربط مع O-Anywhere (AI-Augmented Workflow)",
      overview: "محرك خلفي وواجهة برمجية مؤسسية بـ ASP.NET Core 10 و SQL Server تم تسليمه عبر سير عمل الهندسة المعزّزة بالذكاء الاصطناعي ومربوط مباشرةً مع نظام O-Anywhere لرصد فرص الاستئجار يومياً.",
      highlights: [
        "معمارية نظيفة قابلة للدمج المباشر: 5 طبقات مستقلة قابلة للإضافة بسطر واحد (`AddLeaseTendersModule`) مع إنشاء تلقائي لجداول SQL Server وزراعة تلقائية لـ 942 فرصة عقارية.",
        "مزامنة يومية مقاومة لانزلاق الصفحات: جدولة تلقائية يومية بتوقيت الرياض تعتمد العلامة المائية للتوقف المبكر وتعويض إزاحة الصفحات مع دعم وكيل المزامنة الموزّع (`--sync-agent`).",
        "تحصين واجهة API الإنتاجية: توثيق Swagger ثنائي اللغة مع فلترة متعددة الخيارات وضغط Brotli/Gzip ودعم `ETag` و Rate Limiting و20 اختباراً مؤتمتاً."
      ]
    }
  },

  marketintel: {
    pos: false,
    statusKey: "status.aiWorkflow",
    stack: [
      "ASP.NET Core 10 & EF Core 10",
      "SQL Server 2022 & Docker",
      "Angular 22 (Standalone & Signals)",
      "Google Gemini API",
      "Scalar OpenAPI & RFC 7807",
      "171 Automated xUnit Tests"
    ],
    en: {
      title: "Market & Pricing Intelligence Platform",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Architecture, Automated Verification & Full-Stack Delivery (AI-Augmented Workflow)",
      overview: "Delivered via structured AI-augmented engineering workflows: an RTL-first FMCG market intelligence platform tracking retail pricing, competitor manufacturers, and global raw-material imports.",
      highlights: [
        "Clean Architecture Modular Monolith: Built across 5 strictly decoupled .NET 10 layers separating products from multi-pack SKU variants, catalog sync runs, price normalization rules, and RFC 7807 ProblemDetails error contracts.",
        "171 Automated xUnit Tests & Safe Fallback Policy: Verified domain pricing math, unit normalization, providers, and API endpoints with deterministic CI suites and a production Last-Known-Good catalog safeguard.",
        "RTL-First Angular 22 Frontend: Engineered standalone Angular 22 Signals dashboards covering catalog pricing comparison, manufacturer benchmarking, global import tracking, and profit simulation."
      ]
    },
    ar: {
      title: "منصة ذكاء السوق وتسعير المنتجات",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "المعمارية والاختبار المؤتمت والتسليم المتكامل (AI-Augmented Workflow)",
      overview: "منصة ذكاء سوق وتحليل أسعار تجزئة عربية بالكامل (RTL) تم تسليمها عبر سير عمل الهندسة المعزّزة بالذكاء الاصطناعي لمتابعة أسعار السوق والمصانع المنافسة والواردات العالمية.",
      highlights: [
        "معمارية Clean Architecture بـ 5 طبقات: فصل تام بين المنتج والعبوات (Product vs ProductVariant) وقواعد تطبيع الأسعار وسجلات المزامنة وعقود الأخطاء القياسية RFC 7807.",
        "171 اختبار xUnit مؤتمت وسياسة أمان للبيانات: تغطية شاملة لقواعد الكيانات والتطبيع والمزودات ونقاط الـ API مع حماية كتالوج الإنتاج (Last-Known-Good) ضد فشل الاتصال الخارجي.",
        "واجهة Angular 22 عربية بالكامل: لوحات تفاعلية باستخدام Standalone Components و Signals لمقارنة الأسعار ودراسة السوق وتتبع الواردات ومحاكاة الربحية."
      ]
    }
  },

  xstudio: {
    pos: false,
    statusKey: "status.aiWorkflow",
    stack: [
      "ASP.NET Core 10 Clean Architecture",
      "Embedded SQLite WAL (Zero-DB-Server)",
      "Official X API v2 & OAuth 2.0 PKCE",
      "AES-256-GCM Token Encryption",
      "Zero-LOH Media Upload & RBAC",
      "8 Automated Tests"
    ],
    en: {
      title: "Executive X Account Management Studio",
      org: "Management Intelligence Company (MIC) · Riyadh, KSA",
      role: "Architecture, Security Governance & Delivery (AI-Augmented Workflow)",
      overview: "Delivered via structured AI-augmented engineering workflows: a self-contained ASP.NET Core 10 editorial publishing, scheduling, thread orchestration, and analytics studio integrated with the Official X API v2.",
      highlights: [
        "Zero-DB-Server ACID Persistence: Runs on embedded SQLite WAL (`busy_timeout`, foreign keys) with automated hot `VACUUM INTO` backups and 14-copy rotation—eliminating external database server overhead while keeping one-line SQL Server portability.",
        "Resilient X API v2 & Cost Governance: Implemented OAuth 2.0 PKCE (`S256`) with AES-256-GCM encrypted tokens, single-flight token rotation locks, crash-resumable threads, Zero-LOH `ArrayPool` media uploads, and Pay-Per-Use budget guards.",
        "Editorial Approval & Defense-in-Depth Security: Enforced JWT + HttpOnly rotating refresh cookies, 4-tier RBAC (`Owner`, `Reviewer`, `Editor`, `Viewer`), immutable audit logs, route-scoped CSP, and optional Gemini editorial assistance."
      ]
    },
    ar: {
      title: "استوديو إدارة حسابات X التنفيذية",
      org: "شركة الذكاء الإداري (MIC) · الرياض، السعودية",
      role: "المعمارية وحوكمة الأمان والتسليم (AI-Augmented Workflow)",
      overview: "منصة نشر وجدولة وسلاسل وتحليلات لحسابات X الرسمية عبر Official X API v2 تم تسليمها عبر سير عمل الهندسة المعزّزة بالذكاء الاصطناعي، تعمل ذاتياً بدون سيرفر قواعد بيانات خارجي بفضل SQLite WAL المدمج.",
      highlights: [
        "تخزين إنتاجي ACID بدون سيرفر قواعد بيانات: اعتماد SQLite WAL المدمج مع نسخ احتياطي ساخن تلقائي عبر `VACUUM INTO` وتدوير آخر 14 نسخة، مع جاهزية التحول الاختياري إلى SQL Server.",
        "تكامل X API v2 وحارس الميزانية: مصادقة OAuth 2.0 PKCE مع تشفير التوكنات بـ AES-256-GCM وقفل تدوير أحادي المسار، سلاسل تغريدات قابلة للاستئناف، رفع وسائط Zero-LOH، ومراقبة سقف الإنفاق.",
        "سير عمل الاعتماد والأمان الدفاعي: مصادقة JWT و HttpOnly cookies، صلاحيات RBAC من 4 مستويات مع سجل تدقيق غير قابل للتعديل وسياسة CSP ومساعد تحريري اختياري عبر Gemini."
      ]
    }
  }
};
