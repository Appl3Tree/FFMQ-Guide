import { KEY_ITEMS } from './companionsData';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import type { NavTabId, RegionId } from '../types/guide';

export type TrackableCategory =
  | 'walkthrough'
  | 'battlefield'
  | 'weapon'
  | 'armor'
  | 'spell'
  | 'key-item'
  | 'ra-challenge';

export interface TrackableItem {
  id: string;
  label: string;
  spoilerLabel?: string;
  category: TrackableCategory;
  regionId?: RegionId;
  missable?: boolean;
  tab: NavTabId;
  stopId: string;
}

const WALKTHROUGH_TRACKABLES: TrackableItem[] = WALKTHROUGH_STOPS.map((stop) => ({
  id: stop.id,
  label: stop.title,
  spoilerLabel: stop.spoilerTitle,
  category: 'walkthrough',
  regionId: stop.regionId,
  tab: 'walkthrough',
  stopId: stop.id,
}));

const BATTLEFIELD_TRACKABLES: TrackableItem[] = [
  { id: 'bf-01', label: 'Battlefield #1 — North of Level Forest (54 EXP)', category: 'battlefield', regionId: 'foresta', tab: 'battlefields', stopId: 'bf-01' },
  { id: 'bf-02', label: 'Battlefield #2 — West of Sand Temple (Charm)', category: 'battlefield', regionId: 'foresta', tab: 'battlefields', stopId: 'bf-02' },
  { id: 'bf-03', label: 'Battlefield #3 — East of Sand Temple (150 GP)', category: 'battlefield', regionId: 'foresta', tab: 'battlefields', stopId: 'bf-03' },
  { id: 'bf-04', label: 'Battlefield #4 — South of Libra Temple (99 EXP)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-04' },
  { id: 'bf-05', label: 'Battlefield #5 — East of Libra Temple (300 GP)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-05' },
  { id: 'bf-06', label: 'Battlefield #6 — South of Aquaria (Magic Ring)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-06' },
  { id: 'bf-07', label: 'Battlefield #7 — East of Aquaria (99 EXP)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-07' },
  { id: 'bf-08', label: 'Battlefield #8 — West of Wintry Cave (600 GP)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-08' },
  { id: 'bf-09', label: 'Battlefield #9 — South of Ice Pyramid (540 EXP)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-09' },
  { id: 'bf-10', label: 'Battlefield #10 — North of Libra Temple (Exit)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-10' },
  { id: 'bf-11', label: 'Battlefield #11 — North of Wintry Temple (744 EXP)', category: 'battlefield', regionId: 'aquaria', tab: 'battlefields', stopId: 'bf-11' },
  { id: 'bf-12', label: 'Battlefield #12 — North of Focus Tower (900 GP)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-12' },
  { id: 'bf-13', label: 'Battlefield #13 — Focus Tower–Fireburg (Gemini Crest)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-13' },
  { id: 'bf-14', label: 'Battlefield #14 — East of Fireburg (816 EXP)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-14' },
  { id: 'bf-15', label: 'Battlefield #15 — West of Fireburg (1,200 GP)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-15' },
  { id: 'bf-16', label: 'Battlefield #16 — South of the Mine (Thunder)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-16' },
  { id: 'bf-17', label: 'Battlefield #17 — West of Volcano (1,200 EXP)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-17' },
  { id: 'bf-18', label: 'Battlefield #18 — East of Volcano (1,068 EXP)', category: 'battlefield', regionId: 'fireburg', tab: 'battlefields', stopId: 'bf-18' },
  { id: 'bf-19', label: 'Battlefield #19 — East of Kaidge Temple (2,808 EXP)', category: 'battlefield', regionId: 'windia', tab: 'battlefields', stopId: 'bf-19' },
  { id: 'bf-20', label: 'Battlefield #20 — South of Windia (2,700 EXP)', category: 'battlefield', regionId: 'windia', tab: 'battlefields', stopId: 'bf-20' },
];

