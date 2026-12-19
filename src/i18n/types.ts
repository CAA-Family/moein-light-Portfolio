export type LocaleId =
  | 'en'
  | 'ar'
  | 'de'
  | 'fr'
  | 'es'
  | 'tr'
  | 'az'
  | 'az-IR'
  | 'kk'
  | 'uz'
  | 'tk'
  | 'ky';

export interface LanguageOption {
  id: LocaleId;
  nativeName: string;
  englishName: string;
  shortCode: string;
  dir: 'ltr' | 'rtl';
  group: 'primary' | 'turkic';
}

export interface ProjectTranslation {
  tagline: string;
  summary: string;
  category: string;
  status: string;
  problem: string;
  solution: string;
  architectureSummary: string;
  architectureSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  highlights: string[];
}

export interface TimelineTranslation {
  year: string;
  role: string;
  org: string;
  summary: string;
  tag: string;
}

export interface Translations {
  nav: {
    home: string;
    projects: string;
    skills: string;
    timeline: string;
    contact: string;
  };
  rail: {
    themeTitle: string;
    themes: {
      sunset: string;
      emerald: string;
      light: string;
    };
    languageTitle: string;
    turkicGroupTitle: string;
    turkicGroupSubtitle: string;
    back: string;
  };
  dock: {
    projectsLabel: string;
    projectsSub: string;
    terminalLabel: string;
    terminalSub: string;
    skillsLabel: string;
    skillsSub: string;
    timelineLabel: string;
    timelineSub: string;
    contactLabel: string;
    contactSub: string;
    themeLabel: string;
    themeSubPrefix: string;
    restoreHint: string;
    openHint: string;
  };
  hero: {
    availability: string;
    kicker: string;
    headlineTop: string;
    swapDefault: string;
    swapActive: string;
    hintDefault: string;
    hintActive: string;
    subheadline: string;
    ctaStart: string;
    ctaProjects: string;
    floatBtn: string;
  };
  terminal: {
    banner: string;
    whoamiOutput: string;
    welcomeHint: string;
    runLabel: string;
    placeholder: string;
    cleared: string;
    helpOutput: string;
    aboutFocus: string;
    projectsHeader: string;
    projectsTip: string;
    contactTip: string;
    themeCurrent: string;
    themeSwitched: string;
    themeUnknown: string;
    openUsage: string;
    openContactOk: string;
    openProjectOk: string;
    openNotFound: string;
    unknownCmd: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    demoBtn: string;
    githubBtn: string;
    sourceBtn: string;
    detailsBtn: string;
    caseStudySuffix: string;
    sourceTabLabel: string;
    liveDemoBtn: string;
    codeBtn: string;
    closedSourceBadge: string;
    closedSourceTitle: string;
    closedSourceBody: string;
    structureLabel: string;
    structureCaption: string;
    inquiryTitle: string;
    inquiryBody: string;
    telegramCtaBtn: string;
    problemLabel: string;
    solutionLabel: string;
    architectureLabel: string;
    outcomesLabel: string;
    stackLabel: string;
    items: {
      'mr-manager': ProjectTranslation;
      'light-assistent': ProjectTranslation;
      lumivox: ProjectTranslation;
      'caa-downloader': ProjectTranslation;
      'lightos-portfolio': ProjectTranslation;
    };
  };
  skills: {
    kicker: string;
    title: string;
    subtitle: string;
    categories: {
      ai: string;
      backend: string;
      frontend: string;
      infra: string;
    };
  };
  timeline: {
    kicker: string;
    title: string;
    subtitle: string;
    items: TimelineTranslation[];
  };
  contact: {
    kicker: string;
    statusOpen: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    copied: string;
    emailMe: string;
    quickFormBtn: string;
    windowTitle: string;
    oneClickEmail: string;
    copyBtn: string;
    cvLabel: string;
    resumeTitle: string;
    downloadBtn: string;
    savedBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sentTitle: string;
    sentBody: string;
    sendAnother: string;
    dragHint: string;
  };
}
