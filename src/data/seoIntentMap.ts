/**
 * One primary URL per search intent — use on hub pages and internal linking.
 * Secondary URLs support the primary; long-tail supporting blogs stay indexable with self-canonicals.
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional DayZ cheats',
    primaryPath: '/products/dayz-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/dayz-cheats/pro/', label: 'Pro aim assist' },
      { path: '/products/dayz-cheats/lite/', label: 'Buy undetected ESP (Lite)' },
      { path: '/blog/buy-guide/', label: 'Buy cheats for DayZ' },
      { path: '/status/', label: 'DayZ cheat status' },
    ],
    rule: 'Money intent → hub or tier page; always check status before checkout.',
  },
  {
    intent: 'DayZ hacks (synonym for cheats)',
    primaryPath: '/blog/what-are-DayZ-cheats/',
    primaryLabel: 'Cheats & hacks explained',
    secondary: [
      { path: '/', label: 'Home' },
      { path: '/products/dayz-cheats/', label: 'Products hub' },
    ],
    rule: 'Hacks queries → education page; checkout on products hub.',
  },
  {
    intent: 'Cheats for DayZ / buy undetected ESP',
    primaryPath: '/products/dayz-cheats/lite/',
    primaryLabel: 'Lite ESP tier',
    secondary: [
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/blog/esp/', label: 'ESP setup' },
      { path: '/status/', label: 'Status' },
    ],
    rule: 'ESP buy intent → Lite; confirm Online before payment.',
  },
  {
    intent: 'DayZ survival: food, water, temperature and health',
    primaryPath: '/blog/dayz-survival-guide/',
    primaryLabel: 'Food, water and health guide',
    secondary: [
      { path: '/status/', label: 'status page' },
      { path: '/blog/dayz-beginner-survival-guide/', label: 'Beginner survival tips' },
    ],
    rule: 'Survival questions link to practical food, water, temperature and health guidance.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    primaryPath: '/products/dayz-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/products/dayz-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Commercial HWID queries → product; how-to → blog.',
  },
  {
    intent: 'Account / UGC recovery',
    primaryPath: '/products/dayz-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/dayz-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC buy intent stays on UGC.',
  },
  {
    intent: 'Triggerbot / aim assist / combat modules',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Aim assist & triggerbot guide',
    secondary: [
      { path: '/blog/recoil/', label: 'No recoil tuning' },
      { path: '/blog/fov/', label: 'Aim FOV' },
      { path: '/products/dayz-cheats/pro/', label: 'Pro tier' },
    ],
    rule: 'Silent/magic bullet URL is noindex → /blog/aimbot/; deep tuning stays on aimbot guide.',
  },
  {
    intent: 'World ESP / skeleton / drone / infected ESP',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP & world markers guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot & extraction ESP' },
      { path: '/blog/map-overlay/', label: '2D radar' },
      { path: '/products/dayz-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Buy-ESP support URL is noindex → /blog/esp/; setup depth stays on ESP guide.',
  },
  {
    intent: 'Loot ESP containers / extraction esp',
    primaryPath: '/blog/loot/',
    primaryLabel: 'Loot ESP guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player & world ESP' },
      { path: '/products/dayz-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Container loot intent → loot guide; players → esp guide.',
  },
  {
    intent: 'No recoil / weapon handling',
    primaryPath: '/blog/recoil/',
    primaryLabel: 'Recoil & combat tuning',
    secondary: [{ path: '/blog/aimbot/', label: 'Aim assist' }],
    rule: 'No recoil phrases → recoil guide; confirm module names on Pro listing.',
  },
  {
    intent: 'Private external cheat / DMA DayZ',
    primaryPath: '/blog/external/',
    primaryLabel: 'External loader guide',
    secondary: [
      { path: '/products/dayz-cheats/utilities/', label: 'DMA utilities' },
      { path: '/blog/features/', label: 'Feature checklist' },
    ],
    rule: 'Generic DMA education only—no third-party brand landing pages.',
  },
  {
    intent: 'DayZ beginner survival and first-session basics',
    primaryPath: '/blog/dayz-beginner-survival-guide/',
    primaryLabel: 'Beginner survival guide',
    secondary: [
      { path: '/blog/dayz-map-guide/', label: 'Map and loot locations' },
      { path: '/blog/dayz-survival-guide/', label: 'Food, water and health' },
    ],
    rule: 'Begin with orientation and essential needs before planning longer routes.',
  },
  {
    intent: 'DayZ map, loot locations and travel routes',
    primaryPath: '/blog/dayz-map-guide/',
    primaryLabel: 'Map and loot locations guide',
    secondary: [
      { path: '/products/dayz-cheats/', label: 'Products hub' },
      { path: '/blog/dayz-beginner-survival-guide/', label: 'Beginner survival basics' },
    ],
    rule: 'Use landmarks, cover and fallback destinations to plan each route.',
  },
  {
    intent: 'Loader status / patch day',
    primaryPath: '/status/',
    primaryLabel: 'status page',
    secondary: [{ path: '/blog/patch-day/', label: 'Patch-day checklist (primary)' }],
    rule: 'Status is truth after anti-cheat updates; DayZ-patch-day-checklist is noindex → patch-day.',
  },
  {
    intent: '2D radar / map overlay',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: '2D radar guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player ESP' },
      { path: '/products/dayz-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Map overlay intent stays on map-overlay guide.',
  },
  {
    intent: 'Buy Pro aim assist / ranked raids',
    primaryPath: '/blog/buy-DayZ-combat-assist-ranked/',
    primaryLabel: 'Buy Pro aim assist guide',
    secondary: [
      { path: '/blog/DayZ-combat-assist-esp-explained/', label: 'Aim assist & ESP tuning' },
      { path: '/blog/loot/', label: 'Product guide' },
    ],
    rule: 'High-intent buyers → Official server checkout guide; tune on combat assist article.',
  },
  {
    intent: 'DayZ base building, storage and defense',
    primaryPath: '/blog/dayz-base-building-guide/',
    primaryLabel: 'Base building guide',
    secondary: [
      { path: '/blog/dayz-map-guide/', label: 'Map and location planning' },
      { path: '/blog/dayz-survival-guide/', label: 'Food, water and health' },
    ],
    rule: 'Keep the build practical, organized and maintainable for the group.',
  },
];