const WEAPON_TRACKABLES: TrackableItem[] = [
  { id: 'wpn-steel-sword', label: 'Steel Sword', category: 'weapon', regionId: 'foresta', tab: 'armory-spells', stopId: 'wpn-steel-sword' },
  { id: 'wpn-knight-sword', label: 'Knight Sword', category: 'weapon', regionId: 'aquaria', tab: 'armory-spells', stopId: 'wpn-knight-sword' },
  { id: 'wpn-excalibur', label: 'Excalibur', category: 'weapon', regionId: 'windia', tab: 'armory-spells', stopId: 'wpn-excalibur' },
  { id: 'wpn-axe', label: 'Axe', category: 'weapon', regionId: 'foresta', tab: 'armory-spells', stopId: 'wpn-axe' },
  { id: 'wpn-battle-axe', label: 'Battle Axe', category: 'weapon', regionId: 'fireburg', missable: true, tab: 'armory-spells', stopId: 'wpn-battle-axe' },
  { id: 'wpn-giants-axe', label: 'Giant’s Axe', category: 'weapon', regionId: 'windia', tab: 'armory-spells', stopId: 'wpn-giants-axe' },
  { id: 'wpn-cat-claw', label: 'Cat Claw', category: 'weapon', regionId: 'aquaria', tab: 'armory-spells', stopId: 'wpn-cat-claw' },
  { id: 'wpn-charm-claw', label: 'Charm Claw', category: 'weapon', regionId: 'fireburg', tab: 'armory-spells', stopId: 'wpn-charm-claw' },
  { id: 'wpn-dragon-claw', label: 'Dragon Claw', category: 'weapon', regionId: 'windia', tab: 'armory-spells', stopId: 'wpn-dragon-claw' },
  { id: 'wpn-bomb', label: 'Bomb', category: 'weapon', regionId: 'foresta', tab: 'armory-spells', stopId: 'wpn-bomb' },
  { id: 'wpn-jumbo-bomb', label: 'Jumbo Bomb', category: 'weapon', regionId: 'aquaria', tab: 'armory-spells', stopId: 'wpn-jumbo-bomb' },
  { id: 'wpn-mega-grenade', label: 'Mega Grenade', category: 'weapon', regionId: 'fireburg', tab: 'armory-spells', stopId: 'wpn-mega-grenade' },
];

const ARMOR_TRACKABLES: TrackableItem[] = [
  { id: 'arm-steel-armor', label: 'Steel Armor', category: 'armor', regionId: 'foresta', tab: 'armory-spells', stopId: 'arm-steel-armor' },
  { id: 'arm-noble-armor', label: 'Noble Armor', category: 'armor', regionId: 'aquaria', tab: 'armory-spells', stopId: 'arm-noble-armor' },
  { id: 'arm-gaias-armor', label: 'Gaia’s Armor', category: 'armor', regionId: 'endgame', tab: 'armory-spells', stopId: 'arm-gaias-armor' },
  { id: 'arm-steel-helm', label: 'Steel Helm', category: 'armor', regionId: 'aquaria', missable: true, tab: 'armory-spells', stopId: 'arm-steel-helm' },
  { id: 'arm-moon-helm', label: 'Moon Helm', category: 'armor', regionId: 'fireburg', tab: 'armory-spells', stopId: 'arm-moon-helm' },
  { id: 'arm-apollo-helm', label: 'Apollo Helm', category: 'armor', regionId: 'windia', tab: 'armory-spells', stopId: 'arm-apollo-helm' },
  { id: 'arm-steel-shield', label: 'Steel Shield (Missable — Pre-Jumbo Bomb)', category: 'armor', regionId: 'foresta', missable: true, tab: 'armory-spells', stopId: 'arm-steel-shield' },
  { id: 'arm-venus-shield', label: 'Venus Shield', category: 'armor', regionId: 'aquaria', tab: 'armory-spells', stopId: 'arm-venus-shield' },
  { id: 'arm-aegis-shield', label: 'Aegis Shield', category: 'armor', regionId: 'endgame', tab: 'armory-spells', stopId: 'arm-aegis-shield' },
  { id: 'arm-charm', label: 'Charm', category: 'armor', regionId: 'foresta', tab: 'armory-spells', stopId: 'arm-charm' },
  { id: 'arm-magic-ring', label: 'Magic Ring', category: 'armor', regionId: 'aquaria', tab: 'armory-spells', stopId: 'arm-magic-ring' },
  { id: 'arm-cupid-locket', label: 'Cupid Locket', category: 'armor', regionId: 'windia', tab: 'armory-spells', stopId: 'arm-cupid-locket' },
];

const SPELL_TRACKABLES: TrackableItem[] = [
  { id: 'sp-exit', label: 'Exit (White)', category: 'spell', regionId: 'aquaria', tab: 'armory-spells', stopId: 'sp-exit' },
  { id: 'sp-cure', label: 'Cure (White)', category: 'spell', regionId: 'foresta', tab: 'armory-spells', stopId: 'sp-cure' },
  { id: 'sp-heal', label: 'Heal (White · Missable — Falls Basin)', category: 'spell', regionId: 'aquaria', missable: true, tab: 'armory-spells', stopId: 'sp-heal' },
  { id: 'sp-life', label: 'Life (White)', category: 'spell', regionId: 'fireburg', tab: 'armory-spells', stopId: 'sp-life' },
  { id: 'sp-quake', label: 'Quake (Black)', category: 'spell', regionId: 'foresta', tab: 'armory-spells', stopId: 'sp-quake' },
  { id: 'sp-blizzard', label: 'Blizzard (Black)', category: 'spell', regionId: 'aquaria', tab: 'armory-spells', stopId: 'sp-blizzard' },
  { id: 'sp-fire', label: 'Fire (Black)', category: 'spell', regionId: 'foresta', tab: 'armory-spells', stopId: 'sp-fire' },
  { id: 'sp-aero', label: 'Aero (Black)', category: 'spell', regionId: 'fireburg', tab: 'armory-spells', stopId: 'sp-aero' },
  { id: 'sp-thunder', label: 'Thunder (Wizard)', category: 'spell', regionId: 'fireburg', tab: 'armory-spells', stopId: 'sp-thunder' },
  { id: 'sp-white', label: 'White (Wizard)', category: 'spell', regionId: 'fireburg', tab: 'armory-spells', stopId: 'sp-white' },
  { id: 'sp-meteor', label: 'Meteor (Wizard)', category: 'spell', regionId: 'windia', tab: 'armory-spells', stopId: 'sp-meteor' },
  { id: 'sp-flare', label: 'Flare (Wizard)', category: 'spell', regionId: 'windia', tab: 'armory-spells', stopId: 'sp-flare' },
];

