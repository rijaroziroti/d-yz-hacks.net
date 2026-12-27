/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/DayZ).
 */
import { DayZ_IMAGE_URLS } from './DayZImageUrls';

export const heroMediaLibrary = [
  {
    id: 'DayZ-hero-1',
    hero: true,
    src: DayZ_IMAGE_URLS[0],
    alt: 'DayZ gameplay gallery image 1',
    caption: 'DayZ gameplay 1',
    captionDesc: 'User-provided DayZ image in the homepage gallery',
  },
  {
    id: 'DayZ-hero-2',
    hero: true,
    src: DayZ_IMAGE_URLS[1],
    alt: 'DayZ gameplay gallery image 2',
    caption: 'DayZ gameplay 2',
    captionDesc: 'User-provided DayZ image in the homepage gallery',
  },
  {
    id: 'DayZ-hero-3',
    hero: true,
    src: DayZ_IMAGE_URLS[2],
    alt: 'DayZ gameplay gallery image 3',
    caption: 'DayZ gameplay 3',
    captionDesc: 'User-provided DayZ image in the homepage gallery',
  },
  {
    id: 'DayZ-hero-4',
    hero: true,
    src: DayZ_IMAGE_URLS[3],
    alt: 'DayZ gameplay gallery image 4',
    caption: 'DayZ gameplay 4',
    captionDesc: 'User-provided DayZ image in the homepage gallery',
  },
  {
    id: 'DayZ-hero-5',
    hero: true,
    src: DayZ_IMAGE_URLS[4],
    alt: 'DayZ gameplay gallery image 5',
    caption: 'DayZ gameplay 5',
    captionDesc: 'User-provided DayZ image in the homepage gallery',
  },
] as const;

/** Blog / product galleries — five DayZ Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'DayZ-raid-1',
    src: DayZ_IMAGE_URLS[0],
    alt: 'DayZ gameplay image 1',
    caption: 'DayZ gameplay 1',
    captionDesc: 'User-provided DayZ image for site pages',
  },
  {
    id: 'DayZ-raid-2',
    src: DayZ_IMAGE_URLS[1],
    alt: 'DayZ gameplay image 2',
    caption: 'DayZ gameplay 2',
    captionDesc: 'User-provided DayZ image for site pages',
  },
  {
    id: 'DayZ-raid-3',
    src: DayZ_IMAGE_URLS[2],
    alt: 'DayZ gameplay image 3',
    caption: 'DayZ gameplay 3',
    captionDesc: 'User-provided DayZ image for site pages',
  },
  {
    id: 'DayZ-raid-4',
    src: DayZ_IMAGE_URLS[3],
    alt: 'DayZ gameplay image 4',
    caption: 'DayZ gameplay 4',
    captionDesc: 'User-provided DayZ image for site pages',
  },
  {
    id: 'DayZ-raid-5',
    src: DayZ_IMAGE_URLS[4],
    alt: 'DayZ gameplay image 5',
    caption: 'DayZ gameplay 5',
    captionDesc: 'User-provided DayZ image for site pages',
  },
  {
    id: 'DayZ-raid-6',
    src: DayZ_IMAGE_URLS[3],
    alt: 'DayZ gameplay image 4',
    caption: 'DayZ gameplay 4',
    captionDesc: 'User-provided DayZ image for site pages',
  },
  {
    id: 'DayZ-raid-7',
    src: DayZ_IMAGE_URLS[2],
    alt: 'DayZ gameplay image 3',
    caption: 'DayZ gameplay 3',
    captionDesc: 'User-provided DayZ image for site pages',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}
