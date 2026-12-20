import os
import subprocess
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE
from docx.text.run import Run

# ---------------------------------------------------------------------------
# CV Data
# ---------------------------------------------------------------------------
name = "Naji Ezzeldien"
title = "Senior Mobile Applications Engineer (Flutter)"

contact_location = "Riyadh, Saudi Arabia"
contact_email = "aboalnaja10@gmail.com"
contact_phone = "+966500122768"
contact_linkedin = "https://www.linkedin.com/in/najiezzeldien"
contact_linkedin_label = "linkedin.com/in/najiezzeldien"
contact_github = "https://github.com/najiezzeldien"
contact_github_label = "github.com/najiezzeldien"
contact_portfolio = "https://najiezzeldien.github.io/naji_portfolio/"
contact_portfolio_label = "najiezzeldien.github.io/naji_portfolio"

summary_title = "Professional Summary"
summary_text = (
    "Senior Mobile Applications Engineer with over 5 years of hands-on experience architecting, "
    "building, and shipping cross-platform iOS, Android, Web, and POS applications using Flutter and Dart. "
    "Delivered 10 production applications across the Apple App Store, Google Play, and the Sunmi POS Store, "
    "surpassing 102,000 cumulative downloads across FinTech, InsurTech, EdTech, and enterprise platforms—while "
    "leveraging AI-augmented engineering workflows to deliver supporting native OS bridges and REST API backends end-to-end."
)

core_strengths = [
    "Scalable Flutter Architecture: Feature-first Clean Architecture, SOLID principles, MVVM, and modular multi-flavor apps across iOS, Android, Web, and POS.",
    "Predictable State Management & DI: Deep hands-on mastery of Riverpod 3, Bloc/Cubit, Provider, GetX, Freezed, fpdart/Dartz, GoRouter, and get_it/Injectable.",
    "FinTech, POS Hardware & Real-Time Systems: Multi-rail payment gateways, custom dart:ui Canvas thermal receipt printing (Sunmi POS), SignalR, Socket.IO, WebSockets, and Agora.",
    "Mobile Security & Cloud Persistence: Client-side AES-256-GCM encryption, SSL certificate pinning, Biometrics, Firebase App Check (Play Integrity / App Attest), Firestore, and Drift/SQLite.",
    "AI Integrations & Augmented Delivery: Integrating Gemini API, Retell AI voice agents, and on-device ML Kit OCR, while leveraging AI-assisted workflows for supporting Swift/Kotlin bridges, Dart FFI, and ASP.NET Core APIs."
]

skills_title = "Technical Skills"
skills = [
    ("Core Mobile & Architecture", "Flutter (iOS, Android, Web), Dart, Clean Architecture, SOLID Principles, MVVM, Design Patterns, Multi-Flavor Builds, RTL/LTR & Umm Al-Qura Localization"),
    ("State Management, Data & Routing", "Riverpod 3, Bloc / Cubit, Provider, GetX, Freezed, fpdart / Dartz, Dio (Interceptors & OData), GoRouter (Deep Links), Drift / SQLite (sql-wasm), get_it / Injectable"),
    ("Payments, POS Hardware & Real-Time", "Payment Gateways (Moamalat, Sadad, Tadawul, T-Lync, Adfali, Yusor), Sunmi POS Thermal Printing, SignalR, Socket.IO, WebSockets, Agora Live SDK, Pushy MQTT, Firebase"),
    ("Mobile Security & AI Integrations", "Client-Side AES-256-GCM E2EE, SSL Pinning, Biometrics (Keychain / EncryptedSharedPreferences), App Check, Google Gemini API, Retell AI Telephony, Google ML Kit OCR, Form.io"),
    ("Supporting Interop & Backend (AI-Assisted)", "iOS & Android Platform Channels / Autofill Extensions (Swift, Kotlin, Java), Dart FFI Integration, ASP.NET Core Web API & SQL Server Integration, Chrome MV3, Git & CI/CD")
]

