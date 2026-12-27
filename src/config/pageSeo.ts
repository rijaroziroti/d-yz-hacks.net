/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'DayZ Hacks for PC | ESP and Loader Status',
    description: 'Compare DayZ PC hacks, ESP and aim tools. Review current loader status, product features and setup details before choosing a plan.',
    h1: 'DayZ Hacks for PC',
    h2: 'ESP, Loot Intel & Aim Assist',
  },
  '/products/dayz-cheats/': {
    title: 'DayZ Hacks and ESP | Plans, Aim Tools and Utilities',
    description: 'Compare DayZ hacks, ESP plans, aim tools and utilities for PC. Review current features, availability and delivery before checkout.',
    h1: 'Buy DayZ Hacks for PC',
    h2: 'ESP, Aim Features & Utilities',
  },
  '/products/dayz-cheats/lite/': {
    title: 'DayZ ESP Tools | Lite Plan Features and Setup',
    description: 'Explore the DayZ Lite ESP plan, player markers and radar options. Check current compatibility and status before choosing a license.',
    h1: 'DayZ ESP Tools for PC',
  },
  '/products/dayz-cheats/pro/': {
    title: 'DayZ Aim Assist and ESP | Pro Plan for PC',
    description: 'Review DayZ Pro aim features, ESP options and setup details. Compare the current module list and loader status before upgrading.',
    h1: 'DayZ Pro Hacks: Aim Assist & ESP',
  },
  '/products/dayz-cheats/unlock-all/': {
    title: 'DayZ Skin Changer | Cosmetic Preview Tool',
    description: 'See how the DayZ skin preview tool works, what appears only on your PC and what streams can capture before choosing this add-on.',
    h1: 'DayZ Skin Changer and Cosmetic Preview',
  },
  '/products/dayz-cheats/hwid-spoofer/': {
    title: 'DayZ HWID Spoofer | Hardware Ban Recovery Tool',
    description: 'Review the DayZ HWID spoofer workflow, compatibility notes and setup steps. Learn how hardware restrictions differ from account bans.',
    h1: 'DayZ HWID Spoofer for Hardware Bans',
  },
  '/products/dayz-cheats/ugc/': {
    title: 'DayZ Ban Appeal Help | UGC Account Recovery',
    description: 'Organize a DayZ ban appeal with timelines, screenshots and notes. See what UGC recovery tools can document and what they cannot promise.',
    h1: 'DayZ Ban Appeal and Account Recovery',
  },
  '/products/dayz-cheats/cloud-dma/': {
    title: 'DayZ Cloud DMA Details | Setup and Compatibility',
    description: 'Review DayZ Cloud DMA requirements, two-PC setup and compatibility notes. Confirm current availability with support before checkout.',
    h1: 'DayZ Cloud DMA Details',
  },
  '/products/dayz-cheats/utilities/': {
    title: 'DayZ Cheat Utilities | Spoofer, UGC and DMA',
    description: 'Compare DayZ HWID, appeal and DMA utilities. Review intended use, compatibility and current availability before selecting an option.',
    h1: 'DayZ Cheat Utilities: Spoofer and Recovery',
  },
  '/products/dayz-cheats/details/': {
    title: 'DayZ Cheat Plans | Pricing, Features and Delivery',
    description: 'Compare DayZ plan features, license terms and portal delivery. Check product status and current pricing before you place an order.',
    h1: 'DayZ Cheat Pricing, Plans and Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'DayZ Hacks Guides | ESP, Setup and PC Tips',
    description: 'Browse DayZ hacks and PC guides on ESP, setup, product features, account risk and updates. Find practical answers by topic before choosing a tool.',
    h1: 'DayZ hacks Guides',
    h2: 'ESP, aim features & patch-day setup',
  },
  '/forum/': {
    title: 'DayZ Forum | Setup, ESP and Product Questions',
    description: 'Read community discussions about DayZ setup, ESP options, product status and support. Search threads or compare answers with current guides.',
    h1: 'DayZ Forum: Setup, ESP and Product Help',
    h2: 'Gameplay Discussions & Support',
  },
  '/reviews/': {
    title: 'DayZ Hacks Reviews | Customer Feedback and Ratings',
    description: 'Browse customer feedback about DayZ hacks setup, features and support. Filter reviews by product or rating and read the review policy.',
    h1: 'DayZ hacks Reviews',
    h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'DayZ Product FAQ | Plans, Setup and Account Risk',
    description: 'Get answers about DayZ product plans, setup, checkout, compatibility and account risk. Review common questions before making a purchase.',
    h1: 'DayZ Hacks FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'DayZ Store Terms | Digital Access and Refunds',
    description: 'Review dayz-hacks.net terms for digital access, delivery, refunds, acceptable use and payment disputes before placing an order.',
    h1: 'DayZ Store Terms of Sale',
  },
  '/about/': {
    title: 'About dayz-hacks.net | DayZ Guides and Support',
    description: 'Learn about dayz-hacks.net, our DayZ product information, status updates, support channels and approach to compatibility claims.',
    h1: 'About DayZ Hacks and dayz-hacks.net',
  },
  '/status/': {
    title: 'DayZ Product Status | Availability and Updates',
    description: 'Check current DayZ product availability and update status before setup. Status can change after game updates; no label guarantees account safety.',
    h1: 'DayZ Product Status and Availability',
  },
  '/support/': {
    title: 'DayZ Hacks Support | Setup, Access and Checkout',
    description: 'Get help with DayZ hacks access, setup or checkout. Include your order ID, game version and exact error message for a faster response.',
    h1: 'DayZ hacks Support',
    h2: 'Loader, checkout & setup help',
  },
  '/privacy/': {
    title: 'Privacy Policy | dayz-hacks.net Data Practices',
    description: 'Read how dayz-hacks.net handles analytics, support messages and checkout partner data, and learn how to request access or deletion.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | DayZ Product Help',
    description: 'This page could not be found. Browse DayZ product guides, check current status, return to the store or contact support for help.',
    h1: 'DayZ Page Not Found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
