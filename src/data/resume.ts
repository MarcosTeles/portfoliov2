import type { Lang } from '../i18n/ui';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  context: string;
  ndaRestricted?: boolean;
  bullets: string[];
  attachedCaseSlugs?: string[];
}

export interface SkillGroup {
  label: string;
  items: string;
}

export interface EducationItem {
  title: string;
  institution: string;
}

export interface ResumeData {
  summary: string;
  linkedinUrl: string;
  portfolioUrl: string;
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
  languages: string[];
}

const RESUME_CONTENT: Record<Lang, ResumeData> = {
  pt: {
    summary:
      'Product Designer há 5 anos e com mais de 10 anos de experiência em design, especializado na concepção, evolução e governança de produtos digitais B2B SaaS e sistemas de alta complexidade. Atuação ponta a ponta, desde a descoberta contínua e pesquisa com usuários até a arquitetura da informação, prototipação e entrega técnica em estreita colaboração com Engenharia e Produto. Forte vivência na estruturação de Design Systems com Figma avançado e Design Tokens semânticos, além de base prática em front-end (HTML, CSS, JavaScript) garantindo acessibilidade WCAG e viabilidade técnica.',
    linkedinUrl: 'https://linkedin.com/in/marcosrmteles',
    portfolioUrl: 'https://marcosteles.digital',
    experiences: [
      {
        id: 'maxtrack',
        company: 'MaxTrack · B2B SaaS, Gestão Operacional de Frotas',
        role: 'Product Designer',
        period: 'Fev 2026 – Presente',
        context:
          'Plataforma integrada de hardware e software para gestão operacional (ecossistema de 4 produtos desenvolvidos por 3 times ágeis).',
        ndaRestricted: true,
        bullets: [
          'Liderança na estruturação, componentização e governança de Design System multiplataforma para 4 produtos simultâneos (web, mobile e sistemas embarcados).',
          'Reestruturação semântica de Design Tokens e documentação de estados e variações, reduzindo ruídos de handoff com Engenharia.',
          'Condução de pesquisas, testes de usabilidade e jornadas de alta fidelidade no Figma para simplificar dados operacionais densos.',
        ],
      },
      {
        id: 'consultoria',
        company: 'Consultoria Independente (UX / Produto)',
        role: 'Product Designer',
        period: 'Mai 2025 – Fev 2026',
        context: 'Consultoria e auditoria técnica de experiência e acessibilidade em plataforma SaaS de RH.',
        bullets: [
          'Auditoria técnica aprofundada de usabilidade e acessibilidade digital (critérios WCAG) avaliando interfaces web responsivas.',
          'Diagnósticos heurísticos nos fluxos mais críticos, refinando arquitetura da informação e UX Writing.',
          'Entrega de relatórios executivos priorizados por esforço e impacto de negócio junto a lideranças de Produto e Engenharia.',
        ],
      },
      {
        id: 'onfly',
        company: 'Onfly S.A. · B2B SaaS, Viagens e Despesas Corporativas',
        role: 'Product Designer',
        period: 'Mai 2023 – Mai 2025',
        context: 'Plataforma B2B para gestão e emissão de viagens e despesas corporativas (Onfly e Onhappy).',
        bullets: [
          'Liderança no redesenho dos fluxos principais, elevando em 22% a taxa de cotação corporativa e reduzindo em 4% as requisições offline nos primeiros três meses.',
          'Criação, manutenção e governança da biblioteca compartilhada de componentes no Figma para múltiplos produtos (web e app).',
          'Padronização de especificações, Design QA junto ao time de engenharia e mentoria cotidiana a designers juniores.',
        ],
        attachedCaseSlugs: ['onfly-preview'],
      },
      {
        id: 'life',
        company: 'Agência Life (Cliente: Usiminas)',
        role: 'Product Designer (UI/UX)',
        period: 'Out 2021 – Mai 2023',
        context: 'Portais institucionais e plataforma de e-commerce B2B para grande indústria.',
        bullets: [
          'Testes de usabilidade e análise de métricas comportamentais para otimizar fluxos de navegação e conversão.',
          'Alinhamento técnico direto com times Scrum utilizando HTML, CSS e JavaScript para validar viabilidade.',
        ],
      },
      {
        id: 'movi',
        company: 'Movi Criativo / Coletivo É!',
        role: 'Front-end Developer / UI Designer',
        period: 'Mar 2016 – Ago 2020',
        context: 'Websites e interfaces responsivas com foco em arquitetura da informação e código semântico.',
        bullets: [
          'Desenvolvimento front-end em HTML, CSS e JavaScript aliado a pesquisas com usuários e definição de jornadas.',
        ],
      },
    ],
    skillGroups: [
      {
        label: 'Product Design & UX/UI',
        items: 'Arquitetura da Informação, Design de Interação, Prototipação de Alta Fidelidade, Design Responsivo, UX Writing, Product Discovery',
      },
      {
        label: 'Design System & Handoff',
        items: 'Governança de Bibliotecas, Auto Layout, Design Tokens semânticos, Documentação de Estados, Design QA',
      },
      {
        label: 'Pesquisa & Product Analytics',
        items: 'UX Research Quali/Quanti, Testes de Usabilidade, Análise Heurística, PostHog, Hotjar, Microsoft Clarity',
      },
      {
        label: 'Acessibilidade & Front-end',
        items: 'WCAG 2.2 AA, HTML semântico, CSS moderno, JavaScript / TypeScript, Viabilidade Técnica',
      },
    ],
    education: [
      { title: 'Superior em Design Gráfico', institution: 'Centro Universitário UNA (2013 – 2015)' },
      { title: 'Bootcamp UX Design', institution: 'How Bootcamps (2020)' },
      { title: 'Métricas de UX: Dados que guiam decisões de Design', institution: 'Especialização' },
      { title: 'Full Stack Web Development Certification', institution: 'freeCodeCamp (2016)' },
    ],
    languages: ['Português (Nativo)', 'Inglês (Avançado)', 'Espanhol (Básico)'],
  },
  en: {
    summary:
      'Product Designer with 5 years in product design and over 10 years across digital design, specialized in designing, scaling, and governing complex B2B SaaS systems. End-to-end execution from continuous user discovery to information architecture, high-fidelity prototyping, and technical handoff alongside Engineering and Product. Deep experience structuring multi-platform Design Systems with semantic Design Tokens and a front-end engineering foundation (HTML, CSS, JavaScript) that ensures WCAG accessibility and technical feasibility.',
    linkedinUrl: 'https://linkedin.com/in/marcosrmteles',
    portfolioUrl: 'https://marcosteles.digital',
    experiences: [
      {
        id: 'maxtrack',
        company: 'MaxTrack · B2B SaaS, Fleet Operational Management',
        role: 'Product Designer',
        period: 'Feb 2026 – Present',
        context:
          'Integrated hardware and software operational platform (4-product ecosystem maintained by 3 agile squads).',
        ndaRestricted: true,
        bullets: [
          'Led structuring, componentization, and governance of a multi-platform Design System across 4 concurrent products (web, mobile, and embedded).',
          'Rebuilt semantic Design Tokens and state specifications, eliminating implementation bottlenecks with Engineering.',
          'Conducted user research, usability testing, and high-fidelity Figma flows simplifying dense operational data.',
        ],
      },
      {
        id: 'consultoria',
        company: 'Independent Consulting (UX / Product)',
        role: 'Product Designer',
        period: 'May 2025 – Feb 2026',
        context: 'Technical UX and accessibility audit engagement for a B2B HR SaaS platform.',
        bullets: [
          'Delivered deep usability and WCAG accessibility audits across responsive enterprise web interfaces.',
          'Led heuristic evaluations of mission-critical workflows, improving information architecture and UX writing.',
          'Presented effort-vs-impact prioritized roadmaps directly to Product and Engineering leadership.',
        ],
      },
      {
        id: 'onfly',
        company: 'Onfly S.A. · B2B SaaS, Corporate Travel & Expense',
        role: 'Product Designer',
        period: 'May 2023 – May 2025',
        context: 'B2B platform for corporate travel booking and expense management (Onfly and Onhappy).',
        bullets: [
          'Led redesign of core booking flows validated via interviews and usability testing, driving +22% corporate quote rate while holding conversion and -4% offline requests in the first 3 months.',
          'Built and governed the shared Figma component library across web and mobile products.',
          'Standardized interaction specifications, led Design QA with developers, and mentored junior designers.',
        ],
        attachedCaseSlugs: ['onfly-preview'],
      },
      {
        id: 'life',
        company: 'Agência Life (Client: Usiminas)',
        role: 'Product Designer (UI/UX)',
        period: 'Oct 2021 – May 2023',
        context: 'Corporate portals and B2B industrial e-commerce platform.',
        bullets: [
          'Ran usability testing and behavioral analytics reviews to remove checkout friction and grow conversion.',
          'Partnered closely with Scrum engineering teams using practical HTML, CSS, and JavaScript knowledge.',
        ],
      },
      {
        id: 'movi',
        company: 'Movi Criativo / Coletivo É!',
        role: 'Front-end Developer / UI Designer',
        period: 'Mar 2016 – Aug 2020',
        context: 'Responsive websites and interfaces rooted in semantic HTML/CSS/JS and user research.',
        bullets: [
          'Built responsive interfaces in HTML, CSS, and JavaScript paired with user interviews and journey mapping.',
        ],
      },
    ],
    skillGroups: [
      {
        label: 'Product Design & UX/UI',
        items: 'Information Architecture, Interaction Design, High-Fidelity Prototyping, Responsive UI, UX Writing, Product Discovery',
      },
      {
        label: 'Design Systems & Handoff',
        items: 'Library Governance, Auto Layout, Semantic Design Tokens, State Specifications, Design QA',
      },
      {
        label: 'Research & Product Analytics',
        items: 'Qual/Quant UX Research, Usability Testing, Heuristic Audits, PostHog, Hotjar, Microsoft Clarity',
      },
      {
        label: 'Accessibility & Front-end',
        items: 'WCAG 2.2 AA, Semantic HTML, Modern CSS, JavaScript / TypeScript, Technical Feasibility',
      },
    ],
    education: [
      { title: 'B.A. in Graphic Design', institution: 'Centro Universitário UNA (2013 – 2015)' },
      { title: 'UX Design Bootcamp', institution: 'How Bootcamps (2020)' },
      { title: 'UX Metrics: Data-Informed Design Decisions', institution: 'Specialization' },
      { title: 'Full Stack Web Development Certification', institution: 'freeCodeCamp (2016)' },
    ],
    languages: ['Portuguese (Native)', 'English (Advanced)', 'Spanish (Basic)'],
  },
};

export function getResumeData(lang: Lang): ResumeData {
  return RESUME_CONTENT[lang] ?? RESUME_CONTENT.pt;
}
