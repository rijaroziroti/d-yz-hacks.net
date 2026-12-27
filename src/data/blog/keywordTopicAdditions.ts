import type { BlogBlock } from './types';

/** Search questions answered where the existing guide already covers the subject. */
export const KEYWORD_TOPIC_ADDITIONS: Record<string, BlogBlock[]> = {
  'are-DayZ-cheats-safe': [
    { type: 'h2', text: 'What people mean by DayZ cheating' },
    { type: 'p', text: 'DayZ cheating can describe several different issues: unauthorized software, abuse of a game exploit, or behavior that only looks suspicious in a clip. Each has different evidence and rules. If you are assessing a product, read its actual feature list and the game provider’s current terms. If you are reporting another player, keep the unedited match context and use the official reporting path rather than assuming one unusual shot proves the cause.' },
  ],
  esp: [
    { type: 'h2', text: 'What does “DayZ wallhack” usually mean?' },
    { type: 'p', text: 'People often use wallhack as a broad name for player ESP that displays markers when a player is behind cover. That search term does not describe every setting in a specific product. Check whether the current listing names boxes, skeletons, distance, visibility filters, and team colors, then test only the options your tier actually includes. A clear feature list is more useful than a label that suggests every hidden object is visible.' },
    { type: 'h2', text: 'infected ESP in squad raids' },
    { type: 'p', text: 'infected ESP refers to PvE units and patrol paths, not human raiders. Filter machine markers separately from player ESP so your overlay stays legible when drones and ARC assets stack in one lane.' },
  ],
  loot: [
    { type: 'h2', text: 'Extraction ESP next to loot filters' },
    { type: 'p', text: 'Extraction esp routes matter when loot ESP containers highlight every crate in range. Prioritize exit timing and teammate labels before enabling long-range container spam, especially in trio extractions.' },
  ],
  external: [
    { type: 'h2', text: 'DMA DayZ cheat vs external loader' },
    { type: 'p', text: 'DMA DayZ cheat hardware reads the game from a second PC; a private external DayZ cheat still runs software on your gaming machine. Compare Cloud DMA utilities separately from Lite and Pro loaders—requirements and risk profiles differ.' },
  ],
  vehicles: [
    { type: 'h2', text: 'Vehicle ESP, FOB markers, and hazards are different categories' },
    { type: 'p', text: 'People looking for DayZ vehicle ESP may mean labels for nearby trucks, helicopters, or tanks. DayZ FOB ESP refers to base locations rather than the vehicles moving around them. Mine ESP, grenade ESP, and other throwables markers are yet another category: they concern short-lived hazards, not transport. A useful comparison asks which categories the current product actually lists, whether each can be filtered, and how its labels behave at distance. Do not infer that a player ESP or radar feature automatically includes helicopter ESP, tank ESP, FOB markers, or explosives. Check the current module list and ask support about anything the listing does not name.' },
  ],
  'map-overlay': [
    { type: 'h2', text: 'Map overlay versus a mortar calculator' },
    { type: 'p', text: 'A DayZ map overlay can help organize positions and routes. A mortar calculator is a separate tool that would need its own inputs, output, and current compatibility checks. A map marker alone does not calculate a shot. If you are comparing products for mortar use, ask whether the listing explicitly includes a calculator, what information it needs, and whether it works in the current game build. Keep this distinction in mind when reading competitor screenshots: a map with bearings is not proof that the product computes a reliable firing solution.' },
  ],
  'DayZ-anti-cheat-undetected': [
    { type: 'h2', text: 'Which anti-cheat does DayZ currently list?' },
    { type: 'p', text: '[Steam’s DayZ store page](https://store.steampowered.com/app/1867240/DayZ/) currently lists game as the game’s kernel-level anti-cheat. Older DayZ cheat discussions may mention BattlEye, so check the date and game version before relying on them. For a current DayZ anti-cheat question, start with the official listing and the latest game notice. A seller’s compatibility badge describes its own product status; it does not replace the game’s information or guarantee future account safety.' },
  ],
};
