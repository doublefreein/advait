import pageMediaData from '../../data/page-media.json';
import type { MediaItem } from './media';

export interface PageMediaEntry {
  hero_image?: string | null;
  hero_video?: MediaItem | null;
  hero_caption?: string | null;
  gallery?: MediaItem[];
}

export const pageMedia = pageMediaData as Record<string, PageMediaEntry>;

export function getPageMedia(pageId: string): PageMediaEntry {
  return pageMedia[pageId] ?? {};
}