const KEY_ITEM_REGIONS: Record<string, RegionId> = {
  'key-sand-coin': 'foresta',
  'key-river-coin': 'aquaria',
  'key-sun-coin': 'fireburg',
  'key-sky-coin': 'windia',
  'key-libra-crest': 'aquaria',
  'key-gemini-crest': 'fireburg',
  'key-mobius-crest': 'endgame',
  'key-tree-wither': 'foresta',
  'key-elixir': 'foresta',
  'key-wakewater': 'aquaria',
  'key-magic-mirror': 'aquaria',
  'key-venus-key': 'aquaria',
  'key-multi-key': 'fireburg',
  'key-mask': 'fireburg',
  'key-thunder-rock': 'endgame',
  'key-captain-cap': 'endgame',
};

const KEY_ITEM_TRACKABLES: TrackableItem[] = KEY_ITEMS.map((item) => ({
  id: item.id,
  label: `${item.name} (${item.category})`,
  category: 'key-item',
  regionId: KEY_ITEM_REGIONS[item.id] ?? 'foresta',
  tab: 'companions',
  stopId: item.id,
}));

const RA_CHALLENGE_TRACKABLES: TrackableItem[] = [
  { id: 'ra-01', label: 'Achievement: No Grinding Allowed! (10 pts)', category: 'ra-challenge', regionId: 'foresta', missable: true, tab: 'achievements', stopId: 'ra-01' },
  { id: 'ra-02', label: 'Achievement: Bone Collector (10 pts)', category: 'ra-challenge', regionId: 'foresta', missable: true, tab: 'achievements', stopId: 'ra-02' },
  { id: 'ra-03', label: 'Achievement: Never Saw It Coming (10 pts)', category: 'ra-challenge', regionId: 'aquaria', missable: true, tab: 'achievements', stopId: 'ra-03' },
  { id: 'ra-04', label: 'Achievement: Speak No Evil (10 pts)', category: 'ra-challenge', regionId: 'fireburg', missable: true, tab: 'achievements', stopId: 'ra-04' },
  { id: 'ra-05', label: 'Achievement: Death Unbecomes Us (10 pts)', category: 'ra-challenge', regionId: 'windia', missable: true, tab: 'achievements', stopId: 'ra-05' },
  { id: 'ra-06', label: 'Achievement: Duck and Cover (5 pts)', category: 'ra-challenge', regionId: 'foresta', missable: true, tab: 'achievements', stopId: 'ra-06' },
  { id: 'ra-07', label: 'Achievement: The Bright Side (10 pts)', category: 'ra-challenge', regionId: 'aquaria', missable: true, tab: 'achievements', stopId: 'ra-07' },
  {
    id: 'ra-08',
    label: 'Achievement: Illiterate — No-Magic Dark King (25 pts)',
    spoilerLabel: 'Achievement: Illiterate — No-Magic Final Boss (25 pts)',
    category: 'ra-challenge',
    regionId: 'endgame',
    missable: true,
    tab: 'achievements',
    stopId: 'ra-08',
  },
  {
    id: 'ra-09',
    label: 'Achievement: Paper Tiger — Dark King Cure Overflow (2 pts)',
    spoilerLabel: 'Achievement: Paper Tiger — Final Boss Cure Overflow (2 pts)',
    category: 'ra-challenge',
    regionId: 'endgame',
    missable: true,
    tab: 'achievements',
    stopId: 'ra-09',
  },
  {
    id: 'ra-10',
    label: 'Achievement: The Black Hand — All Doom Castle Chests (10 pts)',
    spoilerLabel: 'Achievement: The Black Hand — All Upper Tower Chests (10 pts)',
    category: 'ra-challenge',
    regionId: 'endgame',
    missable: true,
    tab: 'achievements',
    stopId: 'ra-10',
  },
];

export const TRACKABLE_ITEMS: TrackableItem[] = [
  ...WALKTHROUGH_TRACKABLES,
  ...BATTLEFIELD_TRACKABLES,
  ...WEAPON_TRACKABLES,
  ...ARMOR_TRACKABLES,
  ...SPELL_TRACKABLES,
  ...KEY_ITEM_TRACKABLES,
  ...RA_CHALLENGE_TRACKABLES,
];

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: Set<string> = new Set(TRACKABLE_ITEMS.map((item) => item.id));
