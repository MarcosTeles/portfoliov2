import type { LocalizedText } from './cases';

export interface GalleryItem {
  id: string;
  published: boolean;
  eyebrow: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  desktopSrc: string;
  mobileSrc: string;
  alt: LocalizedText;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'unicef',
    published: false,
    eyebrow: { pt: 'GALERIA · DIREÇÃO VISUAL', en: 'GALLERY · VISUAL CRAFT' },
    title: { pt: 'UNICEF — Exploração visual e narrativa', en: 'UNICEF — Visual direction & campaign craft' },
    caption: {
      pt: 'Estudo visual com foco em legibilidade institucional, ritmo editorial e impacto humano.',
      en: 'Visual exploration balancing institutional clarity, editorial pacing, and human storytelling.',
    },
    desktopSrc: '/assets/placeholders/case-desktop-16x10.svg',
    mobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    alt: {
      pt: 'Prévia de peça visual para UNICEF em proporção responsiva',
      en: 'Responsive visual study preview for UNICEF',
    },
  },
  {
    id: 'fiemg-moove',
    published: false,
    eyebrow: { pt: 'GALERIA · IDENTIDADE & UI', en: 'GALLERY · BRAND & UI' },
    title: { pt: 'FIEMG MOOVE — Sistema gráfico e telas', en: 'FIEMG MOOVE — Visual system & screens' },
    caption: {
      pt: 'Composição modular entre identidade de evento, componentes tipográficos e contraste acessível.',
      en: 'Modular pairing of event identity, typographic hierarchy, and accessible UI contrast.',
    },
    desktopSrc: '/assets/placeholders/compare-before-16x10.svg',
    mobileSrc: '/assets/placeholders/case-mobile-4x5.svg',
    alt: {
      pt: 'Prévia de composição visual FIEMG MOOVE',
      en: 'Visual composition preview for FIEMG MOOVE',
    },
  },
];
