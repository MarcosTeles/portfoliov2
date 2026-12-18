export type Lang = 'pt' | 'en';

export const LANGUAGES: Lang[] = ['pt', 'en'];

const DICT = {
  pt: {
    skipToContent: 'Pular para o conteúdo principal',
    siteTitle: 'Marcos Teles · Product Designer Sênior',
    siteDescription:
      'Product Designer Sênior especialista em sistemas B2B complexos, Design Systems com tokens e fluxos com IA.',
    nav: {
      cases: 'Cases',
      resume: 'Currículo',
      feed: 'Sobre & Notas',
      back: 'Voltar',
      menu: 'Menu',
      closeMenu: 'Fechar menu',
      language: 'Idioma',
      appearance: 'Aparência',
      light: 'Claro',
      dark: 'Escuro',
      switchToDark: 'Ativar modo escuro',
      switchToLight: 'Ativar modo claro',
    },
    home: {
      eyebrow: 'PRODUCT DESIGNER SÊNIOR · B2B SAAS · DESIGN SYSTEMS · IA',
      heroTitle: 'Clareza de produto para sistemas B2B complexos e interfaces escaláveis.',
      heroLead:
        'Mais de 10 anos conectando descoberta, arquitetura de informação, Design Tokens e execução front-end em produtos de viagens corporativas, telemetria, e-commerce industrial e FinTech.',
      primaryCta: 'Abrir currículo & PDF',
      secondaryCta: 'Ver todos os cases',
      showcaseEyebrow: '01 · VITRINE PRINCIPAL',
      showcaseTitle: 'Cases selecionados',
      readCase: 'Ler case completo',
      wipEyebrow: '02 · CONSTRUÇÃO EM PÚBLICO & CRAFT',
      wipTitle: 'Experimentos técnicos e galeria visual',
      galleryTitle: 'Galeria visual',
      galleryOpenLightbox: 'Abrir imagem ampliada',
      feedEyebrow: '03 · SOBRE & NOTAS',
      feedTitle: 'Pensamento em voz alta',
      feedCta: 'Abrir feed completo',
      resumeReadyNote:
        'Currículo atualizado disponível agora em português e inglês enquanto os novos cases entram no ar em ciclos incrementais.',
    },
    cases: {
      allTitle: 'Todos os cases',
      allSubtitle: 'Projetos reais, estudos de decisão estratégica e arquitetura de interfaces.',
      roleContextLabel: 'Atuação & Escopo',
      resultLabel: 'Resultado verificado',
      constraintLabel: 'Restrição real',
      decisionLabel: 'Decisão central',
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      chaptersNavLabel: 'Navegação de capítulos do case',
      expandScreen: 'Ampliar tela',
      closeLightbox: 'Fechar tela',
      optionDiscarded: 'Alternativa descartada',
      optionChosen: 'Alternativa escolhida',
      reflectionLabel: 'Reflexão / O que faria diferente',
      nextPieceLabel: 'Próxima peça',
      continueCta: 'Continuar',
    },
    gallery: {
      prevSlide: 'Slide anterior',
      nextSlide: 'Próximo slide',
      pauseAuto: 'Pausar troca automática',
      playAuto: 'Retomar troca automática',
      closeModal: 'Fechar visualização',
      dialogTitleFallback: 'Visualização da galeria',
    },
    resume: {
      title: 'Marcos Rafael Mendes Teles',
      roleSubtitle: 'Product Designer Sênior | B2B SaaS & Sistemas Complexos | Design System',
      locationOnly: 'Belo Horizonte, MG',
      phoneLabel: '+55 (31) 99239-9536',
      emailLabel: 'ux.marcosteles@gmail.com',
      linkedinLabel: 'linkedin.com/in/marcosrmteles',
      downloadPdf: 'Baixar currículo',
      summaryTitle: 'Resumo Profissional',
      experienceTitle: 'Experiência Profissional',
      attachedCasesLabel: 'Cases relacionados:',
      skillsTitle: 'Competências & Ferramentas',
      educationTitle: 'Formação & Certificações',
      languagesTitle: 'Idiomas',
      ndaCardTitle: 'Protegido por NDA',
      ndaCardSubtitle: 'Telas e fluxos confidenciais',
    },
    feed: {
      eyebrow: 'DIÁRIO DE PRODUTO & PERSONAS',
      title: 'Sobre & Notas',
      subtitle: 'Conversas curtas entre personagens de produto, design, código e usuário real.',
      allFilter: 'Todos',
      replyingTo: 'Em resposta a',
      charactersTitle: 'Personagens do feed',
    },
    footer: {
      availability: 'Disponível para posições remotas (Brasil e Exterior) · B2B SaaS, Design Systems & IA.',
      copyright: '© 2026 Marcos Teles. Construído com tokens semânticos e HTML limpo.',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    siteTitle: 'Marcos Teles · Senior Product Designer',
    siteDescription:
      'Senior Product Designer specialized in complex B2B SaaS systems, tokenized Design Systems, and AI workflows.',
    nav: {
      cases: 'Case Studies',
      resume: 'Resume',
      feed: 'About & Notes',
      back: 'Back',
      menu: 'Menu',
      closeMenu: 'Close menu',
      language: 'Language',
      appearance: 'Appearance',
      light: 'Light',
      dark: 'Dark',
      switchToDark: 'Switch to dark theme',
      switchToLight: 'Switch to light theme',
    },
    home: {
      eyebrow: 'SENIOR PRODUCT DESIGNER · B2B SAAS · DESIGN SYSTEMS · AI',
      heroTitle: 'Product clarity for complex B2B systems and scalable design engineering.',
      heroLead:
        'Over 10 years bridging product discovery, dense information architecture, semantic Design Tokens, and front-end execution across corporate travel, telemetry, B2B e-commerce, and FinTech.',
      primaryCta: 'Open Resume & PDF',
      secondaryCta: 'View all case studies',
      showcaseEyebrow: '01 · SELECTED WORK',
      showcaseTitle: 'Featured case studies',
      readCase: 'Read full case study',
      wipEyebrow: '02 · BUILDING IN PUBLIC & CRAFT',
      wipTitle: 'Work in progress & visual craft gallery',
      galleryTitle: 'Visual craft gallery',
      galleryOpenLightbox: 'Open fullscreen preview',
      feedEyebrow: '03 · ABOUT & NOTES',
      feedTitle: 'Thinking out loud',
      feedCta: 'Open full notes feed',
      resumeReadyNote:
        'Up-to-date resume available now in English and Portuguese while curated case studies roll out in incremental releases.',
    },
    cases: {
      allTitle: 'All case studies',
      allSubtitle: 'Production B2B SaaS work, strategic trade-off studies, and system design.',
      roleContextLabel: 'Role & Scope',
      resultLabel: 'Verified outcome',
      constraintLabel: 'Real constraint',
      decisionLabel: 'Core decision',
      beforeLabel: 'Before',
      afterLabel: 'After',
      chaptersNavLabel: 'Case study chapters',
      expandScreen: 'Expand screen',
      closeLightbox: 'Close preview',
      optionDiscarded: 'Discarded option',
      optionChosen: 'Chosen option',
      reflectionLabel: 'Reflection / What I would do differently',
      nextPieceLabel: 'Next case study',
      continueCta: 'Continue',
    },
    gallery: {
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      pauseAuto: 'Pause auto-advance',
      playAuto: 'Resume auto-advance',
      closeModal: 'Close preview',
      dialogTitleFallback: 'Gallery preview',
    },
    resume: {
      title: 'Marcos Rafael Mendes Teles',
      roleSubtitle: 'Senior Product Designer | B2B SaaS & Complex Systems | Design Systems',
      locationOnly: 'Belo Horizonte, Brazil',
      phoneLabel: '+55 (31) 99239-9536',
      emailLabel: 'ux.marcosteles@gmail.com',
      linkedinLabel: 'linkedin.com/in/marcosrmteles',
      downloadPdf: 'Download resume',
      summaryTitle: 'Professional Summary',
      experienceTitle: 'Work Experience',
      attachedCasesLabel: 'Related case studies:',
      skillsTitle: 'Skills & Tooling',
      educationTitle: 'Education & Certifications',
      languagesTitle: 'Languages',
      ndaCardTitle: 'Protected under NDA',
      ndaCardSubtitle: 'Confidential screens & flows',
    },
    feed: {
      eyebrow: 'PRODUCT JOURNAL & PERSONAS',
      title: 'About & Notes',
      subtitle: 'Short threads between product, design, engineering, and end-user characters.',
      allFilter: 'All',
      replyingTo: 'Replying to',
      charactersTitle: 'Feed characters',
    },
    footer: {
      availability: 'Open to remote roles (Global & Brazil) · B2B SaaS, Design Systems & AI.',
      copyright: '© 2026 Marcos Teles. Built with semantic design tokens and clean static HTML.',
    },
  },
} as const;

export type UiDictionary = typeof DICT.pt;

export function getUi(lang: Lang): UiDictionary {
  return (DICT[lang] ?? DICT.pt) as UiDictionary;
}

export function getAlternatePath(pathname: string, targetLang: Lang): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (/^\/(pt|en)(\/|$)/.test(normalized)) {
    return normalized.replace(/^\/(pt|en)(?=\/|$)/, `/${targetLang}`);
  }
  return `/${targetLang}/`;
}
