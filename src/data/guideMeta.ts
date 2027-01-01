import type { EditionMode, NavTabId, RegionId } from '../types/guide';

export const GUIDE_SLUG = 'ffmq';
export const GUIDE_TITLE = 'Final Fantasy Mystic Quest';
export const GUIDE_SUBTITLE = 'SNES 100% Crystal Atlas — 4 Regions, 20 Battlefields, 12 Spells & RetroAchievements';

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
    highlight: 'GAIA’S ARMOR · AEGIS SHIELD',
  },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    mechanicsNote: string;
    achievementsNote: string;
  }
> = {
  'snes-us': {
    label: 'US SNES (v1.0 & v1.1 Rev 1 · 1992)',
    shortLabel: 'US SNES',
    platforms: 'SNES (US) · Wii Virtual Console (2010)',
    mechanicsNote:
      'US v1.0 can freeze when the music loops in Falls Basin, the Mine, and Spencer’s Place. US v1.1 (Rev 1) fixes this. In both versions, Life can defeat some living enemies but fails on undead enemies.',
    achievementsNote:
      'All 51 RetroAchievements (324 points) require US SNES v1.1 (Rev 1).',
  },
  'jp-pal': {
    label: 'JP (FF USA) & PAL (Mystic Quest Legend · 1993)',
    shortLabel: 'JP / PAL',
    platforms: 'Super Famicom (JP) · SNES PAL (EN/FR/DE, 50Hz) · Wii / JP Wii U Virtual Console',
    mechanicsNote:
      'Life only defeats undead enemies. The Japanese version lowers the EXP from some enemies and leaves out the “chosen one” part of the story. Character names are limited to 6 letters in the Japanese, French, and German versions.',
    achievementsNote:
      'The Japanese and PAL versions do not support RetroAchievements. Use US SNES v1.1 (Rev 1).',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Crystal Atlas Hub', shortLabel: 'Hub', description: '100% progress, Focus Tower map & permanent missable guards' },
  { id: 'walkthrough', label: '4-Region Walkthrough', shortLabel: 'Walkthrough', description: '16 chronological stops, puzzles, missable warnings & inline enemy tactics' },
  { id: 'battlefields', label: '20 Battlefields', shortLabel: 'Battlefields', description: 'All 20 10-wave Battlefields, 5 unique rewards & exact EXP/GP' },
  { id: 'armory-spells', label: 'Armory & 12 Spells', shortLabel: 'Gear & Spells', description: '12 Weapons, 12 Defensive Gear pieces & 12 White/Black/Wizard Spells' },
  { id: 'companions', label: 'Companions & Keys', shortLabel: 'Companions', description: '4 Companions across 8 stints, 4 Coins, 3 Warp Crests & 9 Story Keys' },
  { id: 'codex', label: 'Bestiary (81)', shortLabel: 'Bestiary', description: 'All 81 enemies (17 bosses & 64 monsters), game quirks, and version differences' },
  { id: 'achievements', label: 'Achievements (51)', shortLabel: 'Achievements', description: 'RetroAchievements (51 achievements / 324 points), 10 Missables & save-branch plan' },
  { id: 'notes', label: 'Hero’s Journal', shortLabel: 'Journal', description: 'Personal run progress, synced notes, backup file & Cloud Sync' },
];

export const CRYSTAL_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-steel-shield', label: 'Steel Shield before Falls Basin', requiredIds: ['arm-steel-shield'] },
  { id: 'gate-earth', label: 'Earth Crystal & Sand Coin Restored', requiredIds: ['wt-03-bone-dungeon'] },
  { id: 'gate-heal', label: 'Heal Spell Secured (Falls Basin Cutoff!)', requiredIds: ['sp-heal'] },
  { id: 'gate-water', label: 'Water Crystal & River Coin Restored', requiredIds: ['wt-07-ice-pyramid'] },
  { id: 'gate-fire', label: 'Fire Crystal, Gemini Crest & Mega Grenade', requiredIds: ['bf-13', 'wt-10-lava-dome'] },
  { id: 'gate-wind', label: 'Wind Crystal, Excalibur & Flare Secured', requiredIds: ['wt-13-pazuzu-tower'] },
];
