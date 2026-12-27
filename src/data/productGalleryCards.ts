import { PRODUCT_BASE } from '../config/site';
import { DayZ_RAID_IMAGE_URLS } from './DayZImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
  href: string;
}

/** In-raid gallery cards on the DayZ products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'DayZ-player-esp',
    title: 'Player ESP & outlines',
    image: DayZ_RAID_IMAGE_URLS[0],
    imageAlt: 'DayZ gameplay screenshot 1',
    tag: 'Vision',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'See rival raiders with boxes, bones and distance even behind cover.',
      'Read health and nametags before you swing into a fight.',
      'Spot drones and cases like the “Drone Case” marker on your route.',
    ],
  },
  {
    id: 'DayZ-loot-esp',
    title: 'Loot & extract markers',
    image: DayZ_RAID_IMAGE_URLS[1],
    imageAlt: 'DayZ gameplay screenshot 2',
    tag: 'Loot',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Highlight medkits, materials and containers without opening every crate.',
      'Know how far the nearest extraction is while the timer runs down.',
      'Filter label clutter so only the tiers you want stay on screen.',
    ],
  },
  {
    id: 'DayZ-combat-aim',
    title: 'Combat lock & soft aim',
    image: DayZ_RAID_IMAGE_URLS[2],
    imageAlt: 'DayZ gameplay screenshot 3',
    tag: 'Combat',
    href: `${PRODUCT_BASE}pro/`,
    points: [
      'Keep a readable box on the target with live distance (e.g. 12m).',
      'Pair soft aim with skeleton ESP for hallway and bunker fights.',
      'Still see nearby loot and players so you are not tunnel-visioned.',
    ],
  },
];
