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
# CV Data (Single Source of Truth for ATS-Compliant PDF & DOCX)
# ---------------------------------------------------------------------------
name = "Naji Ezzeldien"
title = "Senior Mobile Applications Engineer (Flutter)"

contact_location = "Riyadh, Saudi Arabia"
contact_email = "najiezzeldien16@gmail.com"
contact_phone = "+966500122768"
contact_linkedin = "https://www.linkedin.com/in/najiezzeldien"
contact_linkedin_label = "linkedin.com/in/najiezzeldien"
contact_github = "https://github.com/najiezzeldien"
contact_github_label = "github.com/najiezzeldien"
contact_portfolio = "https://najiezzeldien.github.io/naji_portfolio/"
contact_portfolio_label = "najiezzeldien.github.io/naji_portfolio"
contact_pubdev = "https://pub.dev/packages/formio_kit"
contact_pubdev_label = "pub.dev/packages/formio_kit"

summary_title = "Professional Summary"
summary_text = (
    "Senior Mobile Applications Engineer with 5+ years of hands-on experience architecting, building, and "
    "shipping cross-platform iOS, Android, Web, and Sunmi POS applications in Flutter and Dart. Shipped 10 "
    "production applications across the Apple App Store, Google Play, and Sunmi POS Store surpassing 102,000+ "
    "cumulative downloads across FinTech, InsurTech, EdTech, and enterprise platforms—plus a release-ready "
    "30-module real estate app (Proplink) and the open-source formio_kit Flutter SDK (160/160 pub.dev score). "
    "Combines deep core Flutter/Dart mastery (Clean Architecture, Riverpod 3, Bloc/Cubit, mobile security, "
    "payments, and POS hardware) with disciplined AI-augmented engineering workflows to architect, test, and "
    "deploy supporting native OS bridges and full-stack enterprise systems end-to-end."
)

skills_title = "Technical Skills"
skills = [
    (
        "Core Mobile & Architecture",
        "Flutter (iOS, Android, Web/Wasm), Dart, Open-Source SDK Authoring (pub.dev 160/160), Clean Architecture, "
        "SOLID Principles, MVVM, Design Patterns, Multi-Flavor Builds, RTL/LTR & Umm Al-Qura Localization, "
        "Unit, Widget & FakeAsync Testing",
    ),
    (
        "State Management, Data & Routing",
        "Riverpod 3, Bloc / Cubit, Provider, GetX, Freezed, fpdart / Dartz, Dio (Interceptors & OData), "
        "GoRouter (Deep Links), Drift / SQLite (sql-wasm), get_it / Injectable",
    ),
    (
        "FinTech, POS Hardware & Real-Time",
        "Payment Gateways (Moamalat, Sadad, Tadawul, T-Lync, Adfali, Yusser/Yusor, Libyana Pay, LYPAY), Sunmi POS "
        "Thermal Printing (dart:ui Canvas), SignalR, Socket.IO, WebSockets, Agora Live SDK, Pushy MQTT, Firebase "
        "(Firestore, Functions, Secret Manager, Hosting, FCM)",
    ),
    (
        "Mobile Security & AI Integrations",
        "Client-Side AES-256-GCM E2EE, SSL Certificate Pinning, Biometrics (Keychain / "
        "EncryptedSharedPreferences), Firebase App Check (Play Integrity / App Attest), Google Gemini API, "
        "Retell AI Voice Agents, Google ML Kit OCR, Form.io (formio_kit)",
    ),
    (
        "Supporting Interop & Backend (AI-Augmented)",
        "iOS & Android Platform Bridges / Geofencing / Autofill Extensions (Swift, Kotlin, Java), Dart FFI, "
        "ASP.NET Core 10 Clean Architecture & SQL Server / SQLite WAL, Angular RTL Dashboards, "
        "Playwright, Chrome MV3, Automated Testing (xUnit), IIS/Plesk & Git CI/CD",
    ),
]

