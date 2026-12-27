/**
 * Supporting blog slugs (noindex → primary canonical) + thin forum mirrors.
 * Keep in sync with src/config/blogSeoIndex.ts
 */
export const BLOG_SUPPORT_CANONICAL = [
  { slug: 'elite', canonical: '/products/dayz-cheats/' },
  { slug: 'buy-DayZ-combat-assist-ranked', canonical: '/blog/buy-guide/' },
  { slug: 'undetected-DayZ-cheats', canonical: '/status/' },
  { slug: 'DayZ-combat-assist-silent-magic-bullet', canonical: '/blog/recoil/' },
  { slug: 'DayZ-resources-aim', canonical: '/blog/recoil/' },
  { slug: 'DayZ-esp-ESP', canonical: '/blog/esp/' },
  { slug: 'DayZ-anti-cheat-undetected', canonical: '/status/' },
  { slug: 'roles', canonical: '/blog/bones/' },
  { slug: 'vehicles', canonical: '/blog/map-overlay/' },
  { slug: 'cameras', canonical: '/blog/fov/' },
];

/** `@deprecated` use BLOG_SUPPORT_CANONICAL */
export const BLOG_SUPPORT_OF = BLOG_SUPPORT_CANONICAL;

/** Meta-refresh / noindex blog duplicates */
export const BLOG_REDIRECT_DUPLICATES = BLOG_SUPPORT_CANONICAL.map((r) => r.slug);

/** Thin forum stubs (`thinMirror` in forum data) — noindex, canonical to guide. */
export const FORUM_MIRROR_THREADS = [
  { slug: 'esp-include', canonical: '/blog/esp/' },
  { slug: 'esp-setup', canonical: '/blog/esp/' },
  { slug: 'fov-settings', canonical: '/blog/fov/' },
  { slug: 'aim-smooth', canonical: '/blog/aimbot/' },
  { slug: 'shot-timing-drill', canonical: '/blog/bones/' },
  { slug: 'elite-tools', canonical: '/products/dayz-cheats/' },
  { slug: 'lite-pro', canonical: '/products/dayz-cheats/' },
  { slug: 'skin-info', canonical: '/blog/skins/' },
  { slug: 'anti-cheat-init', canonical: '/blog/eac-error/' },
  { slug: 'ext-loader', canonical: '/blog/external/' },
  { slug: 'stream-check', canonical: '/blog/stream-proof/' },
  { slug: 'hwid-check', canonical: '/blog/hwid/' },
  { slug: 'pre-install', canonical: '/blog/features/' },
  { slug: 'choose-tier', canonical: '/blog/buy-guide/' },
];

/** Full forum discussions (indexable, self-canonical). */
export const FORUM_UNIQUE_THREADS = [
  'admin-official',
  'practice-console',
  'aim-drill-safe',
  'after-patch',
  'aim-modules',
  'aim-drill-host',
];