experience_title = "Work Experience"
jobs = [
    {
        "role_company": "Senior Flutter Engineer - Management Intelligence Company (MIC) - Riyadh, Saudi Arabia",
        "date": "December 2025 - Present (On-Site)",
        "intro": "Management Intelligence Company (MIC) builds enterprise web systems and mobile platforms tailored for the Saudi market.",
        "responsibilities": "Rejoined Management Intelligence Company (MIC) to lead Flutter mobile architecture (Riverpod 3, Clean Architecture), complex enterprise REST/OData integrations, and AI-augmented end-to-end delivery across supporting native extensions and ASP.NET Core Web API services.",
        "contributions_header": "Key Contributions at MIC:",
        "projects": [
            {
                "name": "O-Anywhere App (Enterprise Workflow Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/sa/app/o-anywhere/id1599979909?l=ar"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.anyware")
                ],
                "bullets": [
                    ("Ground-Up Flutter Redesign & Multi-Tenant API Layer", "Redesigned and rebuilt MIC's legacy mobile client from scratch using Flutter (Riverpod 3, GoRouter, Freezed) under Feature-First Clean Architecture, integrating with the multi-tenant backend via custom Dio auth/tenant interceptors and OData filtering."),
                    ("Dynamic Form.io Engine & Approval Workflows", "Built an embedded Form.io JS WebView engine with bidirectional Flutter bridging, dynamic auto-height sizing, keyboard scroll coordination, and offline Arabic font injection to power multi-tier HR/finance approvals and Skeletonizer states."),
                    ("Biometric Auth & Platform Interop", "Implemented FaceID/Fingerprint login backed by secure platform storage and resolved cross-platform WebView-to-PDF printing and Android 15+ native packaging compatibility via Swift/Kotlin platform bridges.")
                ]
            },
            {
                "name": "AppKey App (Zero-Knowledge Identity Vault & Smart Autofill)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/appkey/id6827119695"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.appkey")
                ],
                "bullets": [
                    ("Flutter Vault Architecture & Client-Side E2EE", "Architected the primary Flutter mobile vault (Riverpod 3, Freezed, fpdart, Clean Architecture) implementing client-side AES-256-GCM zero-knowledge encryption, biometric unlock, and FFI-backed secret protection so plaintext credentials stay on-device."),
                    ("AI-Assisted Native Autofill & Multi-Surface Delivery", "Leveraged AI-augmented engineering workflows to integrate native iOS Credential Provider (Swift) and Android Autofill/IME keyboard services (Kotlin), alongside supporting ASP.NET Core sync/policy APIs and web/extension companions."),
                    ("Smart Form Mapping with Gemini API", "Integrated Google Gemini API with local secret redaction and deterministic fallbacks to classify web and mobile form schemas for accurate Arabic/English profile autofill.")
                ]
            },
            {
                "name": "Home Secretary App (AI Voice-Agent & Smart Calling Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/%D8%A7%D9%84%D8%B3%D9%83%D8%B1%D8%AA%D9%8A%D8%B1-%D8%A7%D9%84%D9%85%D9%86%D8%B2%D9%84%D9%8A/id6807824158"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.home_secretary")
                ],
                "bullets": [
                    ("Flutter Client & Arabic Dictation State Machine", "Built the Flutter (Riverpod 3, Freezed, fpdart) mobile app featuring a custom ar-SA streaming dictation engine (watchdog timers, transient retry recovery, and transcript stitching over speech_to_text), WhatsApp OTP onboarding, and SSL pinning."),
                    ("Real-Time Call Tracking & Hijri/Gregorian UX", "Engineered live outbound/inbound AI call status streaming via SignalR, interactive call summaries, contact/group disambiguation flows, and synchronized Umm Al-Qura Hijri/Gregorian task scheduling."),
                    ("AI-Augmented Telephony & NLP Backend Integration", "Directed AI-assisted ASP.NET Core backend services connecting the Flutter client to Retell AI autonomous phone agents and Google Gemini API for Arabic natural-language appointment extraction.")
                ]
            },
            {
                "name": "Munasiq App (Shared Scheduling Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/%D9%85%D9%86%D8%B3%D9%82/id6758393913"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.sharedCalendar")
                ],
                "bullets": [
                    ("Cross-Platform Sync, Firestore Batches & Persistence", "Built and shipped across iOS, Android, and Web from a single Flutter codebase (Riverpod 3, Freezed, GoRouter) using Cloud Firestore atomic WriteBatch operations, conditional Drift/SQLite (sql-wasm on Web) caching, and live web update polling."),
                    ("Custom Token OTP Auth & Deep-Link Previews", "Integrated Saudi SMS OTP authentication minting Firebase Custom Tokens under Firestore Security Rules, paired with GoRouter /join/:groupId group invite previews and post-login route restoration."),
                    ("3-Source Calendar Merge, Hijri Engine & Reminders", "Merged shared group events, native OS calendars (device_calendar and Web RFC 5545 .ics export), and Saudi public holidays via a memoized Umm Al-Qura Hijri/Gregorian engine and timezone-aware local/FCM reminders.")
                ]
            }
        ]
    },
    {
        "role_company": "Flutter Engineer - Becom Company - Tripoli, Libya",
        "date": "March 2025 - Present (Full-Time On-Site & Remote: Mar – Nov 2025 | Part-Time Remote: Dec 2025 – Present)",
        "intro": "Becom is a FinTech company delivering digital payment, e-commerce, and POS software ecosystems.",
        "responsibilities": "Developing and maintaining production Android, iOS, and Sunmi POS Flutter applications while standardizing modular Clean Architecture, multi-gateway payment flows, SSL pinning, Firebase App Check, and FFI-based client secret protection.",
        "contributions_header": "Key Contributions at Becom:",
        "projects": [
            {
                "name": "Albaraka Insurance App (Multi-Line InsurTech Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/البركة-للتأمين/id6755429999"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=ly.albaraka.insurancep")
                ],
                "bullets": [
                    ("Multi-Line Policies, Claims & ML Kit Passport OCR", "Engineered Compulsory Vehicle, Orange Card, Marine, and Travel policy flows plus Claims and PDF policy viewing (Bloc/Cubit, Clean Architecture), featuring an on-device ML Kit MRZ/VIZ passport OCR scanner and Libyan city normalization."),
                    ("Multi-Gateway Payments, Wallet & Client Security", "Integrated Sadad, Adfali, Tadawul, Yusor Pay, Libyana Pay, and an in-app Wallet via OTP and server-verified WebView callbacks, paired with device integrity checks, FFI secret protection, iOS privacy blur, and FCM sync.")
                ]
            },
            {
                "name": "Sanad Customer App (B2C FinTech & Digital Services Super-App)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/%D8%B3%D9%86%D9%80%D8%AF/id6749844909"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=ly.becom.sanadcustomers&hl=en")
                ],
                "bullets": [
                    ("Super-App Architecture, eSIM, QR Ticketing & KYC/2FA", "Led feature-first Riverpod 3 (Freezed, fpdart) development across 27 modules—spanning digital vouchers, eSIMs, event booking with QR ticket passes, embedded Vehicle/Travel insurance, KYC, 2FA, and 3-decimal LYD wallets."),
                    ("5-Gateway Payments, GECOL & Idempotent Recovery", "Integrated Moamalat, Sadad, T-Lync, Adfali, and Libyana Pay alongside GECOL electricity meter profiles with auto-checkout, a unit-tested two-phase payment coordinator preventing double charges, PIN auth, and Play Integrity / App Attest.")
                ]
            },
            {
                "name": "Sanad Merchant App (B2B Reseller & POS Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/سند-التاجر/id6770513889"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=ly.becom.sanadmerchantapp")
                ],
                "extra_tag": "Sunmi POS Store",
                "bullets": [
                    ("Multi-Flavor B2B Reseller & 5-Gateway Top-Ups", "Rebuilt in Flutter and Riverpod 3 (store/pos flavors, Freezed, fpdart) with sub-reseller management, prepaid/debt/profit ledgers, profit conversion, GECOL sales, and Moamalat WebView JS, T-Lync, Sadad, Adfali, and LYPAY top-ups."),
                    ("Sunmi POS Canvas Engine, Socket.IO & Pushy MQTT", "Engineered a dart:ui Canvas RTL bitmap thermal receipt engine for Sunmi V2/P2/P3 POS terminals (plus legacy Java POS bridge), live Socket.IO dynamic-QR cash/debt sync, GMS-free Pushy MQTT alerts, and SHA-256 SSL pinning.")
                ]
            },
            {
                "name": "Sanad Agent App (Event Gate & Ticket Verification)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/سند-العميل/id6761775476"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=ly.becom.sanadCompany")
                ],
                "bullets": [
                    ("Two-Step QR Gate Check-In & Resilient Scanner UX", "Built a COMPANY-role venue check-in app (Riverpod 3, fpdart, mobile_scanner) with a two-step validate-then-admit state machine preventing accidental ticket burns, camera lifecycle guards, manual code fallback, and iOS privacy blur.")
                ]
            }
        ]
    },
    {
        "role_company": "Flutter Engineer - Ebtekar Information Systems Company (EISC) - Tripoli, Libya",
        "date": "August 2023 - December 2024",
        "intro": "Ebtekar Information Systems Company (EISC) is a full-service technology agency delivering mobile and media solutions for domestic and international clients.",
        "responsibilities": "Full-lifecycle development, architecture, and delivery of production Android and iOS applications.",
        "contributions_header": "Key Contributions at EISC:",
        "projects": [
            {
                "name": "Lingo App (EdTech Live Classroom Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/lingo-%D9%84%D9%8A%D9%86%D9%82%D9%88/id1559887910"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=com.ebtekar.lingo")
                ],
                "bullets": [
                    ("Interactive Live Classrooms", "Built live audio and video lesson broadcasting using Agora Interactive Live Streaming and wired real-time in-session classroom events over Laravel WebSockets."),
                    ("On-Demand Media & Learning Paths", "Integrated recorded lesson playback using audioplayers and video_player alongside automated lesson reminders and structured student learning paths.")
                ]
            },
            {
                "name": "Shin Aljaw App (Weather & Marine Platform)",
                "links": [
                    ("Apple Store", "https://apps.apple.com/us/app/%D8%B4%D9%86-%D8%A7%D9%84%D8%AC%D9%88/id6503896230?platform=iphone"),
                    ("Google Play", "https://play.google.com/store/apps/details?id=com.ebtekar.shin_aljaw")
                ],
                "bullets": [
                    ("Forecasting, Marine & Seasonal Modules", "Led end-to-end development of a localized weather app covering real-time conditions, marine forecasts, trip planning, and seasonal agricultural calendars."),
                    ("Caching, Routing & Localization", "Structured the app with Riverpod for state management, caching, and dependency injection, paired with Dio networking, GoRouter, and full RTL/LTR theming.")
                ]
            }
        ]
    },
    {
        "role_company": "Flutter Engineer - Management Intelligence Company (MIC) - Riyadh, Saudi Arabia",
        "date": "November 2019 - March 2022",
        "intro": "Software firm building enterprise web systems and mobile applications tailored for real estate and property management enterprises in Saudi Arabia.",
        "responsibilities": "Full-lifecycle Flutter mobile application development and REST API integration with ASP.NET Core Web API backends serving 3+ major Saudi real estate enterprises.",
        "contributions_header": "Key Contributions at MIC:",
        "projects": [
            {
                "name": "O-Anywhere App (v1 Initial Architecture)",
                "bullets": [
                    ("Mobile Foundation", "Contributed to the initial Android/iOS Flutter architecture, state management, and core task/communication workflows of MIC's internal enterprise platform.")
                ]
            },
            {
                "name": "Enterprise Notifications & Regional Billing Integration",
                "bullets": [
                    ("Multi-Channel Workflow Alerts", "Integrated real-time task and approval notifications across Push Notifications, WhatsApp, and SMS channels in coordination with ASP.NET Core Web API services."),
                    ("Regional Hijri/Gregorian Billing Alignment", "Implemented Hijri/Gregorian date synchronization and billing schedule logic across mobile workflows to ensure Saudi real estate compliance.")
                ]
            }
        ]
    }
]

