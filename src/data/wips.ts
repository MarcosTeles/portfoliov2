import type { LocalizedText } from './cases';

export interface WipItem {
  id: string;
  published: boolean;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  href?: string;
}

export const WIPS: WipItem[] = [
  {
    id: 'ocr-scanner',
    published: false,
    tag: { pt: 'WIP · PRODUTO & CÓDIGO', en: 'WIP · PRODUCT & CODE' },
    title: {
      pt: 'Mapeamento de preços com OCR self-hosted',
      en: 'Grocery price tracker with self-hosted OCR',
    },
    summary: {
      pt: 'Captura de notas fiscais para comparação de histórico regional com processamento local em ARM64.',
      en: 'Receipt scanning to compare regional price history on a self-hosted ARM64 pipeline.',
    },
  },
  {
    id: 'sfp-benzinhos',
    published: false,
    tag: { pt: 'WIP · FINANÇAS PESSOAIS', en: 'WIP · PERSONAL FINANCE' },
    title: {
      pt: 'Sistema financeiro pessoal multi-horizontes',
      en: 'Multi-horizon personal finance splitter',
    },
    summary: {
      pt: 'Separação explícita entre caixa imediato, metas de médio prazo e reserva de longo prazo.',
      en: 'Explicit separation between short-term cashflow, medium goals, and long-term reserves.',
    },
  },
  {
    id: 'ponto-nordeste',
    published: false,
    tag: { pt: 'WIP · COMUNIDADE', en: 'WIP · COMMUNITY' },
    title: {
      pt: 'Comunidade Ponto Nordeste',
      en: 'Ponto Nordeste Cultural Community',
    },
    summary: {
      pt: 'Arquitetura de serviço e vitrine editorial para conexão recorrente entre público e criadores.',
      en: 'Service architecture and editorial showcase connecting regional creators and supporters.',
    },
  },
];
