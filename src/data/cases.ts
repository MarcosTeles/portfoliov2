import type { Lang } from '../i18n/ui';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ChapterMeta {
  id: string;
  label: LocalizedText;
}

export type CaseBlock =
  | {
      type: 'prose';
      chapterId?: string;
      eyebrow?: LocalizedText;
      heading: LocalizedText;
      paragraphs: Record<Lang, string[]>;
    }
  | {
      type: 'media';
      chapterId?: string;
      desktopSrc: string;
      mobileSrc: string;
      alt: LocalizedText;
      caption?: LocalizedText;
    }
  | {
      type: 'tradeoff';
      chapterId?: string;
      eyebrow: LocalizedText;
      title: LocalizedText;
      body: LocalizedText;
    }
  | {
      type: 'metrics';
      chapterId?: string;
      items: Array<{ value: string; label: LocalizedText }>;
    }
  | {
      type: 'compare';
      chapterId?: string;
      title: LocalizedText;
      beforeDesktopSrc: string;
      beforeMobileSrc: string;
      beforeCaption: LocalizedText;
      afterDesktopSrc: string;
      afterMobileSrc: string;
      afterCaption: LocalizedText;
    }
  | {
      type: 'divider';
    };

export interface CaseItem {
  slug: string;
  published: boolean;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  coverDesktopSrc: string;
  coverMobileSrc: string;
  coverAlt: LocalizedText;
  roleScope: Record<Lang, string[]>;
  decisionStrip: {
    result: { headline: string; body: LocalizedText };
    constraint: { headline: LocalizedText; body: LocalizedText };
    decision: { headline: LocalizedText; body: LocalizedText };
  };
  chapters: ChapterMeta[];
  blocks: CaseBlock[];
}

