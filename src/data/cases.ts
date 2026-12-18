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
      pt: 'Da pressão pós-aporte à nova plataforma da Onfly: +22% em cotações com liderança de Design System',
      en: 'Post-funding platform overhaul at Onfly: +22% quotes with Design System leadership',
    },
    summary: {
      pt: 'Após um aporte relevante e com NPS/CSAT abaixo da meta, liderei a estratégia de redesign dos 4 produtos de viagem (Avião, Hotel, Carro e Ônibus) e o Design System modular que elevou cotações em 22% mantendo a conversão.',
      en: 'Following a major funding round with below-target NPS/CSAT, I led the redesign across all 4 booking verticals (Air, Hotel, Car & Bus) and the modular Design System that lifted quotes by 22% while holding conversion.',
    },
    openingParagraphs: {
      pt: [
        'Após receber um aporte expressivo, a Onfly precisava responder a investidores e reverter índices insatisfatórios de NPS e CSAT. A plataforma legada era lenta, confusa na comparação de opções e não acompanhava o nível de confiança exigido por novos e atuais clientes corporativos.',
        'Atuei de forma estratégica e com liderança indireta ao lado de Produto, Engenharia e stakeholders, iniciando o Design System e liderando sua evolução com mais 3 designers no lançamento do produto carro-chefe — cobrindo os 4 fluxos de viagem (Avião, Hotel, Carro e Ônibus).',
      ],
      en: [
        'Following a major funding round, Onfly faced investor pressure to turn around lagging NPS and CSAT. The legacy platform felt slow and ambiguous when comparing options, eroding trust among both existing and newly onboarded corporate accounts.',
        'Operating strategically through indirect leadership across Product, Engineering, and stakeholders, I initiated the foundational Design System and led its evolution with 3 peer designers as our flagship product launched first — spanning all 4 travel verticals (Air, Hotel, Car, and Bus).',
      ],
    },
    metaSpecs: [
      {
        label: { pt: 'PAPEL', en: 'ROLE' },
        value: { pt: 'Product Designer · Liderança de Design System (4 designers)', en: 'Product Designer · Design System Lead (4 designers)' },
      },
      {
        label: { pt: 'ESCOPO', en: 'SCOPE' },
        value: { pt: 'Fluxos de Avião, Hotel, Carro e Ônibus (Web & App) · Arquitetura Modular SaaS', en: 'Air, Hotel, Car & Bus Flows (Web & App) · Modular SaaS Architecture' },
      },
      {
        label: { pt: 'CONTEXTO & JANELA', en: 'CONTEXT & WINDOW' },
        value: { pt: 'Pós-aporte · 3 designers pares, PO, Engenharia & Stakeholders · 2023–2025', en: 'Post-funding · 3 peer designers, PM, Engineering & Stakeholders · 2023–2025' },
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
        pt: '+22% em volume de cotações mantendo a taxa de conversão estável — gerando crescimento direto de GMV no rollout gradual de pequenos para médios clientes.',
        en: '+22% quote volume while holding conversion steady — driving direct GMV growth across the phased SMB-to-mid-market rollout.',
      },
      constraint: {
        pt: 'Ferramenta de monitoramento comportamental mal configurada (dados parciais) e limites rígidos de integração e expiração de tarifas com parceiros externos.',
        en: 'Poorly configured behavioral analytics (incomplete data) and strict partner API limits governing fare availability and expiry windows.',
      },
      decision: {
        pt: 'Redesign estrutural do fluxo aliado a um reposicionamento visual de autoridade, Design System modular e nova base de produto preparada para planos SaaS e testes futuros.',
        en: 'Structural flow redesign paired with an authoritative visual overhaul, modular Design System, and a platform foundation ready for tiered SaaS plans and experimentation.',
      },
    },
    chapters: [
      { id: 'abertura', label: { pt: '01 Abertura', en: '01 Opening' } },
      { id: 'solucao', label: { pt: '02 Plataforma', en: '02 Platform' } },
      { id: 'diagnostico', label: { pt: '03 Research & JTBD', en: '03 Research & JTBD' } },
      { id: 'telas', label: { pt: '04 Arquitetura Visual', en: '04 Visual System' } },
      { id: 'decisao', label: { pt: '05 Liderança & Decisão', en: '05 Leadership & Trade-off' } },
      { id: 'impacto', label: { pt: '06 Impacto', en: '06 Impact' } },
    ],
    blocks: [
      {
        type: 'stage',
        chapterId: 'solucao',
        figLabel: {
          pt: 'FIG 01 · NOVA EXPERIÊNCIA UNIFICADA — AVIÃO, HOTEL, CARRO E ÔNIBUS COM CLAREZA DE TARIFA E AUTORIDADE VISUAL',
          en: 'FIG 01 · UNIFIED BOOKING EXPERIENCE — AIR, HOTEL, CAR & BUS WITH CLEAR FARES AND VISUAL AUTHORITY',
        },
        desktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
        mobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        alt: {
          pt: 'Palco visual da nova plataforma Onfly cobrindo os 4 produtos de viagem',
          en: 'Visual stage of the redesigned Onfly platform across all 4 travel verticals',
        },
      },
      {
        type: 'prose',
        chapterId: 'diagnostico',
        eyebrow: { pt: '03 · RESEARCH & DIAGNÓSTICO', en: '03 · RESEARCH & DIAGNOSIS' },
        heading: {
          pt: 'Decidir com dados parciais antes de redesenhar',
          en: 'Diagnosing the core problem with incomplete analytics',
        },
        paragraphs: {
          pt: [
            'Com a ferramenta comportamental mal configurada, não tínhamos dados quantitativos completos — mas esperar o cenário ideal travaria as metas pós-aporte. Triangulamos conversas com stakeholders, benchmarks nacionais e internacionais, testes de usabilidade e iterações rápidas para embasar as decisões iniciais.',
          ],
          en: [
            'Misconfigured behavioral tracking left us with partial data, yet pausing for perfect metrics was not an option under post-funding goals. We triangulated stakeholder interviews, domestic and global benchmarks, usability tests, and rapid iterations to anchor our direction.',
          ],
        },
        findings: [
          {
            source: { pt: 'Fluxo & Tempo de Oferta', en: 'Flow & Fare Expiry' },
            text: {
              pt: 'O sistema era lento e confuso, escondendo qual alternativa era mais vantajosa enquanto o relógio de oferta corria — amplificando a frustração na escolha.',
              en: 'Slow, confusing screens obscured which option delivered the best value while live fare timers ticked down, creating decision anxiety.',
            },
          },
          {
            source: { pt: 'Curva vs. CS', en: 'Learning Curve vs. CS' },
            text: {
              pt: 'Usuários delegavam reservas ao CS porque o esforço de aprender a plataforma não compensava frente ao atendimento já incluído no contrato.',
              en: 'Users routed bookings to CS simply because mastering the interface was not worth the effort when human support came included in their contract.',
            },
          },
          {
            source: { pt: 'Dados Parciais & Benchmarks', en: 'Partial Data & Benchmarks' },
            text: {
              pt: 'Entrevistas com stakeholders, benchmarks de mercado e testes iterativos fecharam o diagnóstico frente aos limites de integração das empresas parceiras.',
              en: 'Stakeholder interviews, market benchmarks, and iterative testing bridged tracking gaps while mapping real partner integration limits.',
            },
          },
        ],
        bridgeNote: {
          pt: 'Síntese de Research → A virada de chave: corrigir telas isoladas não recuperaria NPS/CSAT nem sustentaria novos clientes. Precisávamos renovar a percepção de eficiência e construir uma base modular. Os 2 JTBD abaixo condensaram essa direção:',
          en: 'Research Synthesis → The turning point: local patches would neither recover NPS/CSAT nor support new client onboarding. We needed renewed visual authority backed by a modular foundation. These 2 JTBD anchored every choice:',
        },
        subpoints: [
          {
            title: { pt: 'JTBD 1 · Viajante (Clareza sob pressão)', en: 'JTBD 1 · Traveler (Clarity under pressure)' },
            body: {
              pt: '"Quando preciso escolher entre opções de viagem com a tarifa correndo, quero comparar rapidamente a alternativa mais vantajosa sem depender do CS para decifrar o fluxo."',
              en: '"When choosing travel options before a fare expires, I want to quickly spot the best-value choice without needing CS to decode the interface."',
            },
          },
          {
            title: { pt: 'JTBD 2 · Empresa & Produto (Escala e Autoridade)', en: 'JTBD 2 · Business & Product (Scale & Authority)' },
            body: {
              pt: '"Ao adotar ou evoluir a plataforma, precisamos transmitir eficiência profissional desde o onboarding e sustentar planos SaaS distintos com ciclos rápidos de teste."',
              en: '"When onboarding or expanding the platform, we need to project professional efficiency immediately and support tiered SaaS plans with fast testing loops."',
            },
          },
        ],
      },
      {
        type: 'compare',
        chapterId: 'telas',
        eyebrow: { pt: '04 · PROVA VISUAL & AUTORIDADE DE INTERFACE', en: '04 · VISUAL PROOF & INTERFACE AUTHORITY' },
        title: {
          pt: 'Nova percepção de eficiência e base modular para os 4 produtos',
          en: 'Renewed sense of efficiency and modular structure across all 4 verticals',
        },
        leftLabel: { pt: 'CLAREZA DE COMPARAÇÃO & TEMPO DE OFERTA', en: 'COMPARISON CLARITY & FARE TIMING' },
        leftDesktopSrc: '/assets/placeholders/compare-before-16x10.svg',
        leftMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        leftCaption: {
          pt: 'Hierarquia direta que destaca preço, benefício e tempo da oferta antes que a tomada de decisão se torne ansiosa.',
          en: 'Direct hierarchy surfacing price, value, and fare expiry before decision fatigue sets in.',
        },
        rightLabel: { pt: 'DESIGN SYSTEM & ARQUITETURA MODULAR', en: 'DESIGN SYSTEM & MODULAR ARCHITECTURE' },
        rightDesktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
        rightMobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
        rightCaption: {
          pt: 'Componentes padronizados entre Avião, Hotel, Carro e Ônibus, habilitando novos planos SaaS e testes ágeis.',
          en: 'Shared components across Air, Hotel, Car, and Bus enabling tiered SaaS packaging and rapid experimentation.',
        },
      },
      {
        type: 'tradeoff',
        chapterId: 'decisao',
        eyebrow: { pt: '05 · DECISÃO ESTRATÉGICA & LIDERANÇA', en: '05 · STRATEGIC DECISION & LEADERSHIP' },
        heading: {
          pt: 'Por que descartamos ajustes cosméticos e viramos a chave da plataforma',
          en: 'Why we rejected cosmetic tweaks and led a platform-wide shift',
        },
        discardedTitle: {
          pt: 'Opção A · Ajustes pontuais no legado',
          en: 'Option A · Incremental legacy fixes',
        },
        discardedBody: {
          pt: 'Menor esforço imediato, mas incapaz de renovar a percepção negativa de clientes insatisfeitos, criar um onboarding marcante ou sustentar testes e planos modulares.',
          en: 'Lower short-term cost, yet unable to reset negative client perception, modernize onboarding, or unlock modular SaaS plans and rapid testing.',
        },
        chosenTitle: {
          pt: 'Opção B · Virada estrutural + Design System modular',
          en: 'Option B · Structural pivot + Modular Design System',
        },
        chosenBody: {
          pt: 'Redesign do fluxo com linguagem visual de autoridade e infraestrutura modular escalável, liderado a partir do produto carro-chefe em colaboração com mais 3 designers.',
          en: 'End-to-end flow redesign with authoritative UI and scalable modular architecture, led from our flagship product alongside 3 peer designers.',
        },
        justification: {
          pt: 'Liderança indireta na prática: com postura propositiva e visão holística, alinhei Produto, Engenharia e 3 designers parceiros na evolução do Design System que iniciei — transformando rituais de entrega para acelerar testes e produtividade em toda a empresa.',
          en: 'Indirect leadership in action: taking a proactive, holistic view, I aligned Product, Engineering, and 3 peer designers around the Design System I initiated — reshaping team workflows to unlock faster experimentation and company-wide productivity.',
        },
        steps: [
          { pt: '01 · Design System base (4 designers)', en: '01 · Core Design System (4 designers)' },
          { pt: '02 · Modularidade por plano SaaS', en: '02 · Modularity by SaaS tier' },
          { pt: '03 · Rollout SMB → Mid-market', en: '03 · SMB → Mid-market rollout' },
        ],
      },
      {
        type: 'impact',
        chapterId: 'impacto',
        eyebrow: { pt: '06 · IMPACTO & MATURIDADE DE PRODUTO', en: '06 · IMPACT & PRODUCT MATURITY' },
        heading: {
          pt: 'Crescimento real de GMV em rollout gradual',
          en: 'Real GMV growth through phased customer rollout',
        },
        metrics: [
          {
            headline: { pt: '+22% em cotações', en: '+22% quote volume' },
            body: {
              pt: 'Mantendo a taxa de conversão estável e elevando diretamente o GMV na evolução de pequenos para médios clientes.',
              en: 'Holding conversion stable and lifting direct GMV as rollout expanded from SMBs to mid-market clients.',
            },
          },
          {
            headline: { pt: '4 produtos unificados', en: '4 unified verticals' },
            body: {
              pt: 'Avião, Hotel, Carro e Ônibus operando sob o mesmo fluxo claro e Design System liderado no lançamento.',
              en: 'Air, Hotel, Car, and Bus running on one coherent flow and shared Design System launched first in my squad.',
            },
          },
          {
            headline: { pt: 'Ritual & escala de produto', en: 'Scalable product rhythm' },
            body: {
              pt: 'Infraestrutura modular preparada para planos SaaS distintos e rotinas contínuas de experimentação.',
              en: 'Modular architecture ready for differentiated SaaS tiers and disciplined experimentation loops.',
            },
          },
        ],
        reflection: {
          pt: 'Decisão analítica intencional: optei por não incluir a comparação direta de delegação ao CS porque o novo paradigma de plataforma tornou a base anterior não comparável. O principal aprendizado foi exigir instrumentação comportamental limpa desde o início do projeto.',
          en: 'Deliberate analytical choice: I excluded before/after CS delegation ratios because the paradigm shift made the legacy baseline non-comparable. My key takeaway was making clean behavioral instrumentation a non-negotiable day-one milestone.',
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
