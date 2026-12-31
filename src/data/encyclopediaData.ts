import type { BossBestiaryEntry, VersionDiffEntry } from '../types/guide';

export const BESTIARY_ENTRIES: BossBestiaryEntry[] = [
  {
    id: 'boss-01',
    name: 'Behemoth',
    category: 'Sub-Boss',
    location: 'Hill of Destiny (Prologue)',
    hp: '80 HP',
    expAndGp: '84 EXP · 3 GP',
    weakness: 'None',
    immunities: 'None',
    statusThreats: 'None (physical Horn can critically strike a Lv. 1 Benjamin)',
    tactics:
      'Mandatory tutorial duel fought solo. Swing Steel Sword each turn and drink a Cure Potion immediately if a critical Horn drops HP into danger range.',
  },
  {
    id: 'boss-02',
    name: 'Minotaur',
    category: 'Sub-Boss',
    location: 'Level Forest (Northern blighted tree)',
    hp: '240 HP',
    expAndGp: '102 EXP · 30 GP',
    weakness: 'None',
    immunities: 'None',
    statusThreats: 'Scream (lowers Defense); poisons Kaeli in post-battle scene',
    tactics:
      'Partnered with Kaeli (Lv. 3). Let Kaeli’s Axe deal the heavy hits while Benjamin attacks or heals with Cure. In US v1.0/v1.1 only, Kaeli’s buggy Life spell can instant-kill Minotaur offensively.',
  },
  {
    id: 'boss-03',
    name: 'Flamerus Rex',
    category: 'Vile Four',
    location: 'Bone Dungeon B2F (Earth Crystal)',
    hp: '2,200 HP',
    expAndGp: '120 EXP · 0 GP',
    weakness: 'Zombie (Undead — Cure; Life in JP/PAL)',
    immunities: 'Poison, Paralysis, Petrify, Doom',
    statusThreats: 'Sleep Powder (Sleep), Poison Flour (Poison)',
    tactics:
      'Partnered with Tristam (Lv. 7). Cast Cure offensively for undead damage and throw fixed-power Bombs (63 power) alongside Tristam’s Ninja Stars. US Life fails due to inverted flag; JP/PAL Life one-shots him.',
  },
  {
    id: 'boss-04',
    name: 'Squidite',
    category: 'Sub-Boss',
    location: 'Wintry Cave 3F (+ 2× Sparna)',
    hp: '2,500 HP',
    expAndGp: '219 EXP · 6 GP',
    weakness: 'None',
    immunities: 'Earth, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Blackness (Blind), Electrapulse (lowers Magic)',
    tactics:
      'Partnered with Phoebe (Lv. 15). Clear both Sparnas quickly with Phoebe’s Thunder or Bow of Grace, avoid Quake (Earth immunity), and focus Fire, Bombs, and arrows on Squidite.',
  },
  {
    id: 'boss-05',
    name: 'Snow Crab',
    category: 'Sub-Boss',
    location: 'Falls Basin (+ 2× Desert Hag)',
    hp: '3,000 HP',
    expAndGp: '234 EXP · 6 GP',
    weakness: 'Axe',
    immunities: 'Poison, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Stare (Confusion)',
    tactics:
      'Open the Heal spell red chest beside Snow Crab BEFORE leaving! Let Phoebe clear the Desert Hags with Fire/Thunder while Benjamin chops Snow Crab with the Axe for weakness damage; cure Stare Confusion promptly.',
  },
  {
    id: 'boss-06',
    name: 'Ice Golem',
    category: 'Vile Four',
    location: 'Ice Pyramid 6F (Water Crystal)',
    hp: '6,500 HP',
    expAndGp: '246 EXP · 0 GP',
    weakness: 'Fire (Fire / Flare)',
    immunities: 'Water, Earth, Poison, Confusion, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Hypno-sleep (Sleep); remains invisible if Magic Mirror skipped',
    tactics:
      'Partnered with Phoebe (Lv. 15). Melt Ice Golem with repeated Fire casts from both characters, followed by Jumbo Bombs and Knight Sword strikes. Visually shrinks as HP drops.',
  },
  {
    id: 'boss-07',
    name: 'Jinn',
    category: 'Sub-Boss',
    location: 'Mine (+ 2× Red Bone)',
    hp: '6,000 HP',
    expAndGp: '504 EXP · 15 GP',
    weakness: 'None',
    immunities: 'Fire, Silence, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Hypno-sleep (Sleep); counters physical strikes with Blind',
    tactics:
      'Partnered with Reuben (Lv. 23). Wipe the Red Bones with Mega Grenades, Thunder, or Blizzard while skipping Fire. Lean on Battle Axe and Morning Star, clearing Blind/Sleep with Heal or Refreshers.',
  },
  {
    id: 'boss-08',
    name: 'Medusa',
    category: 'Sub-Boss',
    location: 'Volcano Summit (+ Werewolves)',
    hp: '6,500 HP',
    expAndGp: '510 EXP · 15 GP',
    weakness: 'None',
    immunities: 'Air, Water, Silence, Poison, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Screech Voice (Confusion), Para-Snake (Paralysis), Stone Gaze (Petrify), Poison Snake',
    tactics:
      'Partnered with Reuben (Lv. 23). Avoid Blizzard and Thunder (resists Air and Water) — blast the Werewolves with White or Mega Grenades. Keep Venus Shield equipped for Paralyze immunity and use Reuben’s Life spell for emergency full-HP/status resets.',
  },
  {
    id: 'boss-09',
    name: 'Dualhead Hydra',
    category: 'Vile Four',
    location: 'Lava Dome (Fire Crystal)',
    hp: '14,000 HP',
    expAndGp: '429 EXP · 0 GP',
    weakness: 'None',
    immunities: 'Fire, Silence, Poison, Confusion, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Stone Gas (Petrify), Para-Breath (Paralysis), Poisonbreath (Poison)',
    tactics:
      'Partnered with Reuben (Lv. 23). Skip Fire and burn through its 14,000 HP with White, Thunder, Blizzard, Mega Grenades, Battle Axe, and Morning Star. For RA "Speak No Evil", rely strictly on Mega Grenades, physical hits, Potions, and Reuben’s Life.',
  },
  {
    id: 'boss-10',
    name: 'Gidrah',
    category: 'Sub-Boss',
    location: 'Giant Tree 5F',
    hp: '13,000 HP',
    expAndGp: '729 EXP · 18 GP',
    weakness: 'Air (Aero / Thunder)',
    immunities: 'Fire, Blind, Poison, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Stone Gas (Petrify), Para Gas (Paralysis); counterattacks with status',
    tactics:
      'Partnered with Kaeli (Lv. 31). Spam Aero from both Benjamin and Kaeli (plus Thunder) to exploit Air weakness, backed by Giant’s Axe once Black charges run low.',
  },
  {
    id: 'boss-11',
    name: 'Dullahan',
    category: 'Sub-Boss',
    location: 'Mount Gale Summit',
    hp: '14,000 HP',
    expAndGp: '750 EXP · 21 GP',
    weakness: 'None',
    immunities: 'Fire, Petrify, Doom',
    statusThreats: 'Doom Dance (instant Fatal), Hypno-sleep (Sleep); counters with Blind',
    tactics:
      'Partnered with Kaeli (Lv. 31). Equip Cupid Locket to shrug off Blind counters, skip Fire, and hit hard with Aero, Meteor, White, and dual Giant’s Axes. Keep both Life pools ready for Doom Dance.',
  },
  {
    id: 'boss-12',
    name: 'Pazuzu',
    category: 'Vile Four',
    location: 'Pazuzu’s Tower (Wind Crystal — trap via 2F/4F/6F switches)',
    hp: '25,000 HP',
    expAndGp: '618 EXP · 0 GP',
    weakness: 'Projectile (Arrows/Shuriken), Air (Aero / Thunder)',
    immunities: 'Earth, Blind, Poison, Confusion, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Stone Beak (Petrify), PsychShield (reflects Black & Wizard magic)',
    tactics:
      'Partnered with Kaeli (Lv. 31). Open with Aero and Thunder while PsychShield is down; immediately pivot to Excalibur and Giant’s Axe the moment PsychShield goes up! Cure Stone Beak promptly with Heal or Life.',
  },
  {
    id: 'boss-13',
    name: 'Skullrus Rex',
    spoilerAlias: 'Earth Trial Counterpart (B2F)',
    category: 'Doom Castle Counterpart',
    location: '[[SPOILER:Upper Focus Tower|Doom Castle]] B2F (Earth Floor · + 2× Shadow)',
    hp: '10,000 HP',
    expAndGp: '759 EXP · 0 GP',
    weakness: 'Zombie (Undead — Cure; Life in JP/PAL)',
    immunities: 'None in ROM bitfield (vulnerable to Dragon Claw status/instant-kill!)',
    statusThreats: 'Stone Gas (Petrify), Sleep Powder, Poison Flour; accompanying Shadows use Doom Dance',
    tactics:
      'Partnered with Phoebe (Lv. 34). Equip Aegis Shield (found earlier on B2F) to block Stone Gas, clear both Shadows quickly with Flare/White, then destroy [[SPOILER:the Earth Trial Counterpart|Skullrus Rex]] with Cure, Flare, or Dragon Claw. In JP/PAL, Life instant-kills it.',
  },
  {
    id: 'boss-14',
    name: 'Stone Golem',
    spoilerAlias: 'Ice Trial Counterpart (4F)',
    category: 'Doom Castle Counterpart',
    location: '[[SPOILER:Upper Focus Tower|Doom Castle]] 4F (Ice Floor · + 2× Cerberus)',
    hp: '10,000 HP',
    expAndGp: '762 EXP · 0 GP',
    weakness: 'None',
    immunities: 'Fire, Earth, Poison, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Corrode Gas (Doom/Fatal), Stare (Confusion), Hypno-sleep; Cerberuses counter physical attacks with Doom!',
    tactics:
      'Partnered with Phoebe (Lv. 34). NEVER melee the two Cerberuses first — sweep them with Blizzard, White, or Aero to avoid Doom counters. Then focus White, Aero, Excalibur, and Bow of Grace on [[SPOILER:the Ice Trial Counterpart|Stone Golem]] (avoid Fire/Meteor).',
  },
  {
    id: 'boss-15',
    name: 'Twinhead Wyvern',
    spoilerAlias: 'Fire Trial Counterpart (5F)',
    category: 'Doom Castle Counterpart',
    location: '[[SPOILER:Upper Focus Tower|Doom Castle]] 5F (Fire Floor · + 1× Iflyte, 1× Stheno)',
    hp: '15,000 HP',
    expAndGp: '600 EXP · 0 GP',
    weakness: 'Air, Water (Aero, Blizzard, Thunder)',
    immunities: 'Fire, Poison, Confusion, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Stone Gas (Petrify), Para-Breath (Paralysis), Poisonbreath (Poison)',
    tactics:
      'Partnered with Phoebe (Lv. 34). Dual-elemental Thunder (Air+Water), Aero, and Blizzard shred [[SPOILER:the Fire Trial Counterpart|Twinhead Wyvern]] and its escorts rapidly while Aegis Shield + Gaia’s Armor neutralize Stone Gas, Para-Breath, and Poisonbreath.',
  },
  {
    id: 'boss-16',
    name: 'Zuh',
    spoilerAlias: 'Wind Trial Counterpart (6F)',
    category: 'Doom Castle Counterpart',
    location: '[[SPOILER:Upper Focus Tower|Doom Castle]] 6F (Wind Floor · + 1× Chimera, 1× Thanatos)',
    hp: '20,000 HP',
    expAndGp: '750 EXP · 0 GP',
    weakness: 'Projectile (Arrows/Shuriken), Air (Aero / Thunder)',
    immunities: 'Earth, Blind, Poison, Confusion, Sleep, Paralysis, Petrify, Doom',
    statusThreats: 'Doom Dance (instant Fatal), PsychShield (reflects Black & Wizard magic)',
    tactics:
      'Partnered with Phoebe (Lv. 34). Blast Chimera, Thanatos, and [[SPOILER:the Wind Trial Counterpart|Zuh]] with Aero/Thunder early, then stop casting offensive spells during PsychShield — Phoebe’s Bow of Grace exploits Projectile weakness straight through PsychShield while Benjamin swings Excalibur!',
  },
  {
    id: 'boss-17',
    name: 'Dark King',
    spoilerAlias: 'Final Boss (4 Forms)',
    category: 'Final Boss',
    location: '[[SPOILER:Upper Focus Tower|Doom Castle]] 7F (Summit)',
    hp: '40,000 HP (single shared pool across 4 visual forms)',
    expAndGp: '0 EXP · 0 GP',
    weakness: 'None (non-undead; 16-bit Cure Overflow glitch only)',
    immunities: 'Air, Water, Earth, Silence, Blind, Poison, Confusion, Sleep, Paralysis, Petrify, Doom',
    statusThreats:
      'Form 1: Dark Cane (100% crit), Para-Stare (Paralysis). Form 2: Cure Arrow (+1,000 HP), elemental swords. Forms 3–4: Golden Web (Petrify), Silver Web (Confusion+Poison), Lazer, Mega Flare, Mega White.',
    tactics:
      'All 4 forms share ONE 40,000 HP pool (Lv. 40, DEF 120, MDEF 160, MAG 75, SPD 86). Gaia’s Armor + Apollo Helm + Aegis Shield + Cupid Locket make Benjamin immune to every status web. Legit kill: spam Flare, White, Excalibur, and Bow of Grace (never Aero/Blizzard/Meteor). Exploit kill: have Benjamin cast Cure at high HP for 16-bit mod 65,536 overflow damage (never use Phoebe’s Cure at full HP, and stop once HP drops low!).',
  },
];

