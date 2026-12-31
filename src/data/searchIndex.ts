import { resolveSpoilerString } from '../lib/spoilerText';
import { COMPANION_STINTS, KEY_ITEMS } from './companionsData';
import { EDITION_META, GUIDE_SUBTITLE, GUIDE_TITLE, REGION_META } from './guideMeta';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import type { EditionMode, NavTabId, RegionId } from '../types/guide';

export interface SearchDoc {
  id: string;
  tab: NavTabId;
  stopId: string;
  regionId?: RegionId;
  category: string;
  fullTitle: string;
  safeTitle: string;
  fullSubtitle: string;
  safeSubtitle: string;
  fullSearchText: string;
  safeSearchText: string;
  editionHint?: EditionMode;
}

export interface SearchOptions {
  editionMode?: EditionMode;
  spoilerSafe?: boolean;
  limit?: number;
}

interface MakeDocInput {
  id: string;
  tab: NavTabId;
  stopId: string;
  regionId?: RegionId;
  category: string;
  title: string;
  safeTitleOverride?: string;
  subtitle: string;
  safeSubtitleOverride?: string;
  body?: string[];
  safeBody?: string[];
  editionHint?: EditionMode;
}

const INLINE_ENEMY_SAFE_ALIAS: Record<string, string> = {
  'Skullrus Rex': 'Earth Trial Counterpart',
  'Stone Golem': 'Ice Trial Counterpart',
  'Twinhead Wyvern': 'Fire Trial Counterpart',
  Zuh: 'Wind Trial Counterpart',
  'Dark King': 'Final Boss',
};

