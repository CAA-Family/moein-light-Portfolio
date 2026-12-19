import { SITE_CONFIG } from '../config/siteConfig';

export type ThemeId = 'sunset' | 'emerald' | 'light';

export interface ThemeConfig {
  id: ThemeId;
  label: string;
  shortLabel: string;
  description: string;
  previewGradient: string;
  accentHex: string;
  trailPrimary: string;
  trailSecondary: string;
  trailGlow: string;
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'sunset',
    label: 'Sunset',
    shortLabel: 'Sunset',
    description: 'Luminous twilight with sunset orange, violet & sky orbs',
    previewGradient: 'linear-gradient(135deg, #FF7E5F 0%, #A855F7 52%, #38BDF8 100%)',
    accentHex: '#FF9A76',
    trailPrimary: '#FF7E5F',
    trailSecondary: '#A855F7',
    trailGlow: 'rgba(255, 126, 95, 0.42)',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    shortLabel: 'Emerald',
    description: 'Radiant emerald lagoon, aqua teal & sky glass glow',
    previewGradient: 'linear-gradient(135deg, #34D399 0%, #2DD4BF 50%, #38BDF8 100%)',
    accentHex: '#5EEAD4',
    trailPrimary: '#34D399',
    trailSecondary: '#38BDF8',
    trailGlow: 'rgba(52, 211, 153, 0.42)',
  },
  {
    id: 'light',
    label: 'Light Frosted',
    shortLabel: 'Light',
    description: 'Bright airy pastel atmosphere with frosted white glass',
    previewGradient: 'linear-gradient(135deg, #FDE68A 0%, #F9A8D4 50%, #7DD3FC 100%)',
    accentHex: '#7C3AED',
    trailPrimary: '#8B5CF6',
    trailSecondary: '#F97316',
    trailGlow: 'rgba(139, 92, 246, 0.32)',
  },
];

export type ProjectId =
  | 'mr-manager'
  | 'light-assistent'
  | 'lumivox'
  | 'caa-downloader'
  | 'lightos-portfolio';

export interface SourceTreeEntry {
  path: string;
  note: string;
}

export interface ProjectMeta {
  id: ProjectId;
  name: string;
  year: string;
  tech: string[];
  demoUrl: string;
  isOpenSource: boolean;
  githubUrl?: string;
  sourceRoot?: string;
  sourceStructure?: SourceTreeEntry[];
  previewVariant: ProjectId;
  bentoClass: string;
}

