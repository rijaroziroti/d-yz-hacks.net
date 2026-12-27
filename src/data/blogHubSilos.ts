/** Topic hubs on /blog/ — one primary link per silo (no duplicate hrefs). */
export interface BlogHubSilo {
  id: string;
  title: string;
  links: { href: string; label: string }[];
}

export const BLOG_HUB_SILOS: BlogHubSilo[] = [
  {
    id: 'buy',
    title: 'Buy & checkout',
    links: [
      { href: '/blog/buy-guide/', label: 'Subscription worth it?' },
      { href: '/blog/dayz-map-guide/', label: 'DayZ map and loot locations' },
      { href: '/products/dayz-cheats/', label: 'Products hub' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/use-codes/', label: 'After checkout setup' },
    ],
  },
  {
    id: 'combat',
    title: 'Shooting & map awareness',
    links: [
      { href: '/blog/esp/', label: 'map awareness' },
      { href: '/blog/aimbot/', label: 'Shot assistance' },
      { href: '/blog/DayZ-combat-assist-esp-explained/', label: 'Shooting and awareness' },
      { href: '/blog/map-overlay/', label: 'Reading floor spacing' },
      { href: '/products/dayz-cheats/lite/', label: 'Buy Lite' },
      { href: '/products/dayz-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'survival',
    title: 'Survival & world knowledge',
    links: [
      { href: '/blog/dayz-beginner-survival-guide/', label: 'Beginner survival guide' },
      { href: '/blog/dayz-map-guide/', label: 'Map and loot locations' },
      { href: '/blog/dayz-base-building-guide/', label: 'Base building guide' },
      { href: '/blog/dayz-survival-guide/', label: 'Food, water and health' },
    ],
  },
  {
    id: 'recovery',
    title: 'HWID & accounts',
    links: [
      { href: '/blog/hwid/', label: 'HWID guide' },
      { href: '/products/dayz-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/dayz-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/DayZ-accounts/', label: 'Accounts after ban' },
    ],
  },
];
