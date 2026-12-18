import type { Lang } from '../i18n/ui';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ChapterMeta {
  id: string;
  label: LocalizedText;
}

export interface JourneyScreenData {
  id: string;
  tag?: LocalizedText;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface JourneyPanelData {
  label: LocalizedText;
  title?: LocalizedText;
  desktopSrc?: string;
  mobileSrc?: string;
  caption: LocalizedText;
  accent?: boolean;
  screens?: JourneyScreenData[];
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
      subpoints?: Array<{
        number?: string;
        badge?: LocalizedText;
        title: LocalizedText;
        body: LocalizedText;
      }>;
    }
  | {
      type: 'compare';
      chapterId?: string;
      variant?: 'desktop-grid' | 'mobile-journey';
      eyebrow?: LocalizedText;
      title: LocalizedText;
      subtitle?: LocalizedText;
      panels: JourneyPanelData[];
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
      midwayNote?: {
        heading: LocalizedText;
        paragraphs: Record<Lang, string[]>;
        dsHeading?: LocalizedText;
        dsBody?: LocalizedText;
        relatedPostSlug?: string;
        relatedPostLabel?: LocalizedText;
      };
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
      pt: 'Redesign de ponta a ponta na Onfly: +22% em cotações com uma jornada de viagens mais clara e ágil',
      en: 'End-to-end travel redesign at Onfly: +22% quote volume through a clearer, faster booking journey',
    },
    summary: {
      pt: 'Com uma nova fase de expansão pós-aporte, reestruturamos todos os passos da jornada dos 4 produtos de viagem (Avião, Hotel, Carro e Ônibus), elevando cotações em 22% com conversão estável.',
      en: 'Leveraging a post-funding expansion milestone, we restructured every step across all 4 booking verticals (Air, Hotel, Car & Bus), lifting quote volume by 22% with steady conversion.',
    },
    openingParagraphs: {
      pt: [
        'Com um novo aporte que viabilizou investimentos estruturais, os times enxergaram a oportunidade de dar um salto de produto: ir além de ajustes rápidos para evoluir NPS e CSAT, renovar a percepção de eficiência junto aos clientes e preparar a plataforma para crescer.',
        'Atuei como Product Designer nos 4 fluxos de viagem (Avião, Hotel, Carro e Ônibus), conduzindo o redesign junto a Produto, Engenharia e stakeholders — enquanto contribuía na criação de uma base compartilhada de componentes em paralelo com mais 3 designers.',
      ],
      en: [
        'Unlocked by a funding round enabling structural investments, our teams seized the opportunity to go beyond quick fixes: raising NPS and CSAT, restoring confidence in platform efficiency, and preparing the product to scale.',
        'I worked as Product Designer across all 4 travel verticals (Air, Hotel, Car, and Bus), partnering with Product, Engineering, and stakeholders — while collaborating with 3 peer designers on a shared component foundation in parallel.',
      ],
    },
    metaSpecs: [
      {
        label: { pt: 'PAPEL', en: 'ROLE' },
        value: { pt: 'Product Designer (Web & App) · Colaboração em DS', en: 'Product Designer (Web & App) · DS Collaboration' },
      },
      {
        label: { pt: 'ESCOPO', en: 'SCOPE' },
        value: { pt: 'Avião, Hotel, Carro e Ônibus · Jornada ponta a ponta', en: 'Air, Hotel, Car & Bus · End-to-end journey' },
      },
      {
        label: { pt: 'TIME & JANELA', en: 'TEAM & WINDOW' },
        value: { pt: 'PO, Engenharia, 3 designers pares & Stakeholders · 2023–2025', en: 'PM, Engineering, 3 peer designers & Stakeholders · 2023–2025' },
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
        en: 'Poorly configured behavioral analytics (partial data) and strict partner API limits governing fare availability and expiry timers.',
      },
      decision: {
        pt: 'Redesign completo reestruturando todos os passos do fluxo para um paradigma mais claro e flexível — acompanhado em paralelo por uma nova camada visual.',
        en: 'Full redesign restructuring every booking step into a clearer, more flexible paradigm — paired in parallel with an updated visual language.',
      },
    },
    chapters: [
      { id: 'abertura', label: { pt: '01 Abertura', en: '01 Opening' } },
      { id: 'solucao', label: { pt: '02 Plataforma', en: '02 Platform' } },
      { id: 'diagnostico', label: { pt: '03 Research & JTBD', en: '03 Research & JTBD' } },
      { id: 'decisao', label: { pt: '04 Decisão', en: '04 Decision' } },
      { id: 'jornada', label: { pt: '05 Jornada', en: '05 Journey' } },
      { id: 'impacto', label: { pt: '06 Impacto', en: '06 Impact' } },
    ],
    blocks: [
      {
        type: 'stage',
        chapterId: 'solucao',
        figLabel: {
          pt: 'FIG 01 · NOVA EXPERIÊNCIA DE VIAGENS — AVIÃO, HOTEL, CARRO E ÔNIBUS MAIS LEVES E INTUITIVOS',
          en: 'FIG 01 · NEW BOOKING EXPERIENCE — LIGHTER, CLEARER AIR, HOTEL, CAR & BUS FLOWS',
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
            'Com o monitoramento comportamental mal configurado, não tínhamos dados completos — mas esperar o cenário ideal travaria o roadmap. Triangulamos conversas com stakeholders, benchmarks nacionais e internacionais, testes de usabilidade e iterações rápidas.',
          ],
          en: [
            'Misconfigured behavioral tracking left us with partial data, yet waiting for perfect dashboards would stall the roadmap. We triangulated stakeholder interviews, local and global benchmarks, usability tests, and rapid iterations.',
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
          pt: 'Esses três achados mostraram que o atrito atingia dois papéis distintos em momentos diferentes da mesma viagem. Por isso, organizamos a pesquisa em dois Jobs-to-be-Done:',
          en: 'Those three findings revealed friction across two distinct roles at different moments in the same trip. We synthesized them into two Jobs-to-be-Done:',
        },
        subpoints: [
          {
            number: '01',
            badge: { pt: 'Clareza sob pressão', en: 'Clarity under pressure' },
            title: { pt: 'JTBD do Viajante', en: 'Traveler JTBD' },
            body: {
              pt: '"Quando preciso escolher uma viagem com o tempo de oferta correndo, quero identificar rápido a melhor alternativa sem precisar recorrer ao CS."',
              en: '"When choosing a trip while a fare timer runs, I want to spot the best-value option fast without relying on CS."',
            },
          },
          {
            number: '02',
            badge: { pt: 'Decisão ágil', en: 'Fast approval' },
            title: { pt: 'JTBD do Gestor', en: 'Manager JTBD' },
            body: {
              pt: '"Quando preciso aprovar viagens da minha equipe, quero uma decisão clara e rápida para não travar deslocamentos nem perder tempo focado no negócio."',
              en: '"When approving team trips, I want clear, rapid decision context so I do not stall travel or lose focus on core business work."',
            },
          },
        ],
      },
      {
        type: 'tradeoff',
        chapterId: 'decisao',
        eyebrow: { pt: '04 · DECISÃO DE PRODUTO', en: '04 · PRODUCT DECISION' },
        heading: {
          pt: 'Reestruturar todos os passos antes de lapidar o visual',
          en: 'Restructuring every step before polishing the visual layer',
        },
        discardedTitle: {
          pt: 'Opção A · Ajustes pontuais no legado',
          en: 'Option A · Incremental legacy fixes',
        },
        discardedBody: {
          pt: 'Menor esforço imediato, mas mantinha um fluxo fragmentado e rígido — sem clareza para escolher ofertas rápido nem flexibilidade para evoluir.',
          en: 'Lower immediate cost, yet kept the flow fragmented and rigid — neither clarifying choices nor allowing flexible future iterations.',
        },
        chosenTitle: {
          pt: 'Opção B · Redesign completo da jornada',
          en: 'Option B · Full journey redesign',
        },
        chosenBody: {
          pt: 'Repensar cada etapa em um paradigma mais claro, intuitivo e flexível para evolução. A nova linguagem visual de autoridade entrou em paralelo como camada complementar.',
          en: 'Rethinking every step into a clearer, more intuitive and adaptable paradigm. The updated authoritative visual language ran alongside as a complementary layer.',
        },
        justification: {
          pt: 'O que destravou fluidez real para o usuário foi a reestruturação ponta a ponta dos passos — o visual mais moderno reforçou confiança e profissionalismo, mas como papel secundário à clareza do fluxo.',
          en: 'What truly unlocked user fluidity was restructuring every step end-to-end — the refreshed visual style reinforced trust and professionalism, supporting rather than replacing flow clarity.',
        },
        steps: [
          { pt: '01 · Reestruturação do fluxo', en: '01 · Flow restructuring' },
          { pt: '02 · Visual renovado em paralelo', en: '02 · Parallel visual refresh' },
          { pt: '03 · Rollout SMB → Mid-market', en: '03 · SMB → Mid-market rollout' },
        ],
      },
      {
        type: 'compare',
        chapterId: 'jornada',
        variant: 'mobile-journey',
        eyebrow: { pt: '05 · JORNADA & CRAFT NA PRÁTICA', en: '05 · JOURNEY & UI CRAFT' },
        title: {
          pt: 'Os 4 passos redesenhados para clareza, rapidez e confiança',
          en: 'The 4 redesigned steps built for clarity, speed, and trust',
        },
        subtitle: {
          pt: 'Cada etapa abaixo foi estruturada para telas mobile — destacando na etapa 02 as 4 verticais de viagem lado a lado (Aéreo, Hotel, Carro e Ônibus). Clique em qualquer tela para ampliar.',
          en: 'Each step below is framed around mobile layouts — featuring all 4 travel verticals side by side in step 02 (Air, Hotel, Car, and Bus). Click any screen to expand.',
        },
        panels: [
          {
            label: { pt: '01 · INÍCIO DA PESQUISA', en: '01 · SEARCH START' },
            title: { pt: 'Entrada direta para os 4 produtos', en: 'Direct entry across all 4 verticals' },
            desktopSrc: '/assets/placeholders/mobile-onfly-search.svg',
            mobileSrc: '/assets/placeholders/mobile-onfly-search.svg',
            caption: {
              pt: 'Abas claras para Avião, Hotel, Carro e Ônibus com campos enxutos e foco imediato na próxima viagem.',
              en: 'Clear tabs for Air, Hotel, Car, and Bus with streamlined inputs focused on immediate trip setup.',
            },
          },
          {
            label: { pt: '02 · ANÁLISE E ESCOLHA DE RESERVAS', en: '02 · ANALYSIS & SELECTION' },
            title: { pt: 'Comparação clara para cada tipo de viagem', en: 'Clear comparison tailored to each travel vertical' },
            caption: {
              pt: 'Um mesmo modelo mental adaptado aos critérios de decisão de cada produto, mantendo preço, política e tempo de oferta fáceis de escanear.',
              en: 'One consistent mental model adapted to each vertical’s decision criteria, keeping fare, policy, and timer details easy to scan.',
            },
            accent: true,
            screens: [
              {
                id: 'air',
                tag: { pt: 'Aéreo', en: 'Air' },
                src: '/assets/placeholders/mobile-onfly-air.svg',
                alt: {
                  pt: 'Tela mobile de análise e escolha de voos na Onfly',
                  en: 'Onfly mobile flight comparison and selection screen',
                },
                caption: {
                  pt: 'Horários, escalas, bagagem e contador de tarifa visíveis sem poluição visual.',
                  en: 'Times, stops, baggage, and live fare timer scannable at a glance.',
                },
              },
              {
                id: 'hotel',
                tag: { pt: 'Hotel', en: 'Hotel' },
                src: '/assets/placeholders/mobile-onfly-hotel.svg',
                alt: {
                  pt: 'Tela mobile de análise e escolha de hotéis na Onfly',
                  en: 'Onfly mobile hotel comparison and selection screen',
                },
                caption: {
                  pt: 'Diária, localização e política de cancelamento organizados para decisão rápida.',
                  en: 'Nightly rate, location, and cancellation rules structured for fast choice.',
                },
              },
              {
                id: 'car',
                tag: { pt: 'Carro', en: 'Car' },
                src: '/assets/placeholders/mobile-onfly-car.svg',
                alt: {
                  pt: 'Tela mobile de análise e escolha de carros na Onfly',
                  en: 'Onfly mobile car rental comparison and selection screen',
                },
                caption: {
                  pt: 'Categoria do veículo, quilometragem livre e condições da locadora em destaque.',
                  en: 'Vehicle group, unlimited mileage, and rental terms up front.',
                },
              },
              {
                id: 'bus',
                tag: { pt: 'Ônibus', en: 'Bus' },
                src: '/assets/placeholders/mobile-onfly-bus.svg',
                alt: {
                  pt: 'Tela mobile de análise e escolha de passagens de ônibus na Onfly',
                  en: 'Onfly mobile bus route comparison and selection screen',
                },
                caption: {
                  pt: 'Classe de assento, terminais de embarque e tarifa clara sem ruído extra.',
                  en: 'Seat class, boarding terminals, and clear fare comparison.',
                },
              },
            ],
          },
          {
            label: { pt: '03 · CHECKOUT', en: '03 · CHECKOUT' },
            title: { pt: 'Confirmação sem idas e vindas', en: 'Frictionless confirmation' },
            desktopSrc: '/assets/placeholders/mobile-onfly-checkout.svg',
            mobileSrc: '/assets/placeholders/mobile-onfly-checkout.svg',
            caption: {
              pt: 'Resumo objetivo da reserva, validação de política e dados preenchidos antes do envio.',
              en: 'Focused booking summary, policy validation, and prefilled traveler info before confirming.',
            },
          },
          {
            label: { pt: '04 · ACOMPANHAMENTO E APROVAÇÃO', en: '04 · TRACKING & APPROVAL' },
            title: { pt: 'Aprovação ágil para o gestor', en: 'Fast approval for managers' },
            desktopSrc: '/assets/placeholders/mobile-onfly-approval.svg',
            mobileSrc: '/assets/placeholders/mobile-onfly-approval.svg',
            caption: {
              pt: 'Contexto de custo vs. teto da política para decidir rápido sem travar a equipe.',
              en: 'Cost-versus-policy context helping managers approve swiftly without blocking teams.',
            },
            accent: true,
          },
        ],
      },
      {
        type: 'impact',
        chapterId: 'impacto',
        eyebrow: { pt: '06 · MEIO DO CAMINHO, DADOS & APRENDIZADOS', en: '06 · MIDWAY REALITY, OUTCOMES & LEARNINGS' },
        heading: {
          pt: 'Execução não linear e resultados em rollout gradual',
          en: 'Non-linear delivery and phased rollout outcomes',
        },
        midwayNote: {
          heading: {
            pt: 'Quando o roadmap anda enquanto a plataforma é reconstruída',
            en: 'Navigating shifting scope mid-redesign',
          },
          paragraphs: {
            pt: [
              'Diferente de um redesign isolado, a execução não foi linear: ao mesmo tempo em que recriávamos a plataforma, melhorias já previstas e novas features continuavam entrando nas sprints. Mudanças de direção e de abordagem viraram parte da rotina.',
              'Essa realidade reforçou o objetivo central do produto: entregar uma plataforma leve, rápida, clara, intuitiva e moderna tanto em visual quanto em tecnologia — suficientemente flexível para absorver novas demandas sem retrabalho.',
            ],
            en: [
              'Unlike a textbook greenfield redesign, execution was far from linear: planned improvements and brand-new features kept landing in sprints while the platform was being rebuilt, driving frequent shifts in approach.',
              'That reality sharpened our core goal: building a light, fast, clear, intuitive, visually and technically modern platform flexible enough to absorb evolving needs without constant rework.',
            ],
          },
          dsHeading: {
            pt: 'SOBRE O DESIGN SYSTEM (MELHORIA DE ROTINA, NÃO DE CONVERSÃO)',
            en: 'A NOTE ON THE DESIGN SYSTEM (DELIVERY ROUTINE, NOT CONVERSION)',
          },
          dsBody: {
            pt: 'Em paralelo ao fluxo, iniciei e evoluí uma base de Design System com mais 3 designers. Essa decisão não teve relação direta com o aumento de +22% em cotações — seu papel foi melhorar a rotina de desenvolvimento, consistência e velocidade de entrega entre times e planos SaaS.',
            en: 'Alongside the booking flow, I initiated and evolved a Design System with 3 peer designers. This did not directly drive the +22% quote lift — it served to streamline development routines, consistency, and multi-team delivery across SaaS plans.',
          },
          relatedPostSlug: 'design-system-learnings-preview',
          relatedPostLabel: {
            pt: 'Ler nota dedicada: aprendizados ao criar o Design System',
            en: 'Read dedicated note: lessons from building the Design System',
          },
        },
        metrics: [
          {
            headline: { pt: '+22% em cotações', en: '+22% quote volume' },
            body: {
              pt: 'Conversão estável e aumento direto de GMV no rollout gradual de pequenos para médios clientes.',
              en: 'Stable conversion and direct GMV growth across the SMB-to-mid-market rollout.',
            },
          },
          {
            headline: { pt: '4 produtos unificados', en: '4 unified verticals' },
            body: {
              pt: 'Avião, Hotel, Carro e Ônibus sob o mesmo fluxo claro, leve e adaptável.',
              en: 'Air, Hotel, Car, and Bus sharing one clear, lightweight, adaptable flow.',
            },
          },
          {
            headline: { pt: 'Base pronta para evoluir', en: 'Built to evolve' },
            body: {
              pt: 'Arquitetura modular que absorveu novas features durante e após a migração.',
              en: 'Modular foundation that absorbed new features during and after migration.',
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