export const PROJECTS: ProjectMeta[] = [
  {
    id: 'mr-manager',
    name: 'Mr.Manager',
    year: '2025',
    tech: ['Python', 'FastAPI', 'OpenAI / Claude', 'PostgreSQL', 'Redis', 'Telegram API'],
    demoUrl: 'https://t.me/CAA_Light',
    isOpenSource: false,
    sourceRoot: 'mr-manager/',
    sourceStructure: [
      { path: 'bot.py', note: 'Bot entry point & command routing' },
      { path: 'content_generator.py', note: 'Brand-tuned LLM rewriting pipeline' },
      { path: 'content_dedup.py', note: 'Semantic deduplication & source guard' },
      { path: 'post_queue.py', note: 'Admin approval queue & revision flow' },
      { path: 'content_calendar.py', note: 'Scheduled publishing & recurring jobs' },
      { path: 'analytics_manager.py', note: 'Post-publish reach & usage analytics' },
      { path: 'database.py', note: 'Persistent state & content registry' },
      { path: 'serverless/', note: 'Edge/cloud companion handlers' },
      { path: 'tests/', note: 'Automated pipeline & editorial test suite' },
    ],
    previewVariant: 'mr-manager',
    bentoClass: 'lg:col-span-7',
  },
  {
    id: 'light-assistent',
    name: 'Light-Assistent',
    year: '2025',
    tech: ['Python', 'Serverless', 'Multi-LLM Router', 'Upstash Redis', 'Webhooks'],
    demoUrl: 'https://t.me/CAA_Light',
    isOpenSource: false,
    sourceRoot: 'light-assistent/',
    sourceStructure: [
      { path: 'worker/src/router.js', note: 'Webhook ingress & request dispatch' },
      { path: 'worker/src/ai.js', note: 'Multi-LLM provider failover router' },
      { path: 'worker/src/agent.js', note: 'Community assistant & moderation flow' },
      { path: 'worker/src/kv.js', note: 'Sliding-window memory & rate limits' },
      { path: 'worker/src/scheduled.js', note: 'Periodic digests & scheduled tasks' },
      { path: 'cloud-functions/', note: 'Serverless endpoints, handlers & jobs' },
      { path: 'core/', note: 'Python bot runtime & localization strings' },
    ],
    previewVariant: 'light-assistent',
    bentoClass: 'lg:col-span-5',
  },
  {
    id: 'lumivox',
    name: 'Lumivox',
    year: '2026',
    tech: ['Python', 'TypeScript', 'Two-Stage LLM', 'Vector Memory', 'Neural TTS', 'Vision AI'],
    demoUrl: 'https://t.me/CAA_Light',
    isOpenSource: false,
    sourceRoot: 'lumivox/',
    sourceStructure: [
      { path: 'main.py', note: 'Application bootstrap & lifecycle' },
      { path: 'ai/', note: 'Two-stage LLM, vector memory, vision & TTS' },
      { path: 'bot/', note: 'Interaction handlers, rate limits & tiers' },
      { path: 'characters/', note: 'Persona registry, lore & language rules' },
      { path: 'background/', note: 'Autonomous routines & async life loops' },
      { path: 'channels/', note: 'Multi-channel transport & auth adapters' },
      { path: 'state/', note: 'Persistent database models & evolution' },
      { path: 'i18n/', note: 'Multilingual strings & response styles' },
      { path: 'tests/', note: 'Companion core, media & regression suite' },
    ],
    previewVariant: 'lumivox',
    bentoClass: 'lg:col-span-5',
  },
  {
    id: 'caa-downloader',
    name: 'CAA Downloader',
    year: '2026',
    tech: [
      'Python',
      'PySide6 (Qt6)',
      'HTTP/2 Engine',
      'FFmpeg',
      'SQLite WAL',
      'Browser Extension',
    ],
    demoUrl: 'https://github.com/CAA-Family/CAA-Downloader/releases',
    isOpenSource: true,
    githubUrl: 'https://github.com/CAA-Family/CAA-Downloader',
    previewVariant: 'caa-downloader',
    bentoClass: 'lg:col-span-7',
  },
  {
    id: 'lightos-portfolio',
    name: 'LightOS Portfolio',
    year: '2026',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'i18n'],
    demoUrl: '#home',
    isOpenSource: true,
    githubUrl: 'https://github.com/CAA-Family/moein-light-Portfolio',
    previewVariant: 'lightos-portfolio',
    bentoClass: 'lg:col-span-12',
  },
];

export interface SkillItem {
  name: string;
  brandColor: string;
}