education_title = "Education"
education = [
    {
        "title": "Master in Information Technology – October 2018",
        "institution": "University of Sciences and Technology, Omdurman, Sudan.",
        "details": "Thesis: Data mining in economics, collecting and classifying public sentiment on the Sudanese economy from Twitter using RapidMiner Studio."
    },
    {
        "title": "Bachelor of Computer Sciences – October 2015",
        "institution": "University of Sciences and Technology, Omdurman, Sudan.",
        "details": "Final project: Native Java Android app for encrypted peer-to-peer voice calls over Wi-Fi Direct."
    }
]

languages_title = "Linguistic Abilities"
languages = [
    "Arabic (Native or Bilingual Proficiency)",
    "English (Limited Working Proficiency)"
]

references_title = "Professional References"
references_text = "Available upon request."

# ---------------------------------------------------------------------------
# 1. HTML GENERATOR (for Pixel-Perfect PDF via Headless Chrome)
# ---------------------------------------------------------------------------
def generate_html(output_file):
    html_parts = []
    
    html_parts.append("""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Naji Ezzeldien - CV</title>
<style>
    @page {
        size: A4;
        margin: 14mm 17mm;
    }
    *, *:before, *:after {
        box-sizing: border-box;
    }
    body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        color: #24292f;
        background: #ffffff;
        line-height: 1.45;
        font-size: 13.5px;
        margin: 0;
        padding: 0;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }
    
    /* Header */
    .header {
        text-align: center;
        margin-bottom: 18px;
    }
    .name {
        font-size: 28px;
        font-weight: 700;
        color: #1f4e79;
        margin: 0 0 4px 0;
        letter-spacing: -0.3px;
    }
    .title {
        font-size: 15px;
        font-weight: 700;
        color: #24292f;
        margin: 0 0 8px 0;
    }
    .contact-line {
        font-size: 12.5px;
        color: #24292f;
        line-height: 1.6;
    }
    .contact-line a {
        color: #0969da;
        text-decoration: underline;
    }
    
    /* Section Headings */
    .section-title {
        font-size: 16.5px;
        font-weight: 700;
        color: #1f4e79;
        margin: 14px 0 0 0;
        padding-bottom: 4px;
        border-bottom: 1.5px solid #d0d7de;
        page-break-after: avoid;
    }
    
    /* Paragraphs & Lists */
    p {
        margin: 6px 0;
    }
    ul {
        margin: 4px 0 8px 0;
        padding-left: 20px;
    }
    li {
        margin-bottom: 4px;
        line-height: 1.42;
        page-break-inside: avoid;
    }
    
    /* Work Experience */
    .job-block {
        margin-top: 11px;
    }
    .job-title {
        font-size: 14.5px;
        font-weight: 700;
        color: #1f4e79;
        margin: 0;
        page-break-after: avoid;
    }
    .job-date {
        font-size: 12px;
        font-style: italic;
        color: #57606a;
        margin: 1px 0 5px 0;
        page-break-after: avoid;
    }
    .job-intro {
        font-size: 13.5px;
        margin: 4px 0;
    }
    .job-resp {
        font-size: 13.5px;
        margin: 4px 0;
    }
    .job-contrib-title {
        font-size: 13.5px;
        font-weight: 700;
        margin: 8px 0 4px 0;
        page-break-after: avoid;
    }
    .project-title {
        font-size: 13.5px;
        font-weight: 700;
        color: #1f2937;
        margin: 8px 0 4px 0;
        page-break-after: avoid;
    }
    .project-inline-links {
        font-weight: 400;
        font-size: 12.5px;
        color: #57606a;
    }
    .project-inline-links a {
        color: #0969da;
        text-decoration: underline;
    }
    
    /* Education */
    .edu-item {
        margin-bottom: 8px;
        page-break-inside: avoid;
    }
    .edu-header {
        font-weight: 700;
    }
    .edu-sub {
        margin-left: 14px;
        color: #24292f;
    }
</style>
</head>
<body>
""")

    # Header
    html_parts.append(f"""
    <div class="header">
        <div class="name">{name}</div>
        <div class="title">{title}</div>
        <div class="contact-line">
            {contact_location} | Email: <a href="mailto:{contact_email}">{contact_email}</a> | Phone: {contact_phone}<br>
            <a href="{contact_linkedin}">{contact_linkedin_label}</a> | <a href="{contact_github}">{contact_github_label}</a> | <a href="{contact_portfolio}">{contact_portfolio_label}</a>
        </div>
    </div>
    """)
    
    # Professional Summary
    html_parts.append(f"""
    <div class="section-title">{summary_title}</div>
    <p>{summary_text}</p>
    <p><b>Core strengths:</b></p>
    <ul>
    """)
    for cs in core_strengths:
        html_parts.append(f"    <li>{cs}</li>\n")
    html_parts.append("</ul>\n")
    
    # Technical Skills
    html_parts.append(f"""
    <div class="section-title">{skills_title}</div>
    <ul>
    """)
    for skill_name, skill_val in skills:
        html_parts.append(f"    <li><b>{skill_name}:</b> {skill_val}</li>\n")
    html_parts.append("</ul>\n")
    
    # Work Experience
    html_parts.append(f"""
    <div class="section-title">{experience_title}</div>
    """)
    for job in jobs:
        html_parts.append(f"""
        <div class="job-block">
            <div class="job-title">{job['role_company']}</div>
            <div class="job-date">{job['date']}</div>
            <div class="job-intro"><i>{job['intro']}</i></div>
            <div class="job-resp"><b>Responsibilities:</b> {job['responsibilities']}</div>
            <div class="job-contrib-title">{job['contributions_header']}</div>
        """)
        for p in job['projects']:
            links_html = ""
            if p.get("links") or p.get("extra_tag"):
                parts = [f'<a href="{url}">{label}</a>' for label, url in p.get("links", [])]
                if p.get("extra_tag"):
                    parts.append(f'<span>{p["extra_tag"]}</span>')
                links_html = f' <span class="project-inline-links">— {" | ".join(parts)}</span>'
            html_parts.append(f"""
            <div class="project-title">{p['name']}{links_html}</div>
            <ul>
            """)
            for lead, body in p['bullets']:
                if lead:
                    html_parts.append(f"    <li><b>{lead}:</b> {body}</li>\n")
                else:
                    html_parts.append(f"    <li>{body}</li>\n")
            html_parts.append("</ul>\n")
        html_parts.append("</div>\n")
        
    # Education
    html_parts.append(f"""
    <div class="section-title">{education_title}</div>
    <ul>
    """)
    for edu in education:
        html_parts.append(f"""
        <li class="edu-item">
            <span class="edu-header">{edu['title']}</span><br>
            <div class="edu-sub">{edu['institution']}<br>{edu['details']}</div>
        </li>
        """)
    html_parts.append("</ul>\n")
    
    # Languages
    html_parts.append(f"""
    <div class="section-title">{languages_title}</div>
    <ul>
    """)
    for lang in languages:
        html_parts.append(f"    <li>{lang}</li>\n")
    html_parts.append("</ul>\n")
    
    # References
    html_parts.append(f"""
    <div class="section-title">{references_title}</div>
    <p>{references_text}</p>
    """)
    
    html_parts.append("""
</body>
</html>
""")
    
    with open(output_file, "w", encoding="utf-8") as f:
        f.write("".join(html_parts))

