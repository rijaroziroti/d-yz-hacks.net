/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
import { forumCopy } from '../data/forumCopy';

export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Live Raid Settings vs Practice Menus',
    description:
      'Which DayZ settings carry into live raids? Buyers compare HUD, controls & practice menus before enabling ESP on public extraction runs.',
  },
  'practice-console': {
    title: 'Forum: Controls Before Aim Modules',
    description:
      'Set camera, bindings and baseline drills before DayZ aim assist. Thread covers control profiles that make ESP and Pro modules easier to learn.',
  },
  'aim-drill-safe': {
    title: 'Forum: Practice Range Before Live Raids',
    description:
      'Use the practice range to test timing and recoil before live DayZ raids. Community notes on low-risk drills before enabling combat modules.',
  },
  'after-patch': {
    title: 'Forum: After an DayZ Update',
    description:
      'Post-patch checklist—game files, bindings, loader status & when to pause DayZ cheats until the status page shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: First Buy — Lite or Pro?',
    description:
      'ESP-only Lite vs Pro aim assist for first-time buyers. Links to the buy guide, products hub & live cheat status before checkout on PC.',
  },
  'aim-modules': {
    title: 'Forum: Which Tier Has Soft Aim?',
    description:
      'Compare Lite and Pro feature tables for DayZ ESP vs aim assist. Verify current modules on the site—not old forum screenshots—before you pay.',
  },
  'aim-drill-host': {
    title: 'Forum: Squad Route Practice',
    description:
      'Repeat one extract route with callouts before changing squad strats. Forum tips for DayZ trios balancing ESP reads and aim settings.',
  },
  'esp-include': {
    title: 'Forum: What Lite ESP Includes',
    description:
      'Boxes, team indicators and distance labels—what DayZ Lite lists and which modules require Pro.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time DayZ ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Aim Assist FOV That Feels Natural',
    description:
      'Soft bite cones & FOV limits that avoid snaps—pair search radius with in-game sensitivity for believable DayZ grow fights.',
  },
  'aim-smooth': {
    title: 'Forum: Aim Assist Smoothing Explained',
    description:
      'What smoothing sliders do for DayZ aim assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Practice bite timing without rage toggles—forum notes on keeping DayZ cheats believable in public DayZ queues.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro Upgrades',
    description:
      'Player ESP, radar and skin tools vs Pro aim assist—community picks for DayZ subscriptions.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro in Plain English',
    description:
      'ESP-only vs aim assist pricing—who should buy HWID spoofer utilities instead of upgrading combat tiers on dayz-hacks.net.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how DayZ skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: anti-cheat Init Failed on DayZ?',
    description:
      'anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on PC.',
  },
  'ext-loader': {
    title: 'Forum: External DayZ Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for DayZ ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on DayZ.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which DayZ Tier to Buy?',
    description:
      'Community tier advice for buy intent—Lite operator ESP vs Pro aim assist plus links to live loader status on dayz-hacks.net.',
  },
};

/** Curated snippets for each generated discussion; fallback copy remains for archived threads. */
const FORUM_ROUTE_META: Record<string, ForumPostMeta> = {
  'admin-official': { title: 'DayZ Forum: Settings for Online Servers', description: 'Community answers about DayZ settings, server options and which practice controls carry into an online session.' },
  'after-patch': { title: 'DayZ Forum: What to Check After an Update', description: 'Players compare DayZ update checks, settings and product status before returning to a session.' },
  'aim-drill-host': { title: 'DayZ Forum: Practicing with a Group', description: 'Discuss repeatable DayZ group drills, communication and ways to review a session together.' },
  'aim-drill-safe': { title: 'DayZ Forum: Aim Practice and Controls', description: 'Share DayZ practice ideas for learning controls and aim timing before joining an online server.' },
  'aim-modules': { title: 'DayZ Forum: Comparing Aim Features', description: 'Compare the listed DayZ aim features and plan details, with links to current product information.' },
  'aim-smooth': { title: 'DayZ Forum: Aim Smoothing Settings', description: 'Discuss DayZ aim smoothing controls, setup questions and how to compare available product settings.' },
  'eac-init': { title: 'DayZ Forum: Launch and Anti-Cheat Errors', description: 'Community troubleshooting for DayZ launch errors, game files and when to contact official support.' },
  'esp-include': { title: 'DayZ Forum: ESP and Overlay Options', description: 'Ask what DayZ overlay settings mean and compare player markers, spacing and display options.' },
  'esp-setup': { title: 'DayZ Forum: Setting Up an ESP Overlay', description: 'Discuss DayZ overlay setup, marker range and display clarity before changing your configuration.' },
  'ext-loader': { title: 'DayZ Forum: External Tool Setup Questions', description: 'Get community context on DayZ external tool setup, delivery steps and compatibility checks.' },
  'fov-settings': { title: 'DayZ Forum: FOV and Aim Range', description: 'Compare DayZ camera field of view with aim range settings and ask questions about display setup.' },
  'hwid-check': { title: 'DayZ Forum: HWID Restrictions and Recovery', description: 'Discuss DayZ hardware restriction signs, account bans and support steps before choosing a recovery option.' },
  'practice-console': { title: 'DayZ Forum: Control Setup Before a Session', description: 'Share DayZ control and camera setup tips, then compare practice routines for consistent play.' },
  'pre-install': { title: 'DayZ Forum: Checklist Before Installing Tools', description: 'Review DayZ compatibility, product status and delivery details before following a setup guide.' },
  'shot-timing-drill': { title: 'DayZ Forum: Practice and Timing Tips', description: 'Discuss DayZ practice routines, timing and control habits in this community question thread.' },
  'skin-info': { title: 'DayZ Forum: Skin Preview Questions', description: 'Ask how DayZ cosmetic previews work, what appears locally and what can show in a recording.' },
  'stream-check': { title: 'DayZ Forum: Checking Overlays in OBS', description: 'Compare DayZ overlay visibility in OBS and capture software before recording or streaming.' },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  const routeMeta = FORUM_ROUTE_META[slug];
  if (routeMeta) return routeMeta;
  const curated = FORUM_POST_META[slug];
  if (curated) return curated;
  const raidCopy = forumCopy[slug];
  if (raidCopy?.title && raidCopy.excerpt) {
    return { title: raidCopy.title, description: raidCopy.excerpt };
  }
  return undefined;
}