experience_title = "Work Experience"
jobs = [
    {
        "role": "Senior Flutter Engineer",
        "company": "Management Intelligence Company (MIC)",
        "location": "Riyadh, Saudi Arabia",
        "date": "October 2025 – Present (On-Site)",
        "summary": (
            "Rejoined MIC to lead Flutter mobile architecture (Riverpod 3, Clean Architecture) and complex "
            "enterprise REST/OData integrations, while directing AI-augmented engineering workflows to deliver "
            "supporting native OS extensions and full-stack ASP.NET Core / web production systems."
        ),
        "sections": [
            {
                "header": "Core Flutter, Open-Source SDK & Mobile Applications (Hands-On Architecture & Delivery):",
                "projects": [
                    {
                        "name": "formio_kit (Official Open-Source Flutter Form.io SDK — Apache-2.0)",
                        "links": [
                            ("pub.dev 160/160", "https://pub.dev/packages/formio_kit"),
                            ("Live Wasm Studio", "https://najiezzeldien.github.io/formio_kit/"),
                            ("GitHub", "https://github.com/najiezzeldien/formio_kit"),
                        ],
                        "bullets": [
                            (
                                "Pure-Dart Dynamic Form, Wizard, JSONLogic & FinTech Engine",
                                "Architected and published a zero-WebView/QuickJS Form.io SDK across all 6 "
                                "Flutter platforms & WebAssembly (Android 15/16 16KB-safe) featuring O(1) "
                                "per-node reactivity, pure-Dart JSONLogic & AST JS/moment(...) evaluation, "
                                "BigInt FormioDecimal (SAR ZATCA & 3-decimal LYD), HTTP 422 field-error "
                                "mapping, 100% Dartdoc (617/617), and 80 tests (powering 210+ MIC templates).",
                            ),
                        ],
                    },
                    {
                        "name": "O-Anywhere App (Enterprise Workflow Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/sa/app/o-anywhere/id1599979909?l=ar"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.anyware"),
                        ],
                        "bullets": [
                            (
                                "Ground-Up Flutter Rebuild & OData Workflows",
                                "Rebuilt MIC's legacy multi-tenant mobile client from scratch in Flutter "
                                "(Riverpod 3, GoRouter, Freezed, Clean Architecture) with custom Dio "
                                "auth/tenant interceptors, OData filtering, multi-tier HR, finance, and "
                                "operational approvals, biometric login, and supporting ASP.NET C# "
                                "integrations (Retell AI & LeaseRadar).",
                            ),
                            (
                                "Native Form.io Engine (formio_kit) & AI-Assisted Background Geofencing Bridge",
                                "Replaced the legacy JS WebView with a native Flutter formio_kit engine powering "
                                "210+ production templates (JSONLogic, FormioDecimal, schema localization, "
                                "unified attachment/PDF viewer, integration tests) and integrated an AI-assisted "
                                "Android/iOS background attendance geofencing bridge (Kotlin/Swift platform "
                                "channels with cellular-jump filtering, push-wake, and encrypted token storage).",
                            ),
                        ],
                    },
                    {
                        "name": "AppKey App (Zero-Knowledge Identity Vault & Smart Autofill)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/appkey/id6827119695"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.appkey"),
                        ],
                        "bullets": [
                            (
                                "Flutter E2EE Vault & Gemini Schema Mapping",
                                "Architected the primary Flutter vault (Riverpod 3, Freezed, fpdart, Clean "
                                "Architecture) with client-side AES-256-GCM encryption, biometric unlock, "
                                "FFI secret protection, and Google Gemini API form classification with local "
                                "secret redaction and deterministic fallbacks.",
                            ),
                            (
                                "AI-Augmented Multi-Surface Autofill Delivery",
                                "Directed AI-augmented engineering workflows to integrate native iOS "
                                "Credential Provider (Swift) and Android Autofill/IME keyboard services "
                                "(Kotlin), paired with ASP.NET Core 10 sync APIs and web/Chrome MV3 companions.",
                            ),
                        ],
                    },
                    {
                        "name": "Home Secretary App (AI Voice-Agent & Smart Calling Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/%D8%A7%D9%84%D8%B3%D9%83%D8%B1%D8%AA%D9%8A%D8%B1-%D8%A7%D9%84%D9%85%D9%86%D8%B2%D9%84%D9%8A/id6807824158"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.home_secretary"),
                        ],
                        "bullets": [
                            (
                                "Arabic Dictation State Machine & SignalR AI Calling",
                                "Built the Flutter (Riverpod 3, Freezed, fpdart) client featuring an ar-SA "
                                "streaming dictation engine (watchdog timers, retry recovery, transcript "
                                "stitching), live SignalR call status tracking, WhatsApp OTP, SSL pinning, "
                                "and Umm Al-Qura Hijri/Gregorian scheduling—backed by AI-assisted ASP.NET "
                                "Core services connecting Retell AI phone agents and Gemini NLP.",
                            ),
                        ],
                    },
                    {
                        "name": "Munasiq App (Shared Scheduling Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/%D9%85%D9%86%D8%B3%D9%82/id6758393913"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=com.mic.sharedCalendar"),
                        ],
                        "extra_tag": "Flutter Web (Wasm)",
                        "bullets": [
                            (
                                "Unified Mobile/Web Wasm Sync & Custom Token OTP",
                                "Shipped across iOS, Android, and Flutter Web (Wasm + content hashing on "
                                "Firebase Hosting) with Riverpod 3, Cloud Firestore atomic WriteBatches, "
                                "Drift/SQLite (sql-wasm), Firebase Secret Manager SMS OTP Custom Tokens, "
                                "/join/:groupId auto-join deep links, 3-source Hijri/Gregorian calendar "
                                "merge, and FakeAsync verification tests.",
                            ),
                        ],
                    },
                    {
                        "name": "Proplink App (Real Estate Marketplace — Pre-Launch / Release-Ready)",
                        "extra_tag": "iOS & Android",
                        "bullets": [
                            (
                                "30-Module Flutter Marketplace Architecture",
                                "Engineered a 30-module Flutter real estate client (Riverpod 3, GoRouter, "
                                "fpdart, Clean Architecture, bilingual EN/AR ARB localization) covering "
                                "property search/filtering, virtual tours, broker & owner license "
                                "verification, bookings, messaging, payments, reviews, and native security "
                                "hardening (completed, pending store publication).",
                            ),
                        ],
                    },
                ],
            },
            {
                "header": "AI-Augmented Full-Stack Systems Delivery (Architecture, Specs, Automated Verification & Production Deployment):",
                "projects": [
                    {
                        "name": "",
                        "bullets": [
                            (
                                "DesignCreator (Enterprise Print & Social Card Studio — Live) & LeaseRadar (Integrated with O-Anywhere)",
                                "Architected, verified, and deployed a stateless Zero-DB ASP.NET Core 10 card "
                                "studio (Blueprint Engine v2, Playwright Chromium, offline BiRefNet ONNX WASM "
                                "background removal, Pure Vector/CMYK PDF export, 32 tests) and a plug-and-play "
                                "ASP.NET Core 10 + SQL Server lease-opportunity API (942 auto-seeded "
                                "opportunities, daily drift-safe sync cursor, Swagger/ETag/Rate Limiting, 20 tests).",
                            ),
                            (
                                "Market & Pricing Intelligence Platform & Executive X Account Management Studio",
                                "Delivered a Clean Architecture ASP.NET Core 10 + SQL Server 2022 + Angular "
                                "22 RTL market-pricing intelligence platform (Gemini integration, 171 automated "
                                "xUnit tests) and a Zero-DB-Server ASP.NET Core 10 + SQLite WAL + Official X "
                                "API v2 editorial publishing platform (OAuth 2.0 PKCE, AES-256-GCM token "
                                "encryption, crash-resumable threads, Zero-LOH media upload, RBAC, 8 tests).",
                            ),
                        ],
                    },
                ],
            },
        ],
    },
    {
        "role": "Flutter Engineer",
        "company": "Becom Company",
        "location": "Tripoli, Libya",
        "date": "March 2025 – Present (On-Site: Mar – Sep 2025 | Part-Time Remote: Sep 2025 – Present)",
        "summary": (
            "Developing and maintaining production Android, iOS, and Sunmi POS FinTech and InsurTech applications "
            "while standardizing modular Clean Architecture, multi-gateway payment flows, 26 automated test suites, "
            "SSL pinning, Firebase App Check, and FFI-based client secret protection."
        ),
        "sections": [
            {
                "header": "Key Production Applications at Becom:",
                "projects": [
                    {
                        "name": "Albaraka Insurance App (Multi-Line InsurTech Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/البركة-للتأمين/id6755429999"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=ly.albaraka.insurancep"),
                        ],
                        "bullets": [
                            (
                                "Claims & Wallet Ownership, ML Kit Passport OCR & 6 Payment Rails",
                                "Engineered Claims and Wallet modules end-to-end, built an on-device ML Kit "
                                "MRZ/VIZ passport OCR scanner, unified multi-gateway payment status flows "
                                "across 6 rails (Sadad, Adfali, Tadawul, Yusor Pay, Libyana Pay, Wallet), "
                                "and contributed to Vehicle/Marine/Travel policy workflows, PDF viewing, "
                                "FFI secret protection, and iOS privacy blur (Bloc/Cubit, Clean Architecture).",
                            ),
                        ],
                    },
                    {
                        "name": "Sanad Customer App (B2C FinTech & Digital Services Super-App)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/%D8%B3%D9%86%D9%80%D8%AF/id6749844909"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=ly.becom.sanadcustomers&hl=en"),
                        ],
                        "bullets": [
                            (
                                "26-Module Super-App, Auth-Session Architecture & 6-Gateway Checkout",
                                "Led feature-first Riverpod 3 (Freezed, fpdart) delivery across 26 modules "
                                "(vouchers, eSIMs, QR ticketing, embedded insurance, GECOL meters, sales "
                                "returns, KYC/2FA, downward-truncated 3-decimal LYD wallets), architecting "
                                "auth-session validation, a two-phase 6-gateway checkout (Moamalat, Sadad, "
                                "T-Lync, Adfali, Libyana Pay, Yusser Pay), App Attest / Play Integrity, and "
                                "19 automated test suites.",
                            ),
                        ],
                    },
                    {
                        "name": "Sanad Merchant App (B2B Reseller & POS Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/سند-التاجر/id6770513889"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=ly.becom.sanadmerchantapp"),
                        ],
                        "extra_tag": "Sunmi POS Store",
                        "bullets": [
                            (
                                "23-Module B2B POS, Profit Transfers, Sunmi Thermal Engine & GMS-Free Push",
                                "Architected a 23-module Flutter/Riverpod 3 B2B app (store/pos flavors) with "
                                "sub-reseller hierarchies, prepaid/debt/profit ledgers, profit conversion & "
                                "balance transfers, LYPAY bank-transfer & 5-rail top-ups, a dart:ui Canvas "
                                "RTL thermal receipt engine for Sunmi V2/P2/P3 POS, Socket.IO QR sync, "
                                "GMS-free Pushy MQTT, SSL pinning, and 7 automated test suites.",
                            ),
                        ],
                    },
                    {
                        "name": "Sanad Agent App (Event Gate & Ticket Verification)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/سند-العميل/id6761775476"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=ly.becom.sanadCompany"),
                        ],
                        "bullets": [
                            (
                                "Two-Step QR Gate Check-In State Machine & Multi-Env SSL Pinning",
                                "Built a COMPANY-role check-in app (Riverpod 3, fpdart, mobile_scanner) with "
                                "validate-then-admit state transitions preventing accidental ticket burns, "
                                "camera lifecycle guards, manual code fallback, multi-environment FlavorConfig "
                                "SSL pinning, and iOS privacy/debugger guards.",
                            ),
                        ],
                    },
                ],
            },
        ],
    },
    {
        "role": "Flutter Engineer",
        "company": "Ebtekar Information Systems Company (EISC)",
        "location": "Tripoli, Libya",
        "date": "August 2023 – December 2024",
        "summary": (
            "Full-lifecycle Flutter architecture, development, and store delivery of production Android and "
            "iOS applications for domestic and international clients."
        ),
        "sections": [
            {
                "header": "Key Production Applications at EISC:",
                "projects": [
                    {
                        "name": "Lingo App (EdTech Live Classroom Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/lingo-%D9%84%D9%8A%D9%86%D9%82%D9%88/id1559887910"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=com.ebtekar.lingo"),
                        ],
                        "bullets": [
                            (
                                "Live Interactive Classrooms & On-Demand Learning",
                                "Built live audio/video broadcasting with Agora Interactive Live Streaming, "
                                "real-time classroom events over Laravel WebSockets, recorded lesson playback "
                                "(audioplayers / video_player), and structured student learning paths.",
                            ),
                        ],
                    },
                    {
                        "name": "Shin Aljaw App (Weather & Marine Forecasting Platform)",
                        "links": [
                            ("Apple Store", "https://apps.apple.com/us/app/%D8%B4%D9%86-%D8%A7%D9%84%D8%AC%D9%88/id6503896230?platform=iphone"),
                            ("Google Play", "https://play.google.com/store/apps/details?id=com.ebtekar.shin_aljaw"),
                        ],
                        "bullets": [
                            (
                                "Localized Marine, Weather & Seasonal Modules",
                                "Led end-to-end Flutter development (Riverpod, Dio caching, GoRouter, RTL/LTR "
                                "theming) delivering real-time weather, coastal marine forecasts, trip "
                                "planning, and regional agricultural calendars.",
                            ),
                        ],
                    },
                ],
            },
        ],
    },
    {
        "role": "Flutter Engineer",
        "company": "Management Intelligence Company (MIC)",
        "location": "Riyadh, Saudi Arabia",
        "date": "November 2019 – March 2022",
        "summary": (
            "Full-lifecycle Flutter mobile application development and REST API integration with ASP.NET Core "
            "backends serving 3+ major Saudi real estate enterprises."
        ),
        "sections": [
            {
                "header": "Key Contributions at MIC:",
                "projects": [
                    {
                        "name": "O-Anywhere (v1 Foundation) & Enterprise Workflow Integrations",
                        "bullets": [
                            (
                                "Initial Mobile Architecture & Multi-Channel Alerts",
                                "Contributed to the initial Android/iOS Flutter architecture and core "
                                "task/communication workflows of O-Anywhere; integrated real-time approval "
                                "alerts across Push, WhatsApp, and SMS channels and implemented "
                                "Hijri/Gregorian billing schedule synchronization for Saudi real estate compliance.",
                            ),
                        ],
                    },
                ],
            },
        ],
    },
]

