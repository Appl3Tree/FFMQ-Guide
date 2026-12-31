import type { RaChallengeEntry } from '../types/guide';

export interface RaSetSummary {
  gameId: number;
  url: string;
  platform: string;
  totalAchievements: number;
  totalPoints: number;
  missableCount: number;
  subsetCount: number;
  supportedRomName: string;
  supportedRomMd5: string;
  authors: string;
  saveBranchRoadmap: string;
}

export const RA_SET_SUMMARY: RaSetSummary = {
  gameId: 909,
  url: 'https://retroachievements.org/game/909',
  platform: 'SNES / Super Famicom',
  totalAchievements: 51,
  totalPoints: 324,
  missableCount: 10,
  subsetCount: 0,
  supportedRomName: 'Final Fantasy - Mystic Quest (USA) (Rev 1).sfc',
  supportedRomMd5: 'f7faeae5a847c098d677070920769ca2',
  authors: 'UNHchabo & suspect15',
  saveBranchRoadmap:
    'Save Branch Plan: (1) Branch Slot 2 BEFORE opening Foresta’s Cure chest if doing the zero-spell "Illiterate" run; (2) Keep Slot 1 below Lv. 5 through Bone Dungeon for "No Grinding Allowed!" while grabbing Steel Shield + all Bone Dungeon chests; (3) Grab Falls Basin Heal spell before Snow Crab; (4) Keep a clean safety save outside Ice Pyramid, Lava Dome, Pazuzu’s Tower, and [[SPOILER:Upper Focus Tower|Doom Castle]] for each single-visit challenge.',
};

export const RA_MISSABLE_CHALLENGES: RaChallengeEntry[] = [
  {
    id: 'ra-01',
    raId: '8133',
    name: 'No Grinding Allowed!',
    points: 10,
    missable: true,
    requirement: 'Defeat Flamerus Rex in Bone Dungeon before Benjamin reaches Level 5.',
    strategyAndSaveBranch:
      'Skip Battlefields #1 and #2 before Bone Dungeon and dodge optional encounters in Level Forest and Bone Dungeon. Buy 50 Bombs from Tristam (15 GP after declining once) — fixed 63-power Bombs plus Cure and Tristam’s Ninja Stars defeat Flamerus Rex reliably at Lv. 3–4.',
  },
  {
    id: 'ra-02',
    raId: '449394',
    name: 'Bone Collector',
    points: 10,
    missable: true,
    requirement: 'Open all optional treasure chests in the Bone Dungeon.',
    strategyAndSaveBranch:
      'Open every brown box and red chest across 1F, B1F, and B2F — including the missable Steel Shield behind the B1F bone barrier — BEFORE leaving Bone Dungeon (and strictly BEFORE acquiring Jumbo Bombs in Falls Basin).',
  },
  {
    id: 'ra-03',
    raId: '449391',
    name: 'Never Saw It Coming',
    points: 10,
    missable: true,
    requirement: 'Defeat Ice Golem in Ice Pyramid without having obtained the Magic Mirror.',
    strategyAndSaveBranch:
      'Walk right past the 1F east Magic Mirror red chest on your first climb; enemies remain invisible but still hold fixed hallway positions. Melt invisible Ice Golem with Fire spells and Jumbo Bombs, then walk back down to 1F afterward to collect Magic Mirror safely!',
  },
  {
    id: 'ra-04',
    raId: '449392',
    name: 'Speak No Evil',
    points: 10,
    missable: true,
    requirement:
      'Traverse the Lava Dome and defeat Dualhead Hydra without using any magic besides Reuben’s Life spell (no loading a save file during the attempt).',
    strategyAndSaveBranch:
      'Save outside Lava Dome, stock 99 Mega Grenades, Cure Potions, and Heal Potions, and rely strictly on Mega Grenades, Battle Axe, Morning Star, Potions, and Reuben’s 23 Life charges. Never reload mid-dungeon; if a spell is misclicked, exit and restart from the outside save.',
  },
  {
    id: 'ra-05',
    raId: '449393',
    name: 'Death Unbecomes Us',
    points: 10,
    missable: true,
    requirement: 'Traverse Pazuzu’s Tower and defeat Pazuzu without losing a battle.',
    strategyAndSaveBranch:
      'Keep a clean outside save before stepping onto Rainbow Road. Equip Apollo Helm + Cupid Locket + Venus Shield, top off HP between fights, and stop casting magic whenever Pazuzu activates PsychShield.',
  },
  {
    id: 'ra-06',
    raId: '449373',
    name: 'Duck and Cover',
    points: 5,
    missable: true,
    requirement: 'Obtain all three Shields (Steel Shield, Venus Shield, and Aegis Shield).',
    strategyAndSaveBranch:
      'Steel Shield (Bone Dungeon B1F) becomes permanently unobtainable once Phoebe gives Benjamin Jumbo Bombs in Falls Basin due to the bone-barrier bug. Always backtrack immediately after buying Bombs from Tristam!',
  },
  {
    id: 'ra-07',
    raId: '449365',
    name: 'The Bright Side',
    points: 10,
    missable: true,
    requirement: 'Obtain all four White Magic spellbooks (Exit, Cure, Heal, and Life).',
    strategyAndSaveBranch:
      'Heal (Falls Basin red chest right beside Snow Crab) is permanently lost once Falls Basin closes after restoring the Water Crystal. Loot Heal before leaving Falls Basin, then clear Battlefield #10 (Exit) and Lava Dome east cave (Life).',
  },
  {
    id: 'ra-08',
    raId: '449400',
    name: 'Illiterate',
    points: 25,
    missable: true,
    requirement: 'Defeat [[SPOILER:the Final Boss|Dark King]] without Benjamin having learned any spells.',
    strategyAndSaveBranch:
      'Mutually exclusive with spell-collection achievements on one save — keep a dedicated Slot 2 branch saved BEFORE opening Foresta’s Cure chest! Skip all 10 spell chests and Battlefields #10 (Exit) and #16 (Thunder); rely on Excalibur, Mega Grenades, Potions, and companion magic (Phoebe’s White/Life still counts as legal!).',
  },
  {
    id: 'ra-09',
    raId: '449399',
    name: 'Paper Tiger',
    points: 2,
    missable: true,
    requirement:
      'Exploit [[SPOILER:the Final Boss|Dark King]]’s 16-bit Cure Overflow weakness by casting Cure offensively with Benjamin.',
    strategyAndSaveBranch:
      'On your main 100% save (not the Illiterate branch), cast Cure on [[SPOILER:the Final Boss|Dark King]] with BENJAMIN while HP is near 40,000 to trigger massive mod 65,536 white damage before finishing the battle.',
  },
  {
    id: 'ra-10',
    raId: '449398',
    name: 'The Black Hand',
    points: 10,
    missable: true,
    requirement:
      'Open all treasure chests in [[SPOILER:Upper Focus Tower|Doom Castle]] in a single continuous visit without leaving.',
    strategyAndSaveBranch:
      'Ensure you already looted the isolated B2F Aero spell chest earlier via the Focus Tower Purple Door, save at Windia before sailing Mac’s Ship, and sweep every chest across all four trial floors + summit refill vaults without exiting (leaving resets brown-box tracking).',
  },
];
