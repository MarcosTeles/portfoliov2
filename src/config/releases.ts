import { CASES, type CaseItem } from '../data/cases';
import { WIPS, type WipItem } from '../data/wips';
import { GALLERY_ITEMS, type GalleryItem } from '../data/gallery';
import { FEED_POSTS, type FeedPost } from '../data/feed';

/**
 * Incremental Release Switch:
 * Set PUBLIC_SHOWCASE_PREVIEW=true locally to preview unreleased showcase blocks.
 * In production builds this remains false so Astro physically omits unreleased sections/routes.
 */
export const PREVIEW_ALL = import.meta.env.PUBLIC_SHOWCASE_PREVIEW === 'true';

export function getPublishedCases(): CaseItem[] {
  return PREVIEW_ALL ? CASES : CASES.filter((item) => item.published);
}

export function shouldShowAllCasesButton(): boolean {
  return getPublishedCases().length >= 3;
}

export function getPublishedCaseBySlug(slug: string): CaseItem | undefined {
  return getPublishedCases().find((item) => item.slug === slug);
}

export function getPublishedWips(): WipItem[] {
  return PREVIEW_ALL ? WIPS : WIPS.filter((item) => item.published);
}

export function getPublishedGallery(): GalleryItem[] {
  return PREVIEW_ALL ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.published);
}

export function hasPublishedWipOrGallery(): boolean {
  return getPublishedWips().length > 0 || getPublishedGallery().length > 0;
}

export function getPublishedFeed(): FeedPost[] {
  return PREVIEW_ALL ? FEED_POSTS : FEED_POSTS.filter((item) => item.published);
}

export function isFeedPublished(): boolean {
  return getPublishedFeed().length > 0;
}