education_title = "Education"
education = [
    {
        "degree": "Master of Science in Information Technology",
        "date": "October 2018",
        "institution": "University of Sciences and Technology — Omdurman, Sudan",
        "details": (
            "Thesis: Data mining in economics — collecting and classifying public sentiment on the Sudanese "
            "economy from Twitter using RapidMiner Studio."
        ),
    },
    {
        "degree": "Bachelor of Science in Computer Science",
        "date": "October 2015",
        "institution": "University of Sciences and Technology — Omdurman, Sudan",
        "details": (
            "Graduation Project: Native Java Android application for encrypted peer-to-peer voice calls over "
            "Wi-Fi Direct."
        ),
    },
]

languages_title = "Languages"
languages = [
    ("Arabic", "Native / Bilingual Proficiency"),
    ("English", "Limited Working Proficiency (Technical Reading & Writing)"),
]


# ---------------------------------------------------------------------------
# 1. HTML GENERATOR (ATS-Safe Arial Typography for Pixel-Perfect 3-Page PDF)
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
        margin: 10.5mm 14.8mm;
    }
    *, *:before, *:after {
        box-sizing: border-box;
    }
    body {
        font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
        color: #1f2328;
        background: #ffffff;
        line-height: 1.36;
        font-size: 12.3px;
        margin: 0;
        padding: 0;
        hyphens: none;
        -webkit-hyphens: none;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }

    /* Header */
    .header {
        text-align: center;
        margin-bottom: 10px;
    }
    .name {
        font-size: 25px;
        font-weight: 700;
        color: #1b436b;
        margin: 0 0 2px 0;
        letter-spacing: -0.2px;
    }
    .title {
        font-size: 14px;
        font-weight: 700;
        color: #1f2328;
        margin: 0 0 5px 0;
    }
    .contact-line {
        font-size: 11.7px;
        color: #24292f;
        line-height: 1.46;
    }
    .contact-line a {
        color: #0969da;
        text-decoration: underline;
    }

    /* Section Headings */
    .section-title {
        font-size: 14px;
        font-weight: 700;
        color: #1b436b;
        text-transform: uppercase;
        letter-spacing: 0.35px;
        margin: 10.5px 0 4px 0;
        padding-bottom: 2.5px;
        border-bottom: 1.5px solid #cbd5e1;
        page-break-after: avoid;
        break-after: avoid;
    }

    /* Paragraphs & Lists */
    p {
        margin: 3.5px 0;
    }
    ul {
        margin: 2.5px 0 5px 0;
        padding-left: 18px;
    }
    li {
        margin-bottom: 2.8px;
        line-height: 1.36;
        page-break-inside: avoid;
        break-inside: avoid;
    }

    /* Work Experience */
    .job-block {
        margin-top: 9px;
    }
    .job-header {
        page-break-after: avoid;
        break-after: avoid;
    }
    .job-title {
        font-size: 13.8px;
        font-weight: 700;
        color: #1b436b;
        margin: 0;
    }
    .job-meta {
        font-size: 11.8px;
        font-style: italic;
        color: #4b5563;
        margin: 1px 0 4px 0;
    }
    .job-summary {
        font-size: 12.7px;
        margin: 2px 0 5px 0;
        color: #24292f;
    }
    .sub-header {
        font-size: 12.6px;
        font-weight: 700;
        color: #1b436b;
        margin: 7px 0 3px 0;
        page-break-after: avoid;
        break-after: avoid;
    }
    .project-block {
        margin-bottom: 4.5px;
    }
    .project-block.keep-project {
        page-break-inside: avoid;
        break-inside: avoid;
    }
    .project-title {
        font-size: 12.8px;
        font-weight: 700;
        color: #111827;
        margin: 5px 0 2px 0;
        page-break-after: avoid;
        break-after: avoid;
    }
    .project-inline-links {
        font-weight: 400;
        font-size: 11.8px;
        color: #4b5563;
    }
    .project-inline-links a {
        color: #0969da;
        text-decoration: underline;
    }

    /* Education & Languages */
    .edu-item {
        margin-bottom: 6px;
        page-break-inside: avoid;
        break-inside: avoid;
    }
    .edu-header {
        font-weight: 700;
        color: #111827;
    }
    .edu-meta {
        color: #4b5563;
        font-style: italic;
    }
    .edu-detail {
        margin-top: 1px;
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
            <a href="{contact_linkedin}">{contact_linkedin_label}</a> | <a href="{contact_github}">{contact_github_label}</a> | <a href="{contact_pubdev}">{contact_pubdev_label}</a> | <a href="{contact_portfolio}">{contact_portfolio_label}</a>
        </div>
    </div>
    """)

    # Professional Summary
    html_parts.append(f"""
    <div class="section-title">{summary_title}</div>
    <p>{summary_text}</p>
    """)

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
            <div class="job-header">
                <div class="job-title">{job['role']} | {job['company']}</div>
                <div class="job-meta">{job['location']} | {job['date']}</div>
            </div>
            <p class="job-summary">{job['summary']}</p>
        """)
        for sec in job["sections"]:
            html_parts.append(f'            <div class="sub-header">{sec["header"]}</div>\n')
            for p in sec["projects"]:
                links_html = ""
                if p.get("links") or p.get("extra_tag"):
                    parts = [f'<a href="{url}">{label}</a>' for label, url in p.get("links", [])]
                    if p.get("extra_tag"):
                        parts.append(f'<span>{p["extra_tag"]}</span>')
                    links_html = f' <span class="project-inline-links">— {" | ".join(parts)}</span>'
                title_html = ""
                block_cls = "project-block"
                if p.get("name"):
                    title_html = f'<div class="project-title">{p["name"]}{links_html}</div>'
                    block_cls = "project-block keep-project"
                html_parts.append(f"""
            <div class="{block_cls}">
                {title_html}
                <ul>
                """)
                for lead, body in p["bullets"]:
                    if lead:
                        html_parts.append(f"                    <li><b>{lead}:</b> {body}</li>\n")
                    else:
                        html_parts.append(f"                    <li>{body}</li>\n")
                html_parts.append("                </ul>\n            </div>\n")
        html_parts.append("        </div>\n")

    # Education
    html_parts.append(f"""
    <div class="section-title">{education_title}</div>
    <ul>
    """)
    for edu in education:
        html_parts.append(f"""
        <li class="edu-item">
            <span class="edu-header">{edu['degree']}</span> <span class="edu-meta">| {edu['date']}</span><br>
            <span>{edu['institution']}</span>
            <div class="edu-detail">{edu['details']}</div>
        </li>
        """)
    html_parts.append("</ul>\n")

    # Languages
    html_parts.append(f"""
    <div class="section-title">{languages_title}</div>
    <ul>
    """)
    for lang_name, lang_level in languages:
        html_parts.append(f"    <li><b>{lang_name}:</b> {lang_level}</li>\n")
    html_parts.append("</ul>\n")

    html_parts.append("""
</body>
</html>
""")

    with open(output_file, "w", encoding="utf-8") as f:
        f.write("".join(html_parts))