export const CASES: CaseItem[] = [
  {
    slug: 'onfly-preview',
    published: false,
    eyebrow: {
      pt: 'CASE STUDY · ONFLY · B2B SAAS (PREVIEW)',
      en: 'CASE STUDY · ONFLY · B2B SAAS (PREVIEW)',
    },
    title: {
      pt: 'Redesenho do fluxo de cotação e governança de Design System',
      en: 'Redesigning corporate booking flows and Design System governance',
    },
    summary: {
      pt: 'Estrutura modular preparada para o primeiro deploy incremental assim que a curadoria do case Onfly (MUX-3 / MUX-8) for concluída.',
      en: 'Modular reading architecture prepared for Deploy 1 once the refactored Onfly case (MUX-3 / MUX-8) wraps up.',
    },
    coverDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
    coverMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    coverAlt: {
      pt: 'Prévia visual do template editorial em proporção 16:10 desktop e 4:5 mobile',
      en: 'Editorial case study template preview in 16:10 desktop and 4:5 mobile aspect ratios',
    },
    roleScope: {
      pt: ['Product Designer Sênior', 'B2B SaaS · Web & App', 'Maio 2023 – Maio 2025', 'Discovery, Arquitetura e Design System'],
      en: ['Senior Product Designer', 'B2B SaaS · Web & App', 'May 2023 – May 2025', 'Discovery, Architecture & Design System'],
    },
    decisionStrip: {
      result: {
        headline: '+22% cotação',
        body: {
          pt: 'Aumento de cotações corporativas com queda de 4% em pedidos offline.',
          en: 'Lift in corporate quote rate alongside a 4% drop in offline requests.',
        },
      },
      constraint: {
        headline: {
          pt: 'Operação ativa B2B',
          en: 'Live B2B Operations',
        },
        body: {
          pt: 'Evolução incremental sem interromper emissões em contratos vigentes.',
          en: 'Incremental rollout without disrupting active corporate travel bookings.',
        },
      },
      decision: {
        headline: {
          pt: 'Fluxo guiado por política',
          en: 'Policy-Guided Flow',
        },
        body: {
          pt: 'Regras de alçada visíveis no ponto de escolha evitando retrabalho.',
          en: 'Surfaced approval policies inline at selection to prevent rework.',
        },
      },
    },
    chapters: [
      { id: 'contexto', label: { pt: '01 Contexto', en: '01 Context' } },
      { id: 'decisoes', label: { pt: '02 Decisões', en: '02 Decisions' } },
      { id: 'comparativo', label: { pt: '03 Comparativo', en: '03 Before/After' } },
      { id: 'impacto', label: { pt: '04 Impacto', en: '04 Impact' } },
    ],
    blocks: [
      {
        type: 'prose',
        chapterId: 'contexto',
        eyebrow: { pt: '01 · CONTEXTO E FRICÇÃO', en: '01 · CONTEXT & FRICTION' },
        heading: {
          pt: 'Reduzindo atrito na escolha corporativa',
          en: 'Reducing friction in corporate travel booking',
        },
        paragraphs: {
          pt: [
            'Este template demonstra a composição dos 6 blocos modulares definidos na arquitetura V2 do Figma, alternando prosa concisa, métricas de negócio e comparações visuais.',
            'No build de produção padrão (PUBLIC_SHOWCASE_PREVIEW=false), apenas cases com published: true são compilados no HTML estático final.',
          ],
          en: [
            'This preview demonstrates the 6 modular editorial blocks defined in the V2 Figma architecture, combining crisp prose, business metrics, and responsive art-directed media.',
            'In default production builds (PUBLIC_SHOWCASE_PREVIEW=false), only items with published: true are compiled into the static HTML output.',
          ],
        },
      },
      {
        type: 'media',
        desktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
        mobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        alt: {
          pt: 'Arte responsiva mostrando corte 16:10 no desktop e 4:5 colado nas laterais no mobile',
          en: 'Responsive art direction displaying 16:10 on desktop and full-bleed 4:5 on mobile',
        },
        caption: {
          pt: 'No mobile (< 768px), o componente <picture> entrega a versão vertical 4:5 sem margens laterais.',
          en: 'On mobile (< 768px), <picture> serves a dedicated edge-to-edge 4:5 portrait crop.',
        },
      },
      {
        type: 'tradeoff',
        chapterId: 'decisoes',
        eyebrow: { pt: '02 · TRADE-OFF REAL', en: '02 · REAL TRADE-OFF' },
        title: {
          pt: 'Por que priorizamos clareza de política no card antes do checkout',
          en: 'Surfacing policy constraints before checkout instead of late validation',
        },
        body: {
          pt: 'Validar alçada apenas no fechamento aumentava solicitações offline por insegurança do viajante. Trazer o critério para a comparação reduziu desvios sem alongar a jornada.',
          en: 'Deferring policy checks to checkout drove travelers to offline channels. Moving policy feedback inline eliminated guesswork without adding extra screens.',
        },
      },
      {
        type: 'compare',
        chapterId: 'comparativo',
        title: {
          pt: 'Comparação estrutural (Bloco 6)',
          en: 'Structural before & after comparison (Block 6)',
        },
        beforeDesktopSrc: '/assets/placeholders/compare-before-16x10.svg',
        beforeMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        beforeCaption: {
          pt: 'Antes: critérios dispersos e dependência de suporte offline.',
          en: 'Before: fragmented policy rules triggering offline support requests.',
        },
        afterDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
        afterMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        afterCaption: {
          pt: 'Depois: escolha guiada com hierarquia clara e estados consistentes.',
          en: 'After: guided selection with explicit states and accessible hierarchy.',
        },
      },
      { type: 'divider' },
      {
        type: 'metrics',
        chapterId: 'impacto',
        items: [
          {
            value: '+22%',
            label: { pt: 'Taxa de cotação corporativa', en: 'Corporate quote conversion lift' },
          },
          {
            value: '-4%',
            label: { pt: 'Requisições offline nos 3 primeiros meses', en: 'Offline requests in first 3 months' },
          },
          {
            value: '2×',
            label: { pt: 'Consistência web & app via Design System', en: 'Shared Design System parity across web & app' },
          },
        ],
      },
    ],
  },
  {
    slug: 'fintech-reconciliacao-preview',
    published: false,
    eyebrow: {
      pt: 'GHOST CASE ANTI-NDA · FINTECH B2B (PREVIEW)',
      en: 'ANTI-NDA GHOST CASE · B2B FINTECH (PREVIEW)',
    },
    title: {
      pt: 'Conciliação bancária de alta densidade e copiloto Human-in-the-Loop',
      en: 'High-density bank reconciliation with Human-in-the-Loop AI review',
    },
    summary: {
      pt: 'Estudo conceitual B2B demonstrando ergonomia cognitiva em tabelas densas, revisão em 1 clique e trilha auditável.',
      en: 'Conceptual B2B study showcasing high-density table ergonomics, single-keystroke exception review, and audit trails.',
    },
    coverDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
    coverMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    coverAlt: {
      pt: 'Prévia de interface FinTech B2B em modo tabular',
      en: 'Preview of B2B FinTech reconciliation table interface',
    },
    roleScope: {
      pt: ['Ghost Case Anti-NDA', 'Arquitetura B2B & IA', 'Estudo autoral'],
      en: ['Anti-NDA Ghost Case', 'B2B Architecture & AI UX', 'Self-initiated study'],
    },
    decisionStrip: {
      result: {
        headline: '< 15s / item',
        body: {
          pt: 'Fluxo desenhado para conferência ágil com rede de segurança.',
          en: 'Keyboard-first review flow backed by 3-tier undo safety.',
        },
      },
      constraint: {
        headline: { pt: 'Risco financeiro alto', en: 'Zero room for silent error' },
        body: {
          pt: 'Automação cega reduz confiança contábil em divergências reais.',
          en: 'Blind automation breaks trust when discrepancies carry audit risk.',
        },
      },
      decision: {
        headline: { pt: '2 tiers de criticidade', en: '2 criticality tiers' },
        body: {
          pt: 'Separar conciliações previsíveis de exceções críticas com IA explicável.',
          en: 'Isolating batch quick-matches from critical exceptions with explainable AI.',
        },
      },
    },
    chapters: [{ id: 'visao', label: { pt: '01 Arquitetura', en: '01 Architecture' } }],
    blocks: [
      {
        type: 'prose',
        chapterId: 'visao',
        heading: { pt: 'Separação por nível de criticidade', en: 'Separating queues by criticality' },
        paragraphs: {
          pt: ['Peça reservada para a Onda 1 do portfólio após validação do conteúdo final.'],
          en: ['Reserved for Wave 1 publication once visual assets are exported.'],
        },
      },
    ],
  },
  {
    slug: 'design-system-learnings-preview',
    published: false,
    eyebrow: {
      pt: 'POST CRÍTICO · DESIGN SYSTEMS (PREVIEW)',
      en: 'ESSAY · DESIGN SYSTEMS (PREVIEW)',
    },
    title: {
      pt: 'Aprendizados reais ao estruturar Design Systems para múltiplos times',
      en: 'Practical lessons governing Design Systems across multi-squad products',
    },
    summary: {
      pt: 'Quando tokens semânticos aceleram Engenharia e quando abstrações precoces travam entregas.',
      en: 'Where semantic tokens accelerate Engineering and where premature abstraction slows delivery.',
    },
    coverDesktopSrc: '/assets/placeholders/compare-before-16x10.svg',
    coverMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    coverAlt: {
      pt: 'Diagrama ilustrativo de arquitetura de Design Tokens',
      en: 'Illustrative diagram of Design Token architecture',
    },
    roleScope: {
      pt: ['Artigo técnico', 'Governança & Tokens', 'Ponte Design–Engenharia'],
      en: ['Technical Essay', 'Governance & Tokens', 'Design–Engineering Bridge'],
    },
    decisionStrip: {
      result: {
        headline: 'Zero atrito',
        body: { pt: 'Paridade 1:1 entre Figma Variables e CSS custom properties.', en: '1:1 parity between Figma Variables and CSS custom properties.' },
      },
      constraint: {
        headline: { pt: '3+ squads paralelas', en: '3+ parallel squads' },
        body: { pt: 'Componentes soltos divergiam rapidamente em estados de erro.', en: 'Ad-hoc components quickly diverged across error and focus states.' },
      },
      decision: {
        headline: { pt: 'Semântica antes de tema', en: 'Semantics before themes' },
        body: { pt: 'Nomear tokens por função e não por cor literal.', en: 'Naming tokens by UI intent rather than literal palette values.' },
      },
    },
    chapters: [{ id: 'tese', label: { pt: '01 Tese', en: '01 Thesis' } }],
    blocks: [
      {
        type: 'prose',
        chapterId: 'tese',
        heading: { pt: 'Tokens como contrato entre Figma e código', en: 'Tokens as a shared contract' },
        paragraphs: {
          pt: ['Este post curto ativa automaticamente o botão "Ver todos os cases" por atingir 3 itens publicados no modo preview.'],
          en: ['This third item demonstrates the automatic >= 3 published threshold for the "View all case studies" route.'],
        },
      },
    ],
  },
];