function normalizeSearchText(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function makeDoc(input: MakeDocInput): SearchDoc {
  const fullTitle = resolveSpoilerString(input.title, false);
  const safeTitle = resolveSpoilerString(input.safeTitleOverride ?? input.title, true);
  const fullSubtitle = resolveSpoilerString(input.subtitle, false);
  const safeSubtitle = resolveSpoilerString(input.safeSubtitleOverride ?? input.subtitle, true);

  const rawBody = input.body ?? [];
  const rawSafeBody = input.safeBody ?? rawBody;

  const fullSearchText = normalizeSearchText(
    [fullTitle, fullSubtitle, input.category, ...rawBody.map((s) => resolveSpoilerString(s, false))].join(' '),
  );
  const safeSearchText = normalizeSearchText(
    [safeTitle, safeSubtitle, input.category, ...rawSafeBody.map((s) => resolveSpoilerString(s, true))].join(' '),
  );

  return {
    id: input.id,
    tab: input.tab,
    stopId: input.stopId,
    regionId: input.regionId,
    category: input.category,
    fullTitle,
    safeTitle,
    fullSubtitle,
    safeSubtitle,
    fullSearchText,
    safeSearchText,
    editionHint: input.editionHint,
  };
}

const HUB_DOCS: SearchDoc[] = [
  makeDoc({
    id: 'hub-overview',
    tab: 'hub',
    stopId: '',
    category: 'Hub',
    title: `${GUIDE_TITLE} — Crystal Atlas Hub`,
    subtitle: GUIDE_SUBTITLE,
    body: [
      '100% progress tracker',
      'Focus Tower schematic',
      'Steel Shield Jumbo Bomb cutoff',
      'Heal spell Falls Basin cutoff',
    ],
  }),
  ...REGION_META.map((region) =>
    makeDoc({
      id: `hub-region-${region.id}`,
      tab: 'hub',
      stopId: '',
      regionId: region.id,
      category: 'Region Overview',
      title: region.label,
      subtitle: `${region.crystal} · ${region.dungeons}`,
      body: [region.shortLabel, region.crystal, region.dungeons, region.highlight ?? ''],
    }),
  ),
  makeDoc({
    id: 'hub-edition-snes-us',
    tab: 'hub',
    stopId: '',
    category: 'Edition Lens',
    title: EDITION_META['snes-us'].label,
    subtitle: EDITION_META['snes-us'].platforms,
    body: [EDITION_META['snes-us'].mechanicsNote, EDITION_META['snes-us'].raAndRomNote],
    editionHint: 'snes-us',
  }),
  makeDoc({
    id: 'hub-edition-jp-pal',
    tab: 'hub',
    stopId: '',
    category: 'Edition Lens',
    title: EDITION_META['jp-pal'].label,
    subtitle: EDITION_META['jp-pal'].platforms,
    body: [
      'JP Final Fantasy USA PAL Mystic Quest Legend Life bug fixed kills undead Flamerus Rex [[SPOILER:Earth Trial Counterpart|Skullrus Rex]]',
      EDITION_META['jp-pal'].raAndRomNote,
    ],
    editionHint: 'jp-pal',
  }),
];

const WALKTHROUGH_DOCS: SearchDoc[] = WALKTHROUGH_STOPS.map((stop) => {
  const fullBody = [
    stop.regionLabel,
    stop.partnerLabel,
    stop.summary,
    stop.cutoffWarning ?? '',
    stop.versionDelta?.snesUs ?? '',
    stop.versionDelta?.jpPal ?? '',
    ...stop.steps,
    ...stop.pickups.flatMap((p) => [p.name, p.location]),
    ...(stop.boss ? [stop.boss.name, stop.boss.weakness, stop.boss.statusThreats, ...stop.boss.strategy] : []),
    ...stop.inlineEnemies,
  ];
  const safeBody = [
    stop.regionLabel,
    stop.partnerLabel,
    stop.summary,
    stop.cutoffWarning ?? '',
    stop.versionDelta?.snesUs ?? '',
    stop.versionDelta?.jpPal ?? '',
    ...stop.steps,
    ...stop.pickups.flatMap((p) => [p.name, p.location]),
    ...(stop.boss
      ? [stop.boss.spoilerAlias ?? stop.boss.name, stop.boss.weakness, stop.boss.statusThreats, ...stop.boss.strategy]
      : []),
    ...stop.inlineEnemies.map((enemy) => INLINE_ENEMY_SAFE_ALIAS[enemy] ?? enemy),
  ];

  return makeDoc({
    id: `doc-${stop.id}`,
    tab: 'walkthrough',
    stopId: stop.id,
    regionId: stop.regionId,
    category: 'Walkthrough',
    title: `Stop ${stop.order}: ${stop.title}`,
    safeTitleOverride: stop.spoilerTitle ? `Stop ${stop.order}: ${stop.spoilerTitle}` : undefined,
    subtitle: `${stop.regionLabel} · ${stop.partnerLabel}`,
    body: fullBody,
    safeBody,
  });
});

const COMPANION_DOCS: SearchDoc[] = COMPANION_STINTS.map((comp) =>
  makeDoc({
    id: `doc-${comp.id}`,
    tab: 'companions',
    stopId: comp.id,
    category: 'Companion',
    title: `${comp.name} — ${comp.stintLabel}`,
    subtitle: `${comp.levelAndHp} · ${comp.equipment}`,
    body: [
      comp.jpName,
      comp.joinTrigger,
      comp.leaveTrigger,
      comp.equipment,
      comp.spellsAndCharges,
      comp.tacticalNote,
    ],
  }),
);

const KEY_ITEM_DOCS: SearchDoc[] = KEY_ITEMS.map((key) =>
  makeDoc({
    id: `doc-${key.id}`,
    tab: 'companions',
    stopId: key.id,
    category: key.category,
    title: key.name,
    subtitle: `${key.category} · ${key.location}`,
    body: [key.location, key.useAndDestination],
  }),
);

export const CORE_SEARCH_DOCS: SearchDoc[] = [
  ...HUB_DOCS,
  ...WALKTHROUGH_DOCS,
  ...COMPANION_DOCS,
  ...KEY_ITEM_DOCS,
];

let extendedDocsCache: Promise<SearchDoc[]> | null = null;

export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (!extendedDocsCache) {
    extendedDocsCache = Promise.all([
      import('./battlefieldsData'),
      import('./armorySpellsData'),
      import('./encyclopediaData'),
      import('./achievementsData'),
    ]).then(([bfMod, armoryMod, codexMod, raMod]) => {
      const bfDocs: SearchDoc[] = [
        ...bfMod.BATTLEFIELDS.map((bf) =>
          makeDoc({
            id: `doc-${bf.id}`,
            tab: 'battlefields',
            stopId: bf.id,
            regionId: bf.regionId,
            category: 'Battlefield',
            title: `Battlefield #${bf.number} — ${bf.location}`,
            subtitle: `${bf.reward} · ${bf.waves} waves · ${bf.enemies}`,
            body: [bf.regionLabel, bf.location, bf.enemies, bf.reward, bf.tip ?? ''],
          }),
        ),
        makeDoc({
          id: 'doc-bf-glitches',
          tab: 'battlefields',
          stopId: 'bf-glitches',
          category: 'Battlefield Glitches',
          title: 'Battlefield Glitches — Double Level-Up & 255-Wave Underflow',
          subtitle: 'EXP final-wave double level-up & Gather Selfdestruct wave-10 underflow on BF #11',
          body: bfMod.BATTLEFIELD_GLITCH_NOTES.flatMap((n) => [n.title, n.detail]),
        }),
      ];

      const armoryDocs: SearchDoc[] = [
        ...armoryMod.WEAPONS.map((wpn) =>
          makeDoc({
            id: `doc-${wpn.id}`,
            tab: 'armory-spells',
            stopId: wpn.id,
            category: `Weapon (${wpn.family})`,
            title: wpn.name,
            subtitle: `Base ${wpn.basePower} · ${wpn.location}`,
            body: [wpn.family, wpn.basePower, wpn.effects, wpn.fieldAction, wpn.location, wpn.missableNote ?? ''],
          }),
        ),
        ...armoryMod.ARMORS.map((arm) =>
          makeDoc({
            id: `doc-${arm.id}`,
            tab: 'armory-spells',
            stopId: arm.id,
            category: `Armor (${arm.slot})`,
            title: arm.name,
            subtitle: `DEF ${arm.def} · ${arm.protections} · ${arm.location}`,
            body: [arm.slot, `DEF ${arm.def}`, arm.statBonuses, arm.protections, arm.location, arm.missableNote ?? ''],
          }),
        ),
        ...armoryMod.SPELLS.map((sp) =>
          makeDoc({
            id: `doc-${sp.id}`,
            tab: 'armory-spells',
            stopId: sp.id,
            category: `${sp.school} Magic`,
            title: `${sp.name} (${sp.school} Spell)`,
            subtitle: `Power ${sp.power} · ${sp.location}`,
            body: [sp.school, sp.power, sp.effect, sp.location, sp.versionNote ?? '', sp.missable ? 'missable cutoff' : ''],
          }),
        ),
        makeDoc({
          id: 'doc-gear-mechanics-notes',
          tab: 'armory-spells',
          stopId: 'gear-mechanics-notes',
          category: 'Mechanics',
          title: 'Gear, Spell & Chest Mechanics Notes',
          subtitle: 'Attack scaling, Auto-Equip overwrite bug, Gaia’s Wind/Thunder bitmask, Silence bug & 201 brown boxes',
          body: armoryMod.GEAR_MECHANICS_NOTES,
        }),
      ];

      const codexDocs: SearchDoc[] = [
        ...codexMod.BESTIARY_ENTRIES.map((boss) => {
          const isCounterpart = boss.category === 'Doom Castle Counterpart';
          const safeCategory = isCounterpart ? 'Upper Tower Trial Boss' : boss.category;
          return makeDoc({
            id: `doc-${boss.id}`,
            tab: 'codex',
            stopId: boss.id,
            category: safeCategory,
            title: boss.name,
            safeTitleOverride: boss.spoilerAlias,
            subtitle: `${boss.category} · ${boss.hp} · ${boss.location}`,
            safeSubtitleOverride: `${safeCategory} · ${boss.hp} · ${boss.location}`,
            body: [
              boss.name,
              boss.category,
              boss.location,
              boss.hp,
              boss.expAndGp,
              boss.weakness,
              boss.immunities,
              boss.statusThreats,
              boss.tactics,
            ],
            safeBody: [
              boss.spoilerAlias ?? boss.name,
              safeCategory,
              boss.location,
              boss.hp,
              boss.expAndGp,
              boss.weakness,
              boss.immunities,
              boss.statusThreats,
              boss.tactics,
            ],
          });
        }),
        makeDoc({
          id: 'doc-overflow-guide',
          tab: 'codex',
          stopId: 'dark-king-overflow',
          category: 'Mechanics',
          title: '[[SPOILER:Final Boss|Dark King]] 16-Bit Cure Overflow Guide (mod 65,536)',
          subtitle: 'Exact Cure wrap math on 40,000 HP, Benjamin 32 MAG = 26,336 dmg & Phoebe 99 MAG clamp',
          body: [
            codexMod.DARK_KING_OVERFLOW_GUIDE.formula,
            ...codexMod.DARK_KING_OVERFLOW_GUIDE.steps,
            codexMod.DARK_KING_OVERFLOW_GUIDE.phoebeNote,
            codexMod.DARK_KING_OVERFLOW_GUIDE.lifeSpellCorrection,
          ],
        }),
        ...codexMod.VERSION_DIFFS.map((ver) =>
          makeDoc({
            id: `doc-${ver.id}`,
            tab: 'codex',
            stopId: ver.id,
            category: 'Version Differences',
            title: ver.edition,
            subtitle: ver.releaseAndRom,
            body: [ver.edition, ver.releaseAndRom, ver.keyDifferences],
            editionHint: ver.id === 'ver-jp-pal' ? 'jp-pal' : ver.id.startsWith('ver-us') ? 'snes-us' : undefined,
          }),
        ),
      ];

      const raDocs: SearchDoc[] = [
        makeDoc({
          id: 'doc-ra-set-909',
          tab: 'achievements',
          stopId: 'ra-set-909',
          category: 'RetroAchievements',
          title: `RetroAchievements Set #${raMod.RA_SET_SUMMARY.gameId} (${raMod.RA_SET_SUMMARY.totalAchievements} Cheevos · ${raMod.RA_SET_SUMMARY.totalPoints} pts)`,
          subtitle: `US Rev 1 MD5 ${raMod.RA_SET_SUMMARY.supportedRomMd5} · ${raMod.RA_SET_SUMMARY.missableCount} Missables · ${raMod.RA_SET_SUMMARY.authors}`,
          body: [
            raMod.RA_SET_SUMMARY.platform,
            raMod.RA_SET_SUMMARY.supportedRomName,
            raMod.RA_SET_SUMMARY.supportedRomMd5,
            raMod.RA_SET_SUMMARY.authors,
            raMod.RA_SET_SUMMARY.saveBranchRoadmap,
          ],
          editionHint: 'snes-us',
        }),
        ...raMod.RA_MISSABLE_CHALLENGES.map((ra) =>
          makeDoc({
            id: `doc-${ra.id}`,
            tab: 'achievements',
            stopId: ra.id,
            category: 'RA Missable',
            title: `${ra.name} (${ra.points} pts · RA #${ra.raId})`,
            subtitle: ra.requirement,
            body: [ra.raId, ra.requirement, ra.strategyAndSaveBranch, 'missable retroachievements'],
            editionHint: 'snes-us',
          }),
        ),
      ];

      return [...bfDocs, ...armoryDocs, ...codexDocs, ...raDocs];
    }).catch((err: unknown) => {
      extendedDocsCache = null;
      throw err;
    });
  }
  return extendedDocsCache;
}

