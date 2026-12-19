import type { Translations } from '../types';

export const EN_TRANSLATIONS: Translations = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    skills: 'Skills',
    timeline: 'Timeline',
    contact: 'Contact',
  },
  rail: {
    themeTitle: 'Theme',
    themes: {
      sunset: 'Sunset',
      emerald: 'Emerald',
      light: 'Light',
    },
    languageTitle: 'Language',
    turkicGroupTitle: 'Turkic Languages',
    turkicGroupSubtitle: 'Türk Dilləri · 7 dialects',
    back: 'Back',
  },
  dock: {
    projectsLabel: 'Finder · Projects',
    projectsSub: '5 featured systems',
    terminalLabel: 'Terminal',
    terminalSub: 'floating interactive shell',
    skillsLabel: 'Skills & Stack',
    skillsSub: 'AI · Serverless · UI',
    timelineLabel: 'Timeline',
    timelineSub: 'milestones 2023–2026',
    contactLabel: 'Resume & Contact',
    contactSub: 'copy email · download CV',
    themeLabel: 'Atmosphere · Theme',
    themeSubPrefix: 'active',
    restoreHint: 'Click to restore',
    openHint: 'Case study open',
  },
  hero: {
    availability: 'Available for projects',
    kicker: 'Moein Light // Portfolio OS',
    headlineTop: 'Architecting Intelligence',
    swapDefault: 'AI Automation Developer',
    swapActive: 'Building Fast & Clean AI Systems',
    hintDefault: '✦ hover or tap phrase to reveal',
    hintActive: '✦ systems mode active',
    subheadline:
      'I engineer resilient multi-LLM pipelines, serverless autonomous agents, and multimodal voice experiences—crafted inside radiant, tactile glass interfaces.',
    ctaStart: 'Start a Project',
    ctaProjects: 'View Projects',
    floatBtn: 'Float',
  },
  terminal: {
    banner: 'LightOS v2.6 // Interactive Portfolio Shell',
    whoamiOutput:
      'Moein Light — AI Automation Developer\nStatus: ● Available for projects · Multi-LLM Systems & Agents',
    welcomeHint: 'Type "help", "projects", or click a quick chip above.',
    runLabel: 'Run:',
    placeholder: "Type 'help' or a command...",
    cleared: 'Terminal cleared. Type "help" to list commands.',
    helpOutput: [
      'Available commands:',
      '  help        Show this command reference',
      '  about       Who I am & what I build',
      '  projects    Featured AI systems (or: open <project>)',
      '  skills      Core stack across AI, Serverless & UI',
      '  contact     Direct links & email (or: open contact)',
      '  theme       Switch theme: theme sunset | emerald | light',
      '  clear       Clear terminal output',
    ].join('\n'),
    aboutFocus:
      'Focus    : Fast, clean AI systems, multi-LLM pipelines, serverless agents,\n           multimodal voice/memory products, and frosted glass UIs.',
    projectsHeader: 'Featured Systems:',
    projectsTip:
      'Tip: Run "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader", or "open lightos-portfolio".',
    contactTip: 'Tip: Run "open contact" to launch Quick Contact & Resume.',
    themeCurrent: 'Current theme',
    themeSwitched: 'Theme switched to',
    themeUnknown: 'Unknown theme. Try: sunset, emerald, or light.',
    openUsage:
      'Usage: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
    openContactOk: 'Launched Quick Contact & Resume window.',
    openProjectOk: 'Opened case study window for',
    openNotFound: 'No matching project or app found.',
    unknownCmd: 'Command not found. Type "help" for available commands.',
  },
  projects: {
    kicker: '01 // Selected Systems',
    title: 'Featured Projects',
    subtitle:
      'Production AI automation pipelines, serverless multi-LLM agents, multimodal voice systems, cross-platform desktop apps, and this atmospheric web OS. Click Details to inspect architecture.',
    demoBtn: 'Demo',
    githubBtn: 'GitHub',
    sourceBtn: 'Source',
    detailsBtn: 'Details',
    caseStudySuffix: 'Case Study',
    sourceTabLabel: 'Source & Structure',
    liveDemoBtn: 'Live Demo',
    codeBtn: 'Code',
    closedSourceBadge: 'CLOSED SOURCE · PROPRIETARY',
    closedSourceTitle: 'Private Production Codebase',
    closedSourceBody:
      'This system is proprietary and its full source repository is kept private to protect client workflows and internal IP. Below is a sanitized, high-level module layout.',
    structureLabel: 'HIGH-LEVEL MODULE STRUCTURE',
    structureCaption: 'Sanitized architecture overview — no secrets or business logic exposed',
    inquiryTitle: 'Want a live walkthrough or custom build?',
    inquiryBody:
      'Reach out directly on Telegram for a live demo, architecture walkthrough, or collaboration inquiry.',
    telegramCtaBtn: 'Message on Telegram',
    problemLabel: 'THE PROBLEM',
    solutionLabel: 'THE SOLUTION',
    architectureLabel: 'SYSTEM ARCHITECTURE',
    outcomesLabel: 'KEY OUTCOMES',
    stackLabel: 'CORE STACK',
    items: {
      'mr-manager': {
        tagline: 'AI Content Automation & Publishing Pipeline',
        summary:
          'Automated source scraping, brand-tuned LLM rewriting, interactive admin approval queue, smart content calendar, and post-publish analytics.',
        category: 'AI Pipeline',
        status: 'Production',
        problem:
          'Media and technical teams spend 15+ hours weekly tracking industry feeds, filtering duplicate news, adapting copy to brand voice, and manually scheduling posts without centralized analytics.',
        solution:
          'Engineered an end-to-end AI publishing pipeline that monitors curated sources, deduplicates semantically, rewrites drafts using structured prompts, routes them through a one-tap admin approval queue, and publishes on an optimal schedule.',
        architectureSummary:
          'Event-driven asynchronous worker pipeline backed by Redis queues and PostgreSQL state machines, ensuring idempotent scraping and zero duplicate posts.',
        architectureSteps: [
          {
            step: '01',
            title: 'Adaptive Source Ingestion',
            detail: 'Scheduled scrapers collect articles, normalize metadata, and hash embeddings to drop duplicates.',
          },
          {
            step: '02',
            title: 'Brand-Tuned LLM Rewriter',
            detail: 'Multi-pass prompt chains extract key takeaways, format channel-native drafts, and score quality.',
          },
          {
            step: '03',
            title: 'Admin Approval Queue',
            detail: 'Editors review, regenerate tone, edit inline, or one-tap approve from Telegram or web.',
          },
          {
            step: '04',
            title: 'Content Calendar & Analytics',
            detail: 'Optimal slot scheduler dispatches posts automatically and tracks reach, CTR, and topic engagement.',
          },
        ],
        highlights: [
          '92% reduction in manual content curation time',
          'Sub-45s source-to-draft turnaround with semantic deduplication',
          'Human-in-the-loop approval flow with instant tone regeneration',
        ],
      },
      'light-assistent': {
        tagline: 'Serverless Multi-LLM Community Agent',
        summary:
          'Multi-provider AI fallback router with sliding-window chat memory, automated moderation, instant translation, and thread summarization on Serverless Python.',
        category: 'Serverless Agent',
        status: 'Live',
        problem:
          'Active communities need 24/7 AI moderation, cross-language translation, and thread digests—but single-provider bots fail under rate limits, lose context, and waste budget on idle servers.',
        solution:
          'Built a lightweight Serverless Python community agent with automatic multi-provider LLM failover, Redis-backed sliding-window memory, policy-aware moderation guards, and instant summarization.',
        architectureSummary:
          'Zero-idle serverless webhook handlers paired with a deterministic provider circuit breaker (Primary → Secondary → Fast Fallback) and TTL-scoped chat memory.',
        architectureSteps: [
          {
            step: '01',
            title: 'Edge Webhook Ingress',
            detail: 'Validates signatures, rate-limits bursts, and dispatches events with minimal cold-start latency.',
          },
          {
            step: '02',
            title: 'Sliding-Window Chat Memory',
            detail: 'Retrieves recent room context from serverless Redis with automatic token budgeting.',
          },
          {
            step: '03',
            title: 'Multi-LLM Fallback Router',
            detail: 'Routes seamlessly across Gemini, OpenAI, and Groq with health-aware automatic failover.',
          },
          {
            step: '04',
            title: 'Moderation, Translate & Digest',
            detail: 'Runs safety checks, inline multilingual translation, and structured thread recaps on demand.',
          },
        ],
        highlights: [
          '99.95% reply reliability via automatic 3-provider fallback',
          'Zero idle compute cost with pure Serverless Python execution',
          'Real-time multilingual translation & thread catch-up digests',
        ],
      },
      lumivox: {
        tagline: 'Multimodal AI Agent with Memory & Voice',
        summary:
          'Two-stage LLM orchestration with persistent vector long-term memory, expressive neural TTS voice replies, vision understanding, and metered subscription tiers.',
        category: 'Multimodal AI',
        status: 'Flagship',
        problem:
          'Standard chat wrappers forget prior sessions, struggle to balance low-latency replies with deep reasoning, and fragment voice, text, and image workflows.',
        solution:
          'Architected a two-stage LLM pipeline: Stage 1 interprets vision inputs, classifies intent, and recalls long-term vector memories; Stage 2 generates grounded answers streamed into expressive neural TTS voice replies under metered tiers.',
        architectureSummary:
          'Decoupled perception, memory, reasoning, and audio synthesis services tuned for natural conversational latency and reliable per-tier billing.',
        architectureSteps: [
          {
            step: '01',
            title: 'Multimodal Perception Layer',
            detail: 'Normalizes voice notes (STT), images (Vision), and text into a unified turn payload.',
          },
          {
            step: '02',
            title: 'Stage 1: Intent & Vector Memory',
            detail: 'Fast triage model extracts entities and queries vector memory for episodic user context.',
          },
          {
            step: '03',
            title: 'Stage 2: Deep Reasoning & Persona',
            detail: 'Primary LLM crafts nuanced responses while asynchronously distilling new memories.',
          },
          {
            step: '04',
            title: 'Neural TTS & Subscription Tiers',
            detail: 'Streams expressive voice audio replies and enforces tier entitlements and usage metering.',
          },
        ],
        highlights: [
          'Two-stage LLM design lowers latency while improving memory recall',
          'Persistent vector long-term memory with automatic episodic distillation',
          'Native voice-in / TTS voice-out, vision reasoning, and tiered billing',
        ],
      },
      'caa-downloader': {
        tagline: 'Cross-Platform Multi-Connection Download & Media Engine',
        summary:
          'Fast Python & PySide6 desktop download manager for Windows, Linux, and macOS—featuring segmented HTTP/2 acceleration, a 5×17 live Skin Engine (85 combos + RTL), +1,200 media sites, auto-checksum/archive tools, and a Browser Extension.',
        category: 'Desktop & Network',
        status: 'v2.3 · Release',
        problem:
          'Legacy download managers lock users into dated Windows-only UIs, struggle with modern HTTP/2 multiplexing and streaming media platforms, store proxy/session secrets in plaintext, and lack live browser extension dashboards.',
        solution:
          'Engineered a cross-platform Python & Qt6 (PySide6) download engine with dynamic multi-connection HTTP/2 transfers, lazy-mounted 5×17 live skins (~22ms cold import, 67% fewer widgets), +1,200-site media extraction with clip trimming & SponsorBlock, OS-encrypted secrets, and a live RPC Browser Extension.',
        architectureSummary:
          'Modular async HTTP/2 and media worker pipeline backed by thread-isolated SQLite WAL persistence, OS secret encryption (DPAPI), lazy-mounted Qt6 skin trees, and authenticated localhost Native Messaging RPC.',
        architectureSteps: [
          {
            step: '01',
            title: 'Segmented HTTP/2 Engine',
            detail: 'Adaptive multi-connection transfers with per-host semaphores, exponential backoff + jitter, atomic .part reservation, and Snail Mode.',
          },
          {
            step: '02',
            title: 'Lazy 5×17 Skin Engine',
            detail: 'Mounts only the active skin’s Qt6 widget tree—cutting widgets by 67% and cold import to ~22ms across 85 live combos with RTL.',
          },
          {
            step: '03',
            title: 'Media, Checksum & Archives',
            detail: 'Supports +1,200 sites with clip trimming & SponsorBlock, automatic SHA-256/512 verification, and Zip-Slip-safe archive extraction.',
          },
          {
            step: '04',
            title: 'Browser Extension & Native OS',
            detail: 'Chromium/Firefox extension with batch capture & live popup RPC dashboard, plus Windows 11 Taskbar progress and interactive Toasts.',
          },
        ],
        highlights: [
          '5 structural skins × 17 themes (85 live combos) with 67% fewer UI widgets & ~22ms cold bootstrap',
          'Cross-platform releases for Windows, Linux & macOS with DPAPI secret vault & SQLite WAL',
          'Segmented HTTP/2 engine, +1,200 media sites, auto-hash/extract & live Browser Extension',
        ],
      },
      'lightos-portfolio': {
        tagline: 'Interactive Atmospheric Glass OS',
        summary:
          'A high-craft personal portfolio built as a lightweight web OS—featuring velocity-based elastic difference cursor physics, parallax mesh gradients, 3 live themes, an interactive shell terminal, draggable windows, and a 12-language i18n engine with full RTL support.',
        category: 'Web OS · UI Craft',
        status: 'You Are Here',
        problem:
          'Most developer portfolios are either static dark templates or heavy WebGL scenes that hurt readability, lag on laptops, and lack tactile interactive personality.',
        solution:
          'Engineered a lightweight semi-OS React architecture combining hardware-accelerated frosted glass surfaces, scroll-linked parallax mesh orbs, a velocity-deforming mix-blend-difference cursor, draggable macOS windows, and a zero-dependency 12-language i18n & RTL engine.',
        architectureSummary:
          'Pure GPU-composited animations (`transform`, `opacity`, `backdrop-filter`) paired with zero-re-render RAF loops for cursor physics and local card lighting at locked 60–120fps.',
        architectureSteps: [
          {
            step: '01',
            title: 'Elastic Difference Physics',
            detail: 'Frame-rate-normalized RAF loop computes cursor velocity vector, rotating and squashing a mix-blend-difference capsule smoothly.',
          },
          {
            step: '02',
            title: 'Luminous 3-Theme Glass Engine',
            detail: 'CSS custom properties smoothly transition Sunset, Emerald, and Light Frosted mesh orbs and frosted surfaces without layout reflows.',
          },
          {
            step: '03',
            title: 'Draggable OS Window Manager',
            detail: 'Context-driven z-index stack powers the Hero/floating Terminal, Quick Contact, and Case Study modals with dock minimize/restore.',
          },
          {
            step: '04',
            title: '12-Language i18n & RTL Mirroring',
            detail: 'Typed locale dictionaries with nested Turkic dialect menu, automatic `dir="rtl"` mirroring, and Arabic/Azerbaijani webfont switching.',
          },
        ],
        highlights: [
          'Locked 60–120fps motion via direct DOM RAF transforms & GPU compositing',
          'Full 12-language localization with nested Turkic family & native RTL mirroring',
          'True frosted glass UI across Sunset, Emerald, and Light Frosted atmospheres',
        ],
      },
    },
  },
  skills: {
    kicker: '02 // Capabilities',
    title: 'Tech Stack & Tools',
    subtitle:
      'Carefully chosen primitives for low-latency AI orchestration, resilient serverless APIs, and tactile frosted-glass frontends.',
    categories: {
      ai: 'AI & Automation',
      backend: 'Backend & Serverless',
      frontend: 'Frontend & UI',
      infra: 'Tools & Infra',
    },
  },
  timeline: {
    kicker: '03 // Trajectory',
    title: 'Milestones',
    subtitle:
      'Evolution from product frontend craft into full-stack AI automation and autonomous multimodal systems.',
    items: [
      {
        year: '2026',
        role: 'Independent AI & Systems Architect',
        org: 'Lumivox, CAA Downloader & Bespoke Systems',
        summary:
          'Building multimodal voice-and-memory AI agents, cross-platform HTTP/2 desktop & browser tools, and atmospheric interactive web OS experiences.',
        tag: 'CURRENT',
      },
      {
        year: '2025',
        role: 'AI Automation & Serverless Engineer',
        org: 'Mr.Manager & Light-Assistent',
        summary:
          'Shipped production content automation pipelines and resilient serverless multi-LLM community agents serving real-time workflows with zero idle cost.',
        tag: 'SYSTEMS',
      },
      {
        year: '2024',
        role: 'Full-Stack Automation Developer',
        org: 'Client Workflows & Bots',
        summary:
          'Specialized in LLM orchestration, adaptive scraping pipelines, Telegram/webhook ecosystems, and Python/FastAPI microservices.',
        tag: 'AUTOMATION',
      },
      {
        year: '2023',
        role: 'Frontend & Product Developer',
        org: 'Web Applications & UI Engineering',
        summary:
          'Focused on crisp React interfaces, modern design systems, fluid motion craft, and API-driven product experiences.',
        tag: 'FOUNDATIONS',
      },
    ],
  },
  contact: {
    kicker: '04 // CONNECT',
    statusOpen: 'Open for select collaborations',
    title: "Let's build something fast & intelligent.",
    subtitle:
      'Have an AI workflow, multi-LLM agent, or interactive product in mind? Reach out via Telegram, X, or Email—or launch the Quick Contact window.',
    copyEmail: 'Copy Email',
    copied: 'Copied!',
    emailMe: 'Email',
    quickFormBtn: 'Quick Form / CV',
    windowTitle: 'Quick Contact & Resume',
    oneClickEmail: 'One-Click Email',
    copyBtn: 'Copy',
    cvLabel: 'Curriculum Vitae',
    resumeTitle: 'Resume · 2026',
    downloadBtn: 'Download',
    savedBtn: 'Saved',
    nameLabel: 'Your Name',
    namePlaceholder: 'Alex Rivera',
    emailLabel: 'Email Address',
    emailPlaceholder: 'alex@studio.ai',
    messageLabel: 'Project Brief / Message',
    messagePlaceholder: 'Tell me about the AI workflow, agent, or product you want to build...',
    sendBtn: 'Send Message',
    sentTitle: 'Brief received — thanks!',
    sentBody:
      'Your message has been queued. I typically respond within 24 hours via Email or Telegram.',
    sendAnother: 'Send another note',
    dragHint: 'drag',
  },
};