export interface SkillCategoryMeta {
  key: 'ai' | 'backend' | 'frontend' | 'infra';
  tag: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    key: 'ai',
    tag: '01 // INTELLIGENCE',
    skills: [
      { name: 'OpenAI API', brandColor: '#10A37F' },
      { name: 'Anthropic Claude', brandColor: '#D97757' },
      { name: 'Google Gemini', brandColor: '#4285F4' },
      { name: 'LangGraph & Agents', brandColor: '#38BDF8' },
      { name: 'RAG & Vector DBs', brandColor: '#A855F7' },
      { name: 'Neural TTS / STT', brandColor: '#F472B6' },
      { name: 'Prompt Engineering', brandColor: '#F59E0B' },
      { name: 'Workflow Automation', brandColor: '#FB923C' },
    ],
  },
  {
    key: 'backend',
    tag: '02 // SYSTEMS',
    skills: [
      { name: 'Python', brandColor: '#3776AB' },
      { name: 'FastAPI', brandColor: '#009688' },
      { name: 'Node.js', brandColor: '#5FA04E' },
      { name: 'Serverless Functions', brandColor: '#FD5750' },
      { name: 'PostgreSQL', brandColor: '#4169E1' },
      { name: 'Redis / Upstash', brandColor: '#DC382D' },
      { name: 'Telegram Bot API', brandColor: '#26A5E4' },
      { name: 'REST & Webhooks', brandColor: '#6366F1' },
      { name: 'HTTP/2 & SQLite WAL', brandColor: '#0EA5E9' },
    ],
  },
  {
    key: 'frontend',
    tag: '03 // INTERFACES',
    skills: [
      { name: 'React', brandColor: '#61DAFB' },
      { name: 'TypeScript', brandColor: '#3178C6' },
      { name: 'Tailwind CSS', brandColor: '#06B6D4' },
      { name: 'Framer Motion', brandColor: '#E11D48' },
      { name: 'Next.js', brandColor: '#E2E8F0' },
      { name: 'Vite', brandColor: '#BD34FE' },
      { name: 'PySide6 / Qt6', brandColor: '#41CD52' },
      { name: 'Browser Extensions', brandColor: '#38BDF8' },
    ],
  },
  {
    key: 'infra',
    tag: '04 // DEPLOYMENT',
    skills: [
      { name: 'Docker', brandColor: '#2496ED' },
      { name: 'Vercel', brandColor: '#F8FAFC' },
      { name: 'Cloudflare Workers', brandColor: '#F38020' },
      { name: 'Git & GitHub Actions', brandColor: '#F05032' },
      { name: 'Linux & Nginx', brandColor: '#FCC624' },
      { name: 'Cross-Platform Builds', brandColor: '#22C55E' },
      { name: 'Stripe Billing', brandColor: '#635BFF' },
    ],
  },
];

export const PROFILE = SITE_CONFIG;

export const RESUME_TEXT = `MOEIN LIGHT — AI AUTOMATION DEVELOPER & SYSTEMS ARCHITECT
Email: ${SITE_CONFIG.email}
Telegram: ${SITE_CONFIG.socials.telegram}
X: ${SITE_CONFIG.socials.x}
GitHub: ${SITE_CONFIG.socials.github}
Location: ${SITE_CONFIG.location}

SUMMARY
AI Automation Developer & Systems Architect specializing in fast, clean, production-grade software: multi-LLM pipelines, autonomous content engines, serverless Python agents, multimodal voice & memory architectures, cross-platform desktop/network engines, and atmospheric frosted-glass web interfaces.

FEATURED PROJECTS
1. Mr.Manager — AI Content Automation & Publishing Pipeline
   - Automated source scraping, semantic deduplication, brand-tuned LLM rewriting, admin approval queue, content calendar, and post-publish analytics.
   - Stack: Python, FastAPI, OpenAI/Claude, PostgreSQL, Redis, Telegram API.

2. Light-Assistent — Serverless Multi-LLM Community Agent
   - Multi-provider AI fallback routing, sliding-window chat memory, automated moderation, translation, and thread summarization running on Serverless Python.
   - Stack: Python, Serverless, Multi-LLM Router, Upstash Redis, Webhooks.

3. Lumivox — Multimodal AI Agent with Memory & Voice
   - Two-stage LLM pipeline, persistent vector long-term memory, neural TTS voice responses, vision understanding, and metered subscription tiers.
   - Stack: Python, TypeScript, Two-Stage LLM, Vector Memory, Neural TTS, Vision AI.

4. CAA Downloader (v2.3) — Cross-Platform Multi-Connection Download & Media Engine
   - Segmented HTTP/2 download manager & +1,200-site media extractor for Windows, Linux, and macOS with a lazy-mounted 5×17 Skin Engine (85 live combos, 67% fewer widgets, ~22ms cold import, RTL), DPAPI secret vault, auto-checksum/archive extraction, and Native Messaging Browser Extension.
   - Stack: Python, PySide6 (Qt6), HTTP/2 Engine, FFmpeg, SQLite WAL, Browser Extension.
   - GitHub: https://github.com/CAA-Family/CAA-Downloader

5. LightOS Portfolio — Interactive Atmospheric Glass OS
   - Lightweight web OS portfolio with velocity-based elastic difference cursor physics, parallax mesh gradients, 3 live themes, interactive terminal, draggable OS windows, and a 12-language i18n engine with RTL support.
   - Stack: React, TypeScript, Tailwind CSS, Framer Motion, i18n.
`;
