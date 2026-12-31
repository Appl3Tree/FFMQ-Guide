import type { EditionMode, NavTabId, RegionId } from '../types/guide';

export const GUIDE_SLUG = 'ffmq';
export const GUIDE_TITLE = 'Final Fantasy Mystic Quest';
export const GUIDE_SUBTITLE = 'SNES 100% Crystal Atlas — 4 Regions, 20 Battlefields, 12 Spells & RA #909';

export const STORAGE_KEY = 'ffmqGuide.state.v2';
export const THEME_STORAGE_KEY = 'ffmqGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ffmq';

export const REGION_META: {
  id: RegionId;
  order: number;
  label: string;
  shortLabel: string;
  crystal: string;
  dungeons: string;
  highlight?: string;
}[] = [
  {
    id: 'foresta',
    order: 1,
    label: 'Region 1: Foresta (Earth Crystal)',
    shortLabel: 'Foresta',
    crystal: 'Crystal of Earth',
    dungeons: 'Hill of Destiny · Level Forest · Bone Dungeon',
    highlight: 'GRAB STEEL SHIELD BEFORE FALLS BASIN!',
  },
  {
    id: 'aquaria',
    order: 2,
    label: 'Region 2: Aquaria (Water Crystal)',
    shortLabel: 'Aquaria',
    crystal: 'Crystal of Water',
    dungeons: 'Wintry Cave · Falls Basin · Ice Pyramid',
    highlight: 'HEAL SPELL PERMANENT CUTOFF!',
  },
  {
    id: 'fireburg',
    order: 3,
    label: 'Region 3: Fireburg (Fire Crystal)',
    shortLabel: 'Fireburg',
    crystal: 'Crystal of Fire',
    dungeons: 'Mine · Volcano · Lava Dome',
    highlight: 'GEMINI CREST & MEGA GRENADE',
  },
  {
    id: 'windia',
    order: 4,
    label: 'Region 4: Windia (Wind Crystal)',
    shortLabel: 'Windia',
    crystal: 'Crystal of Wind',
    dungeons: 'Alive Forest · Giant Tree · Mt. Gale · Pazuzu’s Tower',
    highlight: 'DRAGON CLAW · EXCALIBUR · FLARE',
  },
  {
    id: 'endgame',
    order: 5,
    label: 'Endgame: Mac’s Ship & Upper Focus Tower',
    shortLabel: 'Endgame',
    crystal: '4-Crystal Summit',
    dungeons: 'Spencer North · Mac’s Ship · Upper Focus Tower',
    highlight: 'GAIA’S ARMOR · AEGIS · CURE OVERFLOW',
  },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    mechanicsNote: string;
    raAndRomNote: string;
  }
> = {
  'snes-us': {
    label: 'US SNES (v1.0 & v1.1 Rev 1 · 1992)',
    shortLabel: 'US SNES',
    platforms: 'SNES (US) · Wii Virtual Console (2010)',
    mechanicsNote:
      'Offensive Life spell bug instant-kills non-undead foes (fails on undead); Cure overflow active on final boss; v1.1 fixes the Falls Basin / Mine / Spencer’s Place Song $0A music freeze.',
    raAndRomNote:
      'RetroAchievements #909 (51 cheevos / 324 pts) strictly requires US Rev 1 (MD5 f7faeae5a847c098d677070920769ca2).',
  },
  'jp-pal': {
    label: 'JP (FF USA) & PAL (Mystic Quest Legend · 1993)',
    shortLabel: 'JP / PAL',
    platforms: 'Super Famicom (JP) · SNES PAL (EN/FR/DE, 50Hz) · Wii / JP Wii U VC',
    mechanicsNote:
      'Life spell bug FIXED — offensive Life kills undead only (including Flamerus Rex & [[SPOILER:the Earth Trial Counterpart|Skullrus Rex]]!); Cure overflow still active; JP lowers enemy EXP slightly and caps names at 6 chars (FR/DE PAL also 6 chars).',
    raAndRomNote:
      'Not supported by RA #909 (Rev 1 US only); JP removes “chosen one” prophecy framing in script.',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Crystal Atlas Hub', shortLabel: 'Hub', description: '100% progress, Focus Tower schematic & permanent missable guards' },
  { id: 'walkthrough', label: '4-Region Walkthrough', shortLabel: 'Walkthrough', description: '16 chronological stops, puzzles, missable warnings & inline boss tactics' },
  { id: 'battlefields', label: '20 Battlefields', shortLabel: 'Battlefields', description: 'All 20 10-wave Battlefields, 5 unique rewards & ROM-verified EXP/GP' },
  { id: 'armory-spells', label: 'Armory & 12 Spells', shortLabel: 'Gear & Spells', description: '12 Weapons, 12 Defensive Gear pieces & 12 White/Black/Wizard Spells' },
  { id: 'companions', label: 'Companions & Keys', shortLabel: 'Companions', description: '4 Companions across 8 stints, 4 Coins, 3 Warp Crests & 9 Story Keys' },
  { id: 'codex', label: '17 Bosses & Overflow', shortLabel: 'Bosses', description: 'All 17 Boss stats/weaknesses, 16-bit Cure Overflow math & Version table' },
  { id: 'achievements', label: 'RA Set #909 (51)', shortLabel: 'RA #909', description: 'SNES RetroAchievements #909 (324 pts), 10 Missables & save-branch plan' },
  { id: 'notes', label: 'Hero’s Journal', shortLabel: 'Journal', description: 'Personal run telemetry, synced notes, JSON backup & Cloud Sync' },
];

export const CRYSTAL_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-steel-shield', label: 'Steel Shield Secured (Pre-Jumbo Bomb!)', requiredIds: ['arm-steel-shield'] },
  { id: 'gate-earth', label: 'Earth Crystal & Sand Coin Restored', requiredIds: ['wt-03-bone-dungeon'] },
  { id: 'gate-heal', label: 'Heal Spell Secured (Falls Basin Cutoff!)', requiredIds: ['sp-heal'] },
  { id: 'gate-water', label: 'Water Crystal & River Coin Restored', requiredIds: ['wt-07-ice-pyramid'] },
  { id: 'gate-fire', label: 'Fire Crystal, Gemini Crest & Mega Grenade', requiredIds: ['bf-13', 'wt-10-lava-dome'] },
  { id: 'gate-wind', label: 'Wind Crystal, Excalibur & Flare Secured', requiredIds: ['wt-13-pazuzu-tower'] },
];