# ---------------------------------------------------------------------------
# 2. DOCX GENERATOR (Pixel-Matched Word Formatting)
# ---------------------------------------------------------------------------
def add_xml_hyperlink(paragraph, text, url):
    part = paragraph.part
    r_id = part.relate_to(url, RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    hyperlink = OxmlElement('w:hyperlink')
    hyperlink.set(qn('r:id'), r_id)
    new_run = Run(OxmlElement('w:r'), paragraph)
    new_run.text = text
    new_run.font.color.rgb = RGBColor(9, 105, 218) # Clean professional link blue
    new_run.font.underline = True
    new_run.font.name = 'Arial'
    new_run.font.size = Pt(10)
    hyperlink.append(new_run._element)
    paragraph._p.append(hyperlink)

def set_para_border_bottom(paragraph, color_hex="D0D7DE", sz="12"):
    p = paragraph._p
    pPr = p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), sz)
    bottom.set(qn('w:space'), '4')
    bottom.set(qn('w:color'), color_hex)
    pBdr.append(bottom)
    pPr.append(pBdr)

def generate_docx(filename):
    doc = Document()
    
    # Professional ATS Margins
    for section in doc.sections:
        section.top_margin = Inches(0.6)
        section.bottom_margin = Inches(0.6)
        section.left_margin = Inches(0.7)
        section.right_margin = Inches(0.7)
        
    NAVY = RGBColor(31, 78, 121)    # #1F4E79 (Slate Navy)
    DARK = RGBColor(36, 41, 47)     # #24292F (Dark Charcoal)
    GRAY = RGBColor(87, 96, 106)    # #57606A (Muted Slate)
    
    # Normal Style default
    normal_style = doc.styles['Normal']
    normal_font = normal_style.font
    normal_font.name = 'Arial'
    normal_font.size = Pt(10.5)
    normal_font.color.rgb = DARK
    
    # Helper functions
    def add_run(p, text, size=10.5, bold=False, italic=False, color=DARK):
        run = p.add_run(text)
        run.font.name = 'Arial'
        run.font.size = Pt(size)
        run.bold = bold
        run.italic = italic
        run.font.color.rgb = color
        return run

    def add_sec_title(title_text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(14)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.keep_with_next = True
        add_run(p, title_text, size=13.5, bold=True, color=NAVY)
        set_para_border_bottom(p, "D0D7DE", sz="12")
        return p

    def add_bullet(lead="", body=""):
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.left_indent = Inches(0.25)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(2.5)
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.keep_together = True
        if lead:
            add_run(p, f"{lead}: ", size=10.5, bold=True, color=DARK)
        add_run(p, body, size=10.5, bold=False, color=DARK)
        return p

    # --- Header ---
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    add_run(p_name, name, size=24, bold=True, color=NAVY)
    
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(6)
    add_run(p_title, title, size=12.5, bold=True, color=DARK)
    
    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(10)
    p_contact.paragraph_format.line_spacing = 1.25
    
    add_run(p_contact, f"{contact_location} | Email: ", size=10, color=DARK)
    add_xml_hyperlink(p_contact, contact_email, f"mailto:{contact_email}")
    add_run(p_contact, f" | Phone: {contact_phone}\n", size=10, color=DARK)
    add_xml_hyperlink(p_contact, contact_linkedin_label, contact_linkedin)
    add_run(p_contact, " | ", size=10, color=DARK)
    add_xml_hyperlink(p_contact, contact_github_label, contact_github)
    add_run(p_contact, " | ", size=10, color=DARK)
    add_xml_hyperlink(p_contact, contact_portfolio_label, contact_portfolio)

    # --- Professional Summary ---
    add_sec_title(summary_title)
    
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(4)
    p_sum.paragraph_format.space_after = Pt(4)
    p_sum.paragraph_format.line_spacing = 1.18
    add_run(p_sum, summary_text, size=10.5, color=DARK)
    
    p_cs_title = doc.add_paragraph()
    p_cs_title.paragraph_format.space_before = Pt(2)
    p_cs_title.paragraph_format.space_after = Pt(2)
    add_run(p_cs_title, "Core strengths:", size=10.5, bold=True, color=DARK)
    
    for cs in core_strengths:
        add_bullet(body=cs)
        
    # --- Technical Skills ---
    add_sec_title(skills_title)
    for skill_name, skill_val in skills:
        add_bullet(lead=skill_name, body=skill_val)
        
    # --- Work Experience ---
    add_sec_title(experience_title)
    for job in jobs:
        p_job = doc.add_paragraph()
        p_job.paragraph_format.space_before = Pt(10)
        p_job.paragraph_format.space_after = Pt(0)
        p_job.paragraph_format.keep_with_next = True
        add_run(p_job, job['role_company'], size=12, bold=True, color=NAVY)
        
        p_date = doc.add_paragraph()
        p_date.paragraph_format.space_before = Pt(0)
        p_date.paragraph_format.space_after = Pt(4)
        p_date.paragraph_format.keep_with_next = True
        add_run(p_date, job['date'], size=10, italic=True, color=GRAY)
        
        p_intro = doc.add_paragraph()
        p_intro.paragraph_format.space_before = Pt(0)
        p_intro.paragraph_format.space_after = Pt(3)
        p_intro.paragraph_format.line_spacing = 1.15
        add_run(p_intro, job['intro'], size=10.5, italic=True, color=DARK)
        
        p_resp = doc.add_paragraph()
        p_resp.paragraph_format.space_before = Pt(0)
        p_resp.paragraph_format.space_after = Pt(4)
        p_resp.paragraph_format.line_spacing = 1.15
        add_run(p_resp, "Responsibilities: ", size=10.5, bold=True, color=DARK)
        add_run(p_resp, job['responsibilities'], size=10.5, color=DARK)
        
        p_contrib = doc.add_paragraph()
        p_contrib.paragraph_format.space_before = Pt(4)
        p_contrib.paragraph_format.space_after = Pt(2)
        p_contrib.paragraph_format.keep_with_next = True
        add_run(p_contrib, job['contributions_header'], size=10.5, bold=True, color=DARK)
        
        for p_item in job['projects']:
            p_proj = doc.add_paragraph()
            p_proj.paragraph_format.space_before = Pt(6)
            p_proj.paragraph_format.space_after = Pt(2)
            p_proj.paragraph_format.keep_with_next = True
            add_run(p_proj, p_item['name'], size=10.5, bold=True, color=DARK)
            
            if p_item.get('links') or p_item.get('extra_tag'):
                add_run(p_proj, " — ", size=10, bold=False, color=GRAY)
                links_list = p_item.get('links', [])
                for idx, (label, url) in enumerate(links_list):
                    if idx > 0:
                        add_run(p_proj, " | ", size=10, bold=False, color=GRAY)
                    add_xml_hyperlink(p_proj, label, url)
                if p_item.get('extra_tag'):
                    if links_list:
                        add_run(p_proj, " | ", size=10, bold=False, color=GRAY)
                    add_run(p_proj, p_item['extra_tag'], size=10, bold=False, color=GRAY)
            
            for lead, body in p_item['bullets']:
                add_bullet(lead=lead, body=body)

    # --- Education ---
    add_sec_title(education_title)
    for edu in education:
        p_edu = doc.add_paragraph(style='List Bullet')
        p_edu.paragraph_format.left_indent = Inches(0.25)
        p_edu.paragraph_format.space_before = Pt(2)
        p_edu.paragraph_format.space_after = Pt(0)
        p_edu.paragraph_format.line_spacing = 1.15
        add_run(p_edu, edu['title'], size=10.5, bold=True, color=DARK)
        
        p_edu_sub = doc.add_paragraph()
        p_edu_sub.paragraph_format.left_indent = Inches(0.45)
        p_edu_sub.paragraph_format.space_before = Pt(0)
        p_edu_sub.paragraph_format.space_after = Pt(4)
        p_edu_sub.paragraph_format.line_spacing = 1.15
        add_run(p_edu_sub, f"{edu['institution']}\n{edu['details']}", size=10.5, color=DARK)

    # --- Linguistic Abilities ---
    add_sec_title(languages_title)
    for lang in languages:
        add_bullet(body=lang)

    # --- Professional References ---
    add_sec_title(references_title)
    p_ref = doc.add_paragraph()
    p_ref.paragraph_format.space_before = Pt(3)
    p_ref.paragraph_format.space_after = Pt(2)
    add_run(p_ref, references_text, size=10.5, color=DARK)

    doc.save(filename)


if __name__ == "__main__":
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    html_file = os.path.join(repo_root, "cv_render.html")
    pdf_file = os.path.join(repo_root, "Naji_Ezzeldien_CV.pdf")
    docx_file = os.path.join(repo_root, "Naji_Ezzeldien_CV.docx")
    
    print("Generating HTML...")
    generate_html(html_file)
    
    print("Generating Word Document (.docx)...")
    generate_docx(docx_file)
    
    print("Converting HTML to PDF via Headless Chrome...")
    chrome_path = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    cmd = [
        chrome_path,
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_file}",
        html_file
    ]
    subprocess.run(cmd, check=True)
    
    # Remove temporary html file
    if os.path.exists(html_file):
        os.remove(html_file)
        
    print("Both PDF and DOCX successfully generated with authentic professional formatting!")
