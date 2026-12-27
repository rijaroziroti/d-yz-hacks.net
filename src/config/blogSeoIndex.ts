/**
 * Thin or supporting blog URLs: noindex + canonical to the primary guide (avoids cannibalization).
 */
export const BLOG_CANONICAL_ALIASES: Record<string, string> = {
  elite: '/products/dayz-cheats/',
  'buy-DayZ-combat-assist-ranked': '/blog/buy-guide/',
  'undetected-DayZ-cheats': '/status/',
  'DayZ-combat-assist-silent-magic-bullet': '/blog/recoil/',
  'DayZ-resources-aim': '/blog/recoil/',
  'DayZ-esp-ESP': '/blog/esp/',
  'DayZ-anti-cheat-undetected': '/status/',
  roles: '/blog/bones/',
  vehicles: '/blog/map-overlay/',
  cameras: '/blog/fov/',
};

function normalizeBlogPath(path: string): string {
  let p = path.trim();
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

/** Canonical target when this slug should not compete in the index; undefined = self-canonical indexable. */
export function getBlogCanonicalPolicy(slug: string, supportOf?: string): string | undefined {
  const alias = BLOG_CANONICAL_ALIASES[slug];
  if (alias) return alias;
  if (supportOf?.trim()) return normalizeBlogPath(supportOf);
  return undefined;
}

export function isBlogSeoAlias(slug: string, supportOf?: string): boolean {
  return Boolean(getBlogCanonicalPolicy(slug, supportOf));
}
