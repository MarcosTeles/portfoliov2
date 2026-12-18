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
      type: 'stage';
      chapterId?: string;
      figLabel: LocalizedText;
      desktopSrc: string;
      mobileSrc: string;
      alt: LocalizedText;
    }
  | {
      type: 'prose';
      chapterId?: string;
      eyebrow?: LocalizedText;
      heading: LocalizedText;
      paragraphs: Record<Lang, string[]>;
      findings?: Array<{ source: LocalizedText; text: LocalizedText }>;
      bridgeNote?: LocalizedText;
      subpoints?: Array<{ title: LocalizedText; body: LocalizedText }>;
    }
  | {
      type: 'compare';
      chapterId?: string;
      eyebrow?: LocalizedText;
      title: LocalizedText;
      leftLabel: LocalizedText;
      leftDesktopSrc: string;
      leftMobileSrc: string;
      leftCaption: LocalizedText;
      rightLabel: LocalizedText;
      rightDesktopSrc: string;
      rightMobileSrc: string;
      rightCaption: LocalizedText;
    }
  | {
      type: 'tradeoff';
      chapterId?: string;
      eyebrow: LocalizedText;
      heading: LocalizedText;
      discardedTitle: LocalizedText;
      discardedBody: LocalizedText;
      chosenTitle: LocalizedText;
      chosenBody: LocalizedText;
      justification: LocalizedText;
      steps?: LocalizedText[];
    }
  | {
      type: 'impact';
      chapterId?: string;
      eyebrow: LocalizedText;
      heading: LocalizedText;
      metrics: Array<{ headline: LocalizedText; body: LocalizedText }>;
      reflection?: LocalizedText;
    }
  | {
      type: 'divider';
    };

export interface CaseItem {
  slug: string;
  published: boolean;
  bannerMedia?: {
    desktopSrc: string;
    mobileSrc: string;
    alt: LocalizedText;
  };
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  openingParagraphs: Record<Lang, string[]>;
  metaSpecs: Array<{ label: LocalizedText; value: LocalizedText }>;
  readingTime?: LocalizedText;
  coverDesktopSrc: string;
  coverMobileSrc: string;
  coverAlt: LocalizedText;
  decisionStrip: {
    result: LocalizedText;
    constraint: LocalizedText;
    decision: LocalizedText;
  };
  chapters: ChapterMeta[];
  blocks: CaseBlock[];
}