export function mergeSearchDocs(core: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  if (extended.length === 0) return core;
  const seen = new Set<string>();
  const out: SearchDoc[] = [];
  for (const doc of core) {
    if (!seen.has(doc.id)) {
      seen.add(doc.id);
      out.push(doc);
    }
  }
  for (const doc of extended) {
    if (!seen.has(doc.id)) {
      seen.add(doc.id);
      out.push(doc);
    }
  }
  return out;
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  options: SearchOptions = {},
): SearchDoc[] {
  const spoilerSafe = options.spoilerSafe ?? true;
  const limit = options.limit ?? 24;
  const normalized = normalizeSearchText(query);
  if (!normalized) return docs.slice(0, limit);

  const tokens = normalized.split(' ').filter(Boolean);
  if (tokens.length === 0) return docs.slice(0, limit);

  const scored: { doc: SearchDoc; score: number; index: number }[] = [];

  for (let i = 0; i < docs.length; i += 1) {
    const doc = docs[i];
    const haystack = spoilerSafe ? doc.safeSearchText : doc.fullSearchText;
    const padded = ` ${haystack}`;
    let allMatched = true;
    for (const token of tokens) {
      if (!padded.includes(` ${token}`)) {
        allMatched = false;
        break;
      }
    }
    if (!allMatched) continue;

    const titleNorm = normalizeSearchText(spoilerSafe ? doc.safeTitle : doc.fullTitle);
    const subtitleNorm = normalizeSearchText(spoilerSafe ? doc.safeSubtitle : doc.fullSubtitle);
    let score = 10;

    if (titleNorm === normalized) score += 120;
    else if (titleNorm.startsWith(normalized)) score += 80;
    else if (titleNorm.includes(normalized)) score += 50;
    else if (tokens.every((t) => titleNorm.includes(t))) score += 35;

    if (subtitleNorm.includes(normalized)) score += 20;
    if (options.editionMode && doc.editionHint === options.editionMode) score += 5;

    scored.push({ doc, score, index: i });
  }

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index));
  return scored.slice(0, limit).map((entry) => entry.doc);
}
