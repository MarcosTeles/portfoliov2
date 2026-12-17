import type { Lang } from '../i18n/ui';
import type { LocalizedText } from './cases';

export type PersonaHandle = 'marcos' | 'design' | 'dev' | 'usuario';

export interface PersonaInfo {
  handle: PersonaHandle;
  displayName: string;
  at: string;
  role: LocalizedText;
}

export interface FeedPost {
  id: string;
  published: boolean;
  persona: PersonaHandle;
  date: string;
  topic: LocalizedText;
  body: Record<Lang, string>;
}

export const PERSONAS: Record<PersonaHandle, PersonaInfo> = {
  marcos: {
    handle: 'marcos',
    displayName: 'Marcos Teles',
    at: '@marcos',
    role: { pt: 'Product & Trade-offs', en: 'Product & Trade-offs' },
  },
  design: {
    handle: 'design',
    displayName: 'Lente Design',
    at: '@design',
    role: { pt: 'Craft, Hierarquia & WCAG', en: 'Craft, Hierarchy & WCAG' },
  },
  dev: {
    handle: 'dev',
    displayName: 'Lente Engenharia',
    at: '@dev',
    role: { pt: 'Tokens, HTML & Performance', en: 'Tokens, HTML & Performance' },
  },
  usuario: {
    handle: 'usuario',
    displayName: 'Lente Usuário',
    at: '@usuario',
    role: { pt: 'Uso real sob pressão', en: 'Real-world pressure' },
  },
};

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'note-zero-hidden-html',
    published: false,
    persona: 'dev',
    date: '2026-12-17',
    topic: { pt: 'Build limpo', en: 'Clean build' },
    body: {
      pt: 'Se uma seção ainda não está pronta, ela não entra escondida no CSS com display: none — ela simplesmente não é compilada para o HTML até existir de verdade.',
      en: 'If a section has no published content yet, we never hide it with display: none — Astro simply omits it from the static HTML until shipped.',
    },
  },
  {
    id: 'note-4-sizes',
    published: false,
    persona: 'design',
    date: '2026-12-17',
    topic: { pt: 'Escala tipográfica', en: 'Type scale' },
    body: {
      pt: 'Travamos a tipografia inteira em 4 tamanhos (12, 16, 24 e 36px). O contraste de leitura agora vem de peso, espaçamento e cor semântica — não de 14 tamanhos soltos.',
      en: 'Locked the entire system to 4 font sizes (12, 16, 24, 36px). Hierarchy comes from weight, rhythm, and semantic contrast instead of a dozen arbitrary sizes.',
    },
  },
  {
    id: 'note-4x5-mobile',
    published: false,
    persona: 'usuario',
    date: '2026-12-17',
    topic: { pt: 'Leitura no celular', en: 'Mobile reading' },
    body: {
      pt: 'No celular, print 16:10 encolhido vira borrão ilegível. Com <picture>, o mobile recebe recorte vertical 4:5 colado nas bordas para enxergar a interface sem dar zoom.',
      en: 'Shrinking a 16:10 desktop screenshot onto a phone makes text unreadable. <picture> swaps in an edge-to-edge 4:5 crop tailored for mobile.',
    },
  },
];