export const CASES: CaseItem[] = [
  {
    slug: 'onfly-preview',
    published: false,
    bannerMedia: {
      desktopSrc: '/assets/placeholders/case-banner-desktop.svg',
      mobileSrc: '/assets/placeholders/case-banner-mobile.svg',
      alt: {
        pt: 'Imagem de capa do estudo de caso Onfly',
        en: 'Cover image for the Onfly case study',
      },
    },
    eyebrow: {
      pt: 'ESTUDO DE CASO · PRODUÇÃO · B2B SAAS',
      en: 'CASE STUDY · PRODUCTION · B2B SAAS',
    },
    title: {
      pt: 'Redesign de viagens corporativas na Onfly: +22% em cotações sem perder governança',
      en: 'Redesigning corporate travel at Onfly: +22% quotes without losing governance',
    },
    summary: {
      pt: 'Na Onfly, o fluxo legado tinha alta carga cognitiva e preenchimento repetitivo. Liderei o redesign ponta a ponta elevando em 22% as cotações e reduzindo 4% os chamados offline.',
      en: 'At Onfly, legacy booking flows caused high cognitive load and repetitive entry. I led the end-to-end redesign lifting quotes by 22% while cutting offline requests by 4%.',
    },
    openingParagraphs: {
      pt: [
        'Na Onfly, o fluxo legado de reservas tinha alta carga cognitiva e preenchimento repetitivo, levando viajantes a abandonar o autoatendimento e delegar pedidos ao suporte (CS).',
        'Liderei o redesign ponta a ponta de Hotel, Aéreo e Carro junto ao PO, 4 desenvolvedores e time de biblioteca front-end — unindo governança corporativa e autonomia.',
      ],
      en: [
        'Legacy booking flows forced repetitive manual input and high cognitive load, pushing corporate travelers away from self-service toward support mediation.',
        'I led the end-to-end redesign across Air, Hotel, and Car flows alongside the PM, 4 engineers, and the UI library team — balancing policy control with speed.',
      ],
    },
    metaSpecs: [
      {
        label: { pt: 'PAPEL', en: 'ROLE' },
        value: { pt: 'Product Designer (End-to-end & Design System)', en: 'Product Designer (End-to-end & Design System)' },
      },
      {
        label: { pt: 'ESCOPO', en: 'SCOPE' },
        value: { pt: 'Fluxos de Hotel, Aéreo e Carro (Web & App)', en: 'Hotel, Air & Car Flows (Web & App)' },
      },
      {
        label: { pt: 'TIME & JANELA', en: 'TEAM & TIMELINE' },
        value: { pt: 'PO, 4 Devs, Front-end Library, Dados · 2023–2025', en: 'PM, 4 Engineers, Front-end Library, Data · 2023–2025' },
      },
    ],
    readingTime: {
      pt: 'LEITURA EXECUTIVA · ~3 MIN',
      en: 'EXECUTIVE READ · ~3 MIN',
    },
    coverDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
    coverMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    coverAlt: {
      pt: 'Prévia visual do redesenho Onfly em proporção 16:10 desktop e 4:5 mobile',
      en: 'Onfly redesign visual preview in 16:10 desktop and 4:5 mobile ratios',
    },
    decisionStrip: {
      result: {
        pt: '+22% em cotações de reservas (crescimento direto de GMV) e -4% em chamados ao CS*.',
        en: '+22% lift in booking quote rate (direct GMV driver) and -4% drop in CS requests*.',
      },
      constraint: {
        pt: '100% das políticas e centros de custo preservados em 3 meses de migração gradual.',
        en: '100% of travel policies and cost centers preserved over a 3-month phased rollout.',
      },
      decision: {
        pt: 'Redesign estrutural (Opção B) no lugar de ajustes pontuais, unificando busca, listagem e checkout.',
        en: 'Structural redesign (Option B) over local patches, unifying search, results, and checkout.',
      },
    },
    chapters: [
      { id: 'abertura', label: { pt: '01 Abertura', en: '01 Opening' } },
      { id: 'solucao', label: { pt: '02 Solução', en: '02 Solution' } },
      { id: 'diagnostico', label: { pt: '03 Research & JTBD', en: '03 Research & JTBD' } },
      { id: 'telas', label: { pt: '04 Telas em Produção', en: '04 Production UI' } },
      { id: 'decisao', label: { pt: '05 Decisão', en: '05 Decision' } },
      { id: 'impacto', label: { pt: '06 Impacto', en: '06 Impact' } },
    ],
    blocks: [
      {
        type: 'stage',
        chapterId: 'solucao',
        figLabel: {
          pt: 'FIG 01 · BUSCA OTIMIZADA EM PRODUÇÃO — AUTOCOMPLETE, SUGESTÕES E VIAGENS EM GRUPO',
          en: 'FIG 01 · OPTIMIZED PRODUCTION SEARCH — AUTOCOMPLETE, SUGGESTIONS & GROUP BOOKING',
        },
        desktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
        mobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        alt: {
          pt: 'Palco visual da busca otimizada na Onfly em produção',
          en: 'Visual stage of the production Onfly search experience',
        },
      },
      {
        type: 'prose',
        chapterId: 'diagnostico',
        eyebrow: { pt: '03 · RESEARCH & DIAGNÓSTICO', en: '03 · RESEARCH & DIAGNOSIS' },
        heading: {
          pt: 'O que descobrimos antes de desenhar telas',
          en: 'What research uncovered before drawing a single screen',
        },
        paragraphs: {
          pt: [
            'Antes de propor qualquer layout, cruzamos três fontes de evidência para entender por que clientes corporativos ainda abriam chamados manuais mesmo tendo a plataforma web.',
          ],
          en: [
            'Before proposing UI changes, we triangulated three research sources to understand why corporate clients still opened manual support tickets instead of self-serving.',
          ],
        },
        findings: [
          {
            source: { pt: 'Hotjar & Replay', en: 'Hotjar & Replays' },
            text: {
              pt: 'Viajantes abandonavam o funil entre a listagem e o checkout ao precisar redigitar dados de quem iria viajar.',
              en: 'Travelers abandoned the funnel between search results and checkout when forced to re-enter passenger details.',
            },
          },
          {
            source: { pt: 'Chamados ao CS', en: 'CS Tickets' },
            text: {
              pt: 'Dúvidas recorrentes sobre o que estava dentro da política viravam pedidos offline para o suporte.',
              en: 'Uncertainty around which options complied with company policy pushed users straight to offline support.',
            },
          },
          {
            source: { pt: 'Heurística (Nielsen)', en: 'Heuristic Audit' },
            text: {
              pt: 'Cards legados competiam por atenção com badges redundantes, escondendo preço final e regra de aprovação.',
              en: 'Legacy result cards crowded final prices and approval rules behind noisy redundant badges.',
            },
          },
        ],
        bridgeNote: {
          pt: 'Síntese de Research → Por que os dois Jobs-to-be-Done abaixo nasceram disso: o problema não era falta de funções, mas o choque entre velocidade para quem viaja e controle para quem aprova. Traduzimos os achados nestes 2 JTBD para guiar cada decisão visual:',
          en: 'Research Synthesis → How these findings framed our 2 Jobs-to-be-Done: the real blocker was not missing features, but the clash between speed for travelers and control for approvers. These 2 JTBD anchored every UI choice:',
        },
        subpoints: [
          {
            title: { pt: 'JTBD 1 · Viajante (Velocidade)', en: 'JTBD 1 · Traveler (Speed)' },
            body: {
              pt: '"Quando preciso reservar uma viagem a trabalho, quero comparar opções claras e reaproveitar meus dados para concluir sem ajuda do suporte."',
              en: '"When I need to book a work trip, I want clear options and pre-filled traveler data so I can finish without contacting support."',
            },
          },
          {
            title: { pt: 'JTBD 2 · Gestor (Governança)', en: 'JTBD 2 · Manager (Governance)' },
            body: {
              pt: '"Ao revisar uma solicitação, quero enxergar política e centro de custo aplicados logo na origem para aprovar sem auditoria manual."',
              en: '"When reviewing a request, I want policy compliance and cost centers surfaced upfront so I can approve without manual audits."',
            },
          },
        ],
      },
      {
        type: 'compare',
        chapterId: 'telas',
        eyebrow: { pt: '04 · RESPOSTA VISUAL AOS 2 JTBD · LISTAGEM & CHECKOUT', en: '04 · ANSWERING BOTH JTBD IN UI · RESULTS & CHECKOUT' },
        title: {
          pt: 'Comparação clara para o gestor, checkout sem retrabalho para o viajante',
          en: 'Clear policy framing for managers, zero rework at checkout for travelers',
        },
        leftLabel: { pt: 'ETAPA 02 · LISTAGEM ORIENTADA A POLÍTICA (JTBD 2)', en: 'STEP 02 · POLICY-CLEAR RESULTS (JTBD 2)' },
        leftDesktopSrc: '/assets/placeholders/compare-before-16x10.svg',
        leftMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        leftCaption: {
          pt: 'Removeu ruído visual do legado e trouxe transparência de tarifa e enquadramento logo no card.',
          en: 'Stripped legacy card noise to expose total fare and policy compliance at a glance.',
        },
        rightLabel: { pt: 'ETAPA 03 · CHECKOUT COM CONTEXTO REAPROVEITADO (JTBD 1)', en: 'STEP 03 · CONTEXT-CARRIED CHECKOUT (JTBD 1)' },
        rightDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
        rightMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        rightCaption: {
          pt: 'Puxa automaticamente os participantes da busca para eliminar preenchimento duplicado.',
          en: 'Carries passengers from search directly into checkout via autocomplete.',
        },
      },
      {
        type: 'tradeoff',
        chapterId: 'decisao',
        eyebrow: { pt: '05 · DECISÃO & TRADE-OFF', en: '05 · DECISION & TRADE-OFF' },
        heading: {
          pt: 'Por que descartamos ajustes pontuais no legado',
          en: 'Why piecemeal legacy patches failed the research test',
        },
        discardedTitle: {
          pt: 'Opção A · Otimizações pontuais',
          en: 'Option A · Incremental patches',
        },
        discardedBody: {
          pt: 'Ajustar só telas isoladas custava menos no curto prazo, mas deixava Busca, Listagem e Checkout desconectados entre Hotel, Aéreo e Carro.',
          en: 'Patching isolated screens saved upfront effort but kept Search, Results, and Checkout disconnected across vertical flows.',
        },
        chosenTitle: {
          pt: 'Opção B · Redesign estrutural + Design System',
          en: 'Option B · Structural redesign + Design System',
        },
        chosenBody: {
          pt: 'Unificar os 3 fluxos com componentes compartilhados junto aos 4 devs e front-end library resolveu a quebra ponta a ponta dos dois JTBD.',
          en: 'Rebuilding all 3 flows on shared library components alongside 4 engineers fixed both JTBD gaps end-to-end.',
        },
        justification: {
          pt: 'Trade-off assumido: trocamos entregas cosméticas rápidas por reconstrução estrutural com feature flags e testes formativos, evitando regressão operacional.',
          en: 'Chosen trade-off: chose structural unification over quick cosmetic fixes, de-risked via formative testing and feature-flagged rollout.',
        },
        steps: [
          { pt: '01 · Busca autocomplete', en: '01 · Autocomplete search' },
          { pt: '02 · Preço + política', en: '02 · Price + policy' },
          { pt: '03 · Checkout pronto', en: '03 · Ready checkout' },
        ],
      },
      {
        type: 'impact',
        chapterId: 'impacto',
        eyebrow: { pt: '06 · IMPACTO & REFLEXÃO', en: '06 · IMPACT & REFLECTION' },
        heading: {
          pt: 'Resultados em 3 meses de migração gradual',
          en: 'Outcomes across 3 months of phased rollout',
        },
        metrics: [
          {
            headline: { pt: '+22% em cotações', en: '+22% quote rate' },
            body: {
              pt: 'Aumento direto de GMV mantendo a taxa de conversão estável.',
              en: 'Direct GMV growth while holding overall conversion stable.',
            },
          },
          {
            headline: { pt: '-4% chamados ao CS*', en: '-4% CS tickets*' },
            body: {
              pt: 'Maior autonomia no autoatendimento (*agregado ao suporte geral).',
              en: 'Higher self-service autonomy (*aggregated support queue).',
            },
          },
          {
            headline: { pt: 'Design System único', en: 'Unified Design System' },
            body: {
              pt: 'Componentes de busca, tarifa e checkout unificados nos 3 fluxos.',
              en: 'Search, fare, and checkout components shared across all 3 flows.',
            },
          },
        ],
        reflection: {
          pt: 'Em viagens em grupo, uma regra de negócio oculta filtrava participantes pelo centro de custo do criador e gerou confusão no checkout. Hoje, eu tornaria essa restrição visível já na abertura da busca.',
          en: 'In group travel, a hidden cost-center filter caused friction at checkout. Looking back, I would surface that rule right at search initiation.',
        },
      },
    ],
  },
  {
    slug: 'fintech-reconciliacao-preview',
    published: false,
    bannerMedia: {
      desktopSrc: '/assets/placeholders/case-banner-desktop.svg',
      mobileSrc: '/assets/placeholders/case-banner-mobile.svg',
      alt: {
        pt: 'Imagem de capa do estudo FinTech B2B',
        en: 'Cover image for the B2B FinTech study',
      },
    },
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
    openingParagraphs: {
      pt: [
        'Operações financeiras B2B exigem confrontar dezenas de divergências sem margem para erro silencioso ou fadiga cognitiva.',
        'Este estudo estrutura uma fila em dois níveis de criticidade com pré-análise por IA explicável e controle humano total.',
      ],
      en: [
        'B2B treasury teams reconcile dense discrepancies where silent automation errors break audit trust.',
        'This study structures a dual-tier review queue pairing explainable AI suggestions with mandatory human sign-off.',
      ],
    },
    metaSpecs: [
      { label: { pt: 'TIPO', en: 'FORMAT' }, value: { pt: 'Ghost Case Anti-NDA', en: 'Anti-NDA Ghost Case' } },
      { label: { pt: 'FOCO', en: 'FOCUS' }, value: { pt: 'Ergonomia Cognitiva & IA', en: 'Cognitive Ergonomics & AI UX' } },
    ],
    readingTime: { pt: 'LEITURA EXECUTIVA · ~2 MIN', en: 'EXECUTIVE READ · ~2 MIN' },
    coverDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
    coverMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    coverAlt: {
      pt: 'Prévia de interface FinTech B2B em modo tabular',
      en: 'Preview of B2B FinTech reconciliation table interface',
    },
    decisionStrip: {
      result: {
        pt: 'Fluxo desenhado para conferência ágil (< 15s por item) com rede de segurança em 3 camadas.',
        en: 'Keyboard-first review flow (< 15s/item) backed by 3-tier undo safety.',
      },
      constraint: {
        pt: 'Automação cega sem explicabilidade destrói confiança contábil em divergências reais.',
        en: 'Blind automation erodes financial trust when discrepancies carry audit risk.',
      },
      decision: {
        pt: 'Separar conciliações previsíveis em lote das exceções críticas com Human-in-the-Loop.',
        en: 'Separating batch quick-matches from critical exceptions with Human-in-the-Loop AI.',
      },
    },
    chapters: [{ id: 'visao', label: { pt: '01 Arquitetura', en: '01 Architecture' } }],
    blocks: [
      {
        type: 'prose',
        chapterId: 'visao',
        eyebrow: { pt: '01 · ARQUITETURA', en: '01 · ARCHITECTURE' },
        heading: { pt: 'Separação por nível de criticidade', en: 'Separating queues by criticality' },
        paragraphs: {
          pt: ['Peça reservada para a Onda 1 do portfólio assim que os ativos visuais finais forem exportados.'],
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
    openingParagraphs: {
      pt: [
        'Criar biblioteca no Figma é rápido; difícil é manter paridade com o código quando várias squads entregam em paralelo.',
      ],
      en: [
        'Building a Figma library is fast; keeping parity with production code across multiple squads is the real craft.',
      ],
    },
    metaSpecs: [
      { label: { pt: 'FORMATO', en: 'FORMAT' }, value: { pt: 'Artigo técnico', en: 'Technical Essay' } },
      { label: { pt: 'PILAR', en: 'PILLAR' }, value: { pt: 'Governança & Tokens', en: 'Governance & Tokens' } },
    ],
    readingTime: { pt: 'LEITURA RÁPIDA · ~2 MIN', en: 'QUICK READ · ~2 MIN' },
    coverDesktopSrc: '/assets/placeholders/compare-before-16x10.svg',
    coverMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    coverAlt: {
      pt: 'Diagrama ilustrativo de arquitetura de Design Tokens',
      en: 'Illustrative diagram of Design Token architecture',
    },
    decisionStrip: {
      result: {
        pt: 'Paridade 1:1 entre Figma Variables e CSS custom properties sem traduções manuais.',
        en: '1:1 parity between Figma Variables and CSS custom properties.',
      },
      constraint: {
        pt: 'Três ou mais squads paralelas divergiam rapidamente em estados de erro e foco.',
        en: 'Three or more parallel squads quickly diverged on focus and error states.',
      },
      decision: {
        pt: 'Nomear tokens sempre por intenção semântica na interface antes de temas.',
        en: 'Naming tokens by UI intent rather than literal palette hues.',
      },
    },
    chapters: [{ id: 'tese', label: { pt: '01 Tese', en: '01 Thesis' } }],
    blocks: [
      {
        type: 'prose',
        chapterId: 'tese',
        eyebrow: { pt: '01 · CONTRATO DESIGN–CÓDIGO', en: '01 · DESIGN–CODE CONTRACT' },
        heading: { pt: 'Tokens como contrato entre Figma e código', en: 'Tokens as a shared contract' },
        paragraphs: {
          pt: ['Este post curto demonstra a terceira peça necessária para ativar a página "Ver todos os cases" no modo preview.'],
          en: ['This third item demonstrates the automatic >= 3 published threshold for the "View all case studies" route.'],
        },
      },
    ],
  },
];
