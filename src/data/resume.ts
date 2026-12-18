import type { Lang } from '../i18n/ui';

export interface ExperienceBullet {
  lead: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  context: string;
  ndaRestricted?: boolean;
  bullets: ExperienceBullet[];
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
      'Product Designer há 5 anos (10+ anos em design), especializado em produtos B2B SaaS complexos, Design Systems com tokens semânticos e entrega alinhada à Engenharia. Histórico de liderar redesenhos que elevaram em 22% a taxa de cotação corporativa e reduziram em 4% requisições offline, unindo discovery contínuo, acessibilidade WCAG e bagagem prática em HTML, CSS e JavaScript.',
    linkedinUrl: 'https://linkedin.com/in/marcosrmteles',
    portfolioUrl: 'https://marcosteles.digital',
    experiences: [
      {
        id: 'maxtrack',
        company: 'MaxTrack · B2B SaaS, Gestão Operacional de Frotas',
        role: 'Product Designer',
        period: 'Fev 2026 – Presente',
        location: 'Belo Horizonte, MG · Híbrido',
        context:
          'Plataforma integrada de hardware e software para gestão operacional (ecossistema de 4 produtos com 3 times ágeis).',
        ndaRestricted: true,
        bullets: [
          {
            lead: 'Governança multiplataforma:',
            text: 'Liderou a estruturação e componentização do Design System compartilhado por 4 produtos simultâneos entre web, mobile e embarcados.',
          },
          {
            lead: 'Tokens e handoff:',
            text: 'Reestruturou Design Tokens semânticos e especificações de estados no Figma, reduzindo gargalos técnicos junto à Engenharia.',
          },
          {
            lead: 'Pesquisa e simplificação operacional:',
            text: 'Conduziu pesquisas, testes de usabilidade e jornadas de alta fidelidade (incluindo gamificação do app do motorista) para simplificar dados densos.',
          },
        ],
      },
      {
        id: 'consultoria',
        company: 'Consultoria Independente (UX / Produto)',
        role: 'Product Designer',
        period: 'Mai 2025 – Fev 2026',
        location: 'Remoto',
        context: 'Consultoria e auditoria técnica de usabilidade e acessibilidade em plataforma SaaS de RH.',
        bullets: [
          {
            lead: 'Auditoria WCAG:',
            text: 'Executou auditoria técnica de acessibilidade digital e comportamento responsivo em interfaces web empresariais.',
          },
          {
            lead: 'Heurística e arquitetura:',
            text: 'Diagnosticou fricções nos fluxos críticos da plataforma, refinando arquitetura da informação e UX Writing.',
          },
          {
            lead: 'Priorização executiva:',
            text: 'Estruturou planos de ação priorizados por esforço e impacto de negócio diretamente com lideranças de Produto e Engenharia.',
          },
        ],
      },
      {
        id: 'onfly',
        company: 'Onfly S.A. · B2B SaaS, Viagens e Despesas Corporativas',
        role: 'Product Designer',
        period: 'Mai 2023 – Mai 2025',
        location: 'Belo Horizonte, MG · Híbrido',
        context: 'Plataforma B2B para gestão e emissão de viagens e despesas corporativas (Onfly e Onhappy).',
        bullets: [
          {
            lead: 'Impacto mensurável (+22% cotação):',
            text: 'Liderou o redesenho dos fluxos principais, elevando em 22% a taxa de cotação corporativa e reduzindo em 4% as requisições offline nos primeiros 3 meses.',
          },
          {
            lead: 'Design System Web & App:',
            text: 'Criou e governou a biblioteca compartilhada de componentes no Figma para múltiplos produtos.',
          },
          {
            lead: 'Design QA & mentoria:',
            text: 'Padronizou especificações para desenvolvimento, conduziu Design QA com squads e mentorou designers juniores.',
          },
        ],
        attachedCaseSlugs: ['onfly-preview'],
      },
      {
        id: 'life',
        company: 'Agência Life (Cliente: Usiminas)',
        role: 'Product Designer (UI/UX)',
        period: 'Out 2021 – Mai 2023',
        location: 'Belo Horizonte, MG',
        context: 'Portais institucionais e plataforma de e-commerce B2B para grande indústria.',
        bullets: [
          {
            lead: 'Otimização de conversão:',
            text: 'Conduziu testes de usabilidade e análise comportamental para remover fricções na navegação e no checkout B2B.',
          },
          {
            lead: 'Ponte Design–Engenharia:',
            text: 'Validou viabilidade técnica junto a times Scrum usando HTML, CSS e JavaScript para garantir fidelidade visual.',
          },
        ],
      },
      {
        id: 'movi',
        company: 'Movi Criativo / Coletivo É!',
        role: 'Front-end Developer / UI Designer',
        period: 'Mar 2016 – Ago 2020',
        location: 'Belo Horizonte, MG',
        context: 'Websites e interfaces responsivas com foco em arquitetura da informação e código semântico.',
        bullets: [
          {
            lead: 'Implementação e research:',
            text: 'Desenvolveu interfaces responsivas em HTML, CSS e JavaScript aliadas a pesquisas com usuários e definição de jornadas.',
          },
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
      'Product Designer with 5 years in product design (10+ years across digital design), specialized in complex B2B SaaS systems, tokenized Design Systems, and design-engineering delivery. Led core flow redesigns that increased corporate quote rates by 22% while cutting offline requests by 4%, pairing continuous discovery with WCAG accessibility and hands-on HTML, CSS, and JavaScript.',
    linkedinUrl: 'https://linkedin.com/in/marcosrmteles',
    portfolioUrl: 'https://marcosteles.digital',
    experiences: [
      {
        id: 'maxtrack',
        company: 'MaxTrack · B2B SaaS, Fleet Operational Management',
        role: 'Product Designer',
        period: 'Feb 2026 – Present',
        location: 'Belo Horizonte, Brazil · Hybrid',
        context:
          'Integrated hardware and software operational platform (4-product ecosystem across 3 agile squads).',
        ndaRestricted: true,
        bullets: [
          {
            lead: 'Multi-platform governance:',
            text: 'Led structuring and componentization of a Design System spanning 4 concurrent products across web, mobile, and embedded interfaces.',
          },
          {
            lead: 'Tokens & handoff:',
            text: 'Rebuilt semantic Design Tokens and state specifications in Figma, reducing Engineering handoff friction.',
          },
          {
            lead: 'Research & operational clarity:',
            text: 'Conducted user research, usability tests, and high-fidelity flows (including driver app gamification) to simplify dense operational data.',
          },
        ],
      },
      {
        id: 'consultoria',
        company: 'Independent Consulting (UX / Product)',
        role: 'Product Designer',
        period: 'May 2025 – Feb 2026',
        location: 'Remote',
        context: 'Technical usability and accessibility audit engagement for a B2B HR SaaS platform.',
        bullets: [
          {
            lead: 'WCAG auditing:',
            text: 'Delivered deep accessibility and responsive behavior audits across enterprise web interfaces.',
          },
          {
            lead: 'Heuristic & IA review:',
            text: 'Evaluated mission-critical workflows, resolving usability friction across information architecture and UX writing.',
          },
          {
            lead: 'Executive prioritization:',
            text: 'Built effort-vs-impact action roadmaps directly alongside Product and Engineering leadership.',
          },
        ],
      },
      {
        id: 'onfly',
        company: 'Onfly S.A. · B2B SaaS, Corporate Travel & Expense',
        role: 'Product Designer',
        period: 'May 2023 – May 2025',
        location: 'Belo Horizonte, Brazil · Hybrid',
        context: 'B2B platform for corporate travel booking and expense management (Onfly and Onhappy).',
        bullets: [
          {
            lead: 'Business impact (+22% quotes):',
            text: 'Led core flow redesigns lifting corporate quote conversion by 22% while cutting offline requests by 4% in the first 3 months.',
          },
          {
            lead: 'Web & App Design System:',
            text: 'Created and governed the shared Figma component library across web and mobile products.',
          },
          {
            lead: 'Design QA & mentoring:',
            text: 'Standardized developer specifications, partnered closely on Design QA, and mentored junior designers.',
          },
        ],
        attachedCaseSlugs: ['onfly-preview'],
      },
      {
        id: 'life',
        company: 'Agência Life (Client: Usiminas)',
        role: 'Product Designer (UI/UX)',
        period: 'Oct 2021 – May 2023',
        location: 'Belo Horizonte, Brazil',
        context: 'Corporate portals and B2B industrial e-commerce platform.',
        bullets: [
          {
            lead: 'Conversion optimization:',
            text: 'Ran usability tests and behavioral metrics analysis to remove navigation and B2B checkout friction.',
          },
          {
            lead: 'Design–Engineering bridge:',
            text: 'Validated technical feasibility with Scrum squads using practical HTML, CSS, and JavaScript knowledge.',
          },
        ],
      },
      {
        id: 'movi',
        company: 'Movi Criativo / Coletivo É!',
        role: 'Front-end Developer / UI Designer',
        period: 'Mar 2016 – Aug 2020',
        location: 'Belo Horizonte, Brazil',
        context: 'Responsive websites and interfaces rooted in semantic HTML/CSS/JS and user research.',
        bullets: [
          {
            lead: 'Front-end & research:',
            text: 'Built responsive HTML, CSS, and JavaScript interfaces paired with user interviews and journey mapping.',
          },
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