export const DARK_KING_OVERFLOW_GUIDE: {
  formula: string;
  steps: string[];
  phoebeNote: string;
  lifeSpellCorrection: string;
} = {
  formula:
    'Heal = (50 + 1.5 × Magic)% × 40,000 ÷ Targets   |   NewHP = (CurrentHP + Heal) mod 65,536',
  steps: [
    '16-Bit Unsigned Storage: Enemy current HP is stored as a 16-bit unsigned integer (0–65,535, wrapping modulo 65,536). Because [[SPOILER:the Final Boss|Dark King]] has a single 40,000 HP pool, a large enough Cure heal pushes CurrentHP + Heal past 65,535.',
    'Verified Benjamin Example (32 Magic): Cure heals (50 + 1.5 × 32)% = 98% of 40,000 = 39,200 HP. At full HP: 40,000 + 39,200 = 79,200 ≡ 13,664 (mod 65,536). Since 13,664 < 40,000, the game accepts it and deals 26,336 white damage in a single cast!',
    'Minimum Threshold at Full HP: Any Benjamin with >= 10 Magic heals at least 26,000 HP (40,000 + 26,000 = 66,000 ≡ 464 HP — nearly a one-shot!).',
    'Low-HP Full-Heal Trap: Once remaining HP falls below (65,536 − Heal), CurrentHP + Heal stays under 65,536 and does NOT wrap — the game clamps the total to 40,000 and heals [[SPOILER:the Final Boss|Dark King]] straight back to full! Stop casting Cure once HP is low and finish with Excalibur, Flare, and White.',
  ],
  phoebeNote:
    'Phoebe joins at Lv. 34 with 99 Magic, so her Cure heals 198.5% × 40,000 = 79,400 HP. At full HP: 40,000 + 79,400 = 119,400 ≡ 53,864 (mod 65,536) — because 53,864 > 40,000, it clamps to 40,000 (full heal, 0 damage)! Speedrunners exploit Phoebe’s +13,864 net wrap (79,400 mod 65,536) at low HP to bump [[SPOILER:the Final Boss|Dark King]] back up into Benjamin’s lethal overflow range.',
  lifeSpellCorrection:
    'Common Myth Debunked: [[SPOILER:the Final Boss|Dark King]] is NOT undead (no Zombie bit) and is immune to Doom/Fatal — casting Life does absolutely nothing in US, JP, or PAL editions and never triggers the Cure overflow.',
};

