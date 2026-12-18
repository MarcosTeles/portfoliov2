import type { Lang } from '../i18n/ui';
import type { LocalizedText } from './cases';

export type PersonaHandle = 'marcos' | 'design' | 'dev' | 'usuario';

export interface PersonaInfo {
  handle: PersonaHandle;
  displayName: string;
  at: string;
  shortBadge: LocalizedText;
  bio: LocalizedText;
  avatarKind: PersonaHandle;
}

export interface FeedPost {
  id: string;
  published: boolean;
  persona: PersonaHandle;
  date: string;
  shortDate: LocalizedText;
  tag: string;
  replyToHandle?: PersonaHandle;
  body: Record<Lang, string>;
}

export const PERSONAS: Record<PersonaHandle, PersonaInfo> = {
  marcos: {
    handle: 'marcos',
    displayName: 'Marcos Teles',
    at: '@marcos',
    shortBadge: { pt: 'Host', en: 'Host' },
    bio: {
      pt: 'Faz as perguntas difíceis antes de abrir o Figma.',
      en: 'Asks the hard product questions before opening Figma.',
    },
    avatarKind: 'marcos',
  },
  design: {
    handle: 'design',
    displayName: 'Pixel',
    at: '@pixel',
    shortBadge: { pt: 'Design', en: 'Design' },
    bio: {
      pt: 'Fiscal de contraste, grade e respiro visual.',
      en: 'Keeper of contrast, rhythm, and visual craft.',
    },
    avatarKind: 'design',
  },
  dev: {
    handle: 'dev',
    displayName: 'Bit',
    at: '@bit',
    shortBadge: { pt: 'Dev', en: 'Dev' },
    bio: {
      pt: 'Alérgico a código morto, CSS solto e div inútil.',
      en: 'Allergic to dead HTML, ad-hoc CSS, and bloat.',
    },
    avatarKind: 'dev',
  },
  usuario: {
    handle: 'usuario',
    displayName: 'Cris',
    at: '@cris',
    shortBadge: { pt: 'Usuário', en: 'User' },
    bio: {
      pt: 'Usa o sistema com pressa no celular e no desktop.',
      en: 'Uses the product in a hurry on phone and desktop.',
    },
    avatarKind: 'usuario',
  },
};

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'note-marcos-cut',
    published: false,
    persona: 'marcos',
    date: '2026-12-17',
    shortDate: { pt: '17 dez', en: 'Dec 17' },
    tag: '#escopo',
    body: {
      pt: 'Regra nova do portfólio: se uma seção ainda está vazia, não escondemos com CSS — ela nem existe no HTML até ficar pronta.',
      en: 'New portfolio rule: if a section has no real work yet, we do not hide it with CSS — it stays out of the HTML until ready.',
    },
  },
  {
    id: 'note-bit-clean-build',
    published: false,
    persona: 'dev',
    date: '2026-12-17',
    shortDate: { pt: '17 dez', en: 'Dec 17' },
    tag: '#build',
    replyToHandle: 'marcos',
    body: {
      pt: 'Amém! Sem display: none maquiando rascunho. Menos bytes no ar e deploy limpo no servidor ARM64.',
      en: 'Thank you! Zero display: none masking drafts. Lighter pages and clean static builds straight to ARM64.',
    },
  },
  {
    id: 'note-pixel-4-sizes',
    published: false,
    persona: 'design',
    date: '2026-12-17',
    shortDate: { pt: '17 dez', en: 'Dec 17' },
    tag: '#ui',
    body: {
      pt: 'Travei toda a tipografia em só 4 tamanhos (12, 16, 24 e 36px). Agora o peso e a cor fazem o trabalho pesado sem bagunça visual.',
      en: 'Locked the whole type scale to just 4 sizes (12, 16, 24, 36px). Weight and contrast do the heavy lifting now.',
    },
  },
  {
    id: 'note-cris-4x5-mobile',
    published: false,
    persona: 'usuario',
    date: '2026-12-17',
    shortDate: { pt: '17 dez', en: 'Dec 17' },
    tag: '#mobile',
    replyToHandle: 'design',
    body: {
      pt: 'E valeu por trocar os prints deitados no celular por imagens 4:5 coladas na tela! Dá pra ler tudo sem dar pinça.',
      en: 'And thanks for swapping wide desktop shots on mobile for edge-to-edge 4:5 crops! I can actually read them without pinching.',
    },
  },
];