# ---------------------------------------------------------------------------
# 2. DOCX GENERATOR (ATS-Compliant Word Document Matching the 3-Page Layout)
# ---------------------------------------------------------------------------
def add_xml_hyperlink(paragraph, text, url, font_size=9.5):
    part = paragraph.part
    r_id = part.relate_to(url, RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)
    new_run = Run(OxmlElement("w:r"), paragraph)
    new_run.text = text
    new_run.font.color.rgb = RGBColor(9, 105, 218)
    new_run.font.underline = True
    new_run.font.name = "Arial"
    new_run.font.size = Pt(font_size)
    hyperlink.append(new_run._element)
    paragraph._p.append(hyperlink)


def set_para_border_bottom(paragraph, color_hex="CBD5E1", sz="10"):
    p = paragraph._p
    pPr = p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), sz)
    bottom.set(qn("w:space"), "3")
    bottom.set(qn("w:color"), color_hex)
    pBdr.append(bottom)
    pPr.append(pBdr)


def generate_docx(filename):
    doc = Document()

    # Standard A4 & ATS-safe margins matching the 3-page PDF budget
    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.45)
        section.bottom_margin = Inches(0.45)
        section.left_margin = Inches(0.58)
        section.right_margin = Inches(0.58)

    NAVY = RGBColor(27, 67, 107)    # #1B436B
    DARK = RGBColor(31, 35, 40)     # #1F2328
    GRAY = RGBColor(75, 85, 99)     # #4B5563

    normal_style = doc.styles["Normal"]
    normal_style.font.name = "Arial"
    normal_style.font.size = Pt(10)
    normal_style.font.color.rgb = DARK

    def add_run(p, text, size=10, bold=False, italic=False, color=DARK):
        run = p.add_run(text)
        run.font.name = "Arial"
        run.font.size = Pt(size)
        run.bold = bold
        run.italic = italic
        run.font.color.rgb = color
        return run

    def add_sec_title(title_text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(3.5)
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.keep_with_next = True
        add_run(p, title_text.upper(), size=11.5, bold=True, color=NAVY)
        set_para_border_bottom(p, "CBD5E1", sz="10")
        return p

    def add_bullet(lead="", body=""):
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.left_indent = Inches(0.22)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(2.0)
        p.paragraph_format.line_spacing = 1.11
        p.paragraph_format.keep_together = True
        if lead:
            add_run(p, f"{lead}: ", size=9.5, bold=True, color=DARK)
        add_run(p, body, size=9.5, bold=False, color=DARK)
        return p

    # --- Header ---
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    add_run(p_name, name, size=21, bold=True, color=NAVY)

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(4.5)
    add_run(p_title, title, size=11.5, bold=True, color=DARK)

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(7)
    p_contact.paragraph_format.line_spacing = 1.22

    add_run(p_contact, f"{contact_location} | Email: ", size=9.5, color=DARK)
    add_xml_hyperlink(p_contact, contact_email, f"mailto:{contact_email}", font_size=9.5)
    add_run(p_contact, f" | Phone: {contact_phone}\n", size=9.5, color=DARK)
    add_xml_hyperlink(p_contact, contact_linkedin_label, contact_linkedin, font_size=9.5)
    add_run(p_contact, " | ", size=9.5, color=DARK)
    add_xml_hyperlink(p_contact, contact_github_label, contact_github, font_size=9.5)
    add_run(p_contact, " | ", size=9.5, color=DARK)
    add_xml_hyperlink(p_contact, contact_pubdev_label, contact_pubdev, font_size=9.5)
    add_run(p_contact, " | ", size=9.5, color=DARK)
    add_xml_hyperlink(p_contact, contact_portfolio_label, contact_portfolio, font_size=9.5)

    # --- Professional Summary ---
    add_sec_title(summary_title)
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(2)
    p_sum.paragraph_format.space_after = Pt(4)
    p_sum.paragraph_format.line_spacing = 1.16
    add_run(p_sum, summary_text, size=9.8, color=DARK)

    # --- Technical Skills ---
    add_sec_title(skills_title)
    for skill_name, skill_val in skills:
        add_bullet(lead=skill_name, body=skill_val)

    # --- Work Experience ---
    add_sec_title(experience_title)
    for job in jobs:
        p_job = doc.add_paragraph()
        p_job.paragraph_format.space_before = Pt(8)
        p_job.paragraph_format.space_after = Pt(0.5)
        p_job.paragraph_format.keep_with_next = True
        add_run(p_job, f"{job['role']} | {job['company']}", size=11, bold=True, color=NAVY)

        p_meta = doc.add_paragraph()
        p_meta.paragraph_format.space_before = Pt(0)
        p_meta.paragraph_format.space_after = Pt(3)
        p_meta.paragraph_format.keep_with_next = True
        add_run(p_meta, f"{job['location']} | {job['date']}", size=9.4, italic=True, color=GRAY)

        p_summary = doc.add_paragraph()
        p_summary.paragraph_format.space_before = Pt(0)
        p_summary.paragraph_format.space_after = Pt(3.5)
        p_summary.paragraph_format.line_spacing = 1.14
        add_run(p_summary, job["summary"], size=9.7, color=DARK)

        for sec in job["sections"]:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(4.5)
            p_sub.paragraph_format.space_after = Pt(2)
            p_sub.paragraph_format.keep_with_next = True
            add_run(p_sub, sec["header"], size=9.8, bold=True, color=NAVY)

            for p_item in sec["projects"]:
                if p_item.get("name"):
                    p_proj = doc.add_paragraph()
                    p_proj.paragraph_format.space_before = Pt(3.5)
                    p_proj.paragraph_format.space_after = Pt(1.5)
                    p_proj.paragraph_format.keep_with_next = True
                    add_run(p_proj, p_item["name"], size=9.8, bold=True, color=DARK)

                    if p_item.get("links") or p_item.get("extra_tag"):
                        add_run(p_proj, " — ", size=9.4, color=GRAY)
                        links_list = p_item.get("links", [])
                        for idx, (label, url) in enumerate(links_list):
                            if idx > 0:
                                add_run(p_proj, " | ", size=9.4, color=GRAY)
                            add_xml_hyperlink(p_proj, label, url, font_size=9.4)
                        if p_item.get("extra_tag"):
                            if links_list:
                                add_run(p_proj, " | ", size=9.4, color=GRAY)
                            add_run(p_proj, p_item["extra_tag"], size=9.4, color=GRAY)

                for lead, body in p_item["bullets"]:
                    add_bullet(lead=lead, body=body)

    # --- Education ---
    add_sec_title(education_title)
    for edu in education:
        p_edu = doc.add_paragraph(style="List Bullet")
        p_edu.paragraph_format.left_indent = Inches(0.24)
        p_edu.paragraph_format.space_before = Pt(2)
        p_edu.paragraph_format.space_after = Pt(0.5)
        p_edu.paragraph_format.line_spacing = 1.14
        p_edu.paragraph_format.keep_with_next = True
        add_run(p_edu, edu["degree"], size=10, bold=True, color=DARK)
        add_run(p_edu, f" | {edu['date']}", size=9.4, italic=True, color=GRAY)

        p_edu_sub = doc.add_paragraph()
        p_edu_sub.paragraph_format.left_indent = Inches(0.42)
        p_edu_sub.paragraph_format.space_before = Pt(0)
        p_edu_sub.paragraph_format.space_after = Pt(3.5)
        p_edu_sub.paragraph_format.line_spacing = 1.14
        add_run(p_edu_sub, f"{edu['institution']}\n{edu['details']}", size=9.6, color=DARK)

    # --- Languages ---
    add_sec_title(languages_title)
    for lang_name, lang_level in languages:
        add_bullet(lead=lang_name, body=lang_level)

    doc.save(filename)


if __name__ == "__main__":
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    html_file = os.path.join(repo_root, "cv_render.html")
    pdf_file = os.path.join(repo_root, "Naji_Ezzeldien_CV.pdf")
    docx_file = os.path.join(repo_root, "Naji_Ezzeldien_CV.docx")

    print("Generating ATS-compliant HTML...")
    generate_html(html_file)

    print("Generating ATS-compliant Word Document (.docx)...")
    generate_docx(docx_file)

    print("Converting HTML to PDF via Headless Chrome...")
    chrome_path = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    cmd = [
        chrome_path,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_file}",
        f"file://{html_file}",
    ]
    subprocess.run(cmd, check=True)

    if os.path.exists(html_file):
        os.remove(html_file)

    print("Both PDF and DOCX successfully generated!")