export const VERSION_DIFFS: VersionDiffEntry[] = [
  {
    id: 'ver-us-v10',
    edition: 'US SNES v1.0 (Initial 1992 Print)',
    releaseAndRom: 'Oct 5, 1992 · SNS-MQ-USA ($FFDB=$00) · CRC32 6b19a2c6 · MD5 da08f0559fade06f37d5fdf1b6a6d92e',
    keyDifferences:
      'Contains the Falls Basin / Mine / Spencer’s Place Song $0A music-loop hardware freeze bug and hidden Pause + Start + Select CPU/PPU diagnostic screen. Retains the US inverted Life spell bug (instant-kills non-undead) and [[SPOILER:Final Boss|Dark King]] Cure overflow. NOT supported by RetroAchievements #909.',
  },
  {
    id: 'ver-us-v11',
    edition: 'US SNES v1.1 / Rev 1 (Recommended & RA #909 Required)',
    releaseAndRom: '1992 · SNS-MQ-USA Rev 1 ($FFDB=$01) · CRC32 2c52c792 · MD5 f7faeae5a847c098d677070920769ca2',
    keyDifferences:
      'Fixes the Song $0A and Battle 1 audio-loop lockups, removes the hidden CPU/PPU diagnostic screen, and patches minor WRAM writes (`STA $7F9400`). Save files are 100% compatible with v1.0. Retains both the US Life spell bug and [[SPOILER:Final Boss|Dark King]] Cure overflow. Sole ROM hash accepted by RetroAchievements Set #909.',
  },
  {
    id: 'ver-jp-pal',
    edition: 'JP (FF USA: Mystic Quest) & PAL (Mystic Quest Legend)',
    releaseAndRom: 'Sep 10, 1993 (JP · SHVC-MQ) · Oct 1993 (PAL EN/FR/DE · 50 Hz · Nintendo published)',
    keyDifferences:
      'Fixes the Life spell bug so offensive Life kills UNDEAD only — including one-shotting Flamerus Rex and [[SPOILER:the Earth Trial Counterpart|Skullrus Rex]]! Omits "FINAL FANTASY" on the title screen, removes the "chosen one" prophecy framing in JP script, slightly lowers enemy EXP in JP, and caps player names at 6 chars in JP and PAL FR/DE (8 chars in PAL EN). [[SPOILER:Final Boss|Dark King]] Cure overflow remains active.',
  },
  {
    id: 'ver-vc',
    edition: 'Wii (2010) & Wii U (2014 JP-Only) Virtual Console',
    releaseAndRom: 'Wii VC: Sep–Dec 2010 (PAL/US/JP) · Wii U VC: Apr 16, 2014 (Japan ONLY; delisted)',
    keyDifferences:
      'Straight emulated SNES ROM releases matching each region’s cartridge behavior (US uses Rev 1; JP/PAL retain fixed Life). Never released on Wii U VC outside Japan. The 16-bit [[SPOILER:Final Boss|Dark King]] Cure overflow glitch was left unpatched on Virtual Console.',
  },
];
