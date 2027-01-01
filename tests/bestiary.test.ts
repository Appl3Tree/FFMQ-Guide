import { describe, expect, it } from 'vitest';
import { BATTLEFIELDS } from '../src/data/battlefieldsData';
import {
  BESTIARY_ENTRIES,
  DARK_KING_OVERFLOW_GUIDE,
  VERSION_DIFFS,
} from '../src/data/encyclopediaData';
import { WALKTHROUGH_STOPS } from '../src/data/walkthroughData';
import { resolveSpoilerString } from '../src/lib/spoilerText';

const SPOILER_SECRETS = [
  'Doom Castle',
  'Skullrus Rex',
  'Stone Golem',
  'Twinhead Wyvern',
  'Zuh',
  'Dark King',
];

const JARGON_PATTERNS: [string, RegExp][] = [
  ['ROM', /\bROM\b/i],
  ['byte', /\bbytes?\b/i],
  ['bitfield', /\bbitfields?\b/i],
  ['0x hex literal', /\b0x[0-9a-f]+\b/i],
  ['canonical', /\bcanonical\b/i],
  ['schema', /\bschema\b/i],
  ['telemetry', /\btelemetry\b/i],
  ['payload', /\bpayload\b/i],
  ['PONR', /\bPONR\b/],
  ['dummy slot', /\bdummy slots?\b/i],
  ['TODO', /\bTODO\b/],
  ['TBD', /\bTBD\b/],
];

const byId = new Map(BESTIARY_ENTRIES.map((entry) => [entry.id, entry]));

describe('BESTIARY_ENTRIES (Complete 81-entry US SNES Bestiary)', () => {
  it('contains exactly 81 entries: 17 bosses (boss-01..boss-17) and 64 regular monsters (mon-01..mon-64)', () => {
    expect(BESTIARY_ENTRIES).toHaveLength(81);

    const bosses = BESTIARY_ENTRIES.filter((e) => e.category !== 'Regular Monster');
    const regulars = BESTIARY_ENTRIES.filter((e) => e.category === 'Regular Monster');

    expect(bosses).toHaveLength(17);
    expect(regulars).toHaveLength(64);

    const expectedBossIds = Array.from(
      { length: 17 },
      (_, i) => `boss-${String(i + 1).padStart(2, '0')}`,
    );
    const expectedMonIds = Array.from(
      { length: 64 },
      (_, i) => `mon-${String(i + 1).padStart(2, '0')}`,
    );

    expect(bosses.map((b) => b.id)).toEqual(expectedBossIds);
    expect(regulars.map((m) => m.id)).toEqual(expectedMonIds);
  });

  it('enforces unique Firestore-safe IDs, unique normalized names, and non-empty required fields', () => {
    const ids = new Set<string>();
    const normalizedNames = new Set<string>();

    for (const entry of BESTIARY_ENTRIES) {
      expect(entry.id).toMatch(/^[a-z0-9-]+$/);
      expect(ids.has(entry.id)).toBe(false);
      ids.add(entry.id);

      const norm = entry.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ');
      expect(normalizedNames.has(norm)).toBe(false);
      normalizedNames.add(norm);

      for (const field of [
        entry.name,
        entry.category,
        entry.location,
        entry.hp,
        entry.expAndGp,
        entry.weakness,
        entry.immunities,
        entry.statusThreats,
        entry.tactics,
      ]) {
        expect(field.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('aligns regular monster spellings with battlefieldsData.ts', () => {
    const nameSet = new Set(BESTIARY_ENTRIES.map((e) => e.name));
    expect(nameSet.has('Mint Mint')).toBe(true);
    expect(nameSet.has('Specter')).toBe(true);
    expect(nameSet.has('Werewolf')).toBe(true);

    for (const bf of BATTLEFIELDS) {
      const bfEnemyNames = bf.enemies.split(',').map((s) => s.trim());
      for (const enemyName of bfEnemyNames) {
        expect(nameSet.has(enemyName), `Battlefield #${bf.number} enemy "${enemyName}" missing from BESTIARY_ENTRIES`).toBe(true);
      }
    }
  });

  it('matches verified US SNES stats and factual corrections on key bosses and regular monsters', () => {
    const werewolf = byId.get('mon-49')!;
    expect(werewolf.name).toBe('Werewolf');
    expect(werewolf.hp).toBe('555 HP');
    expect(werewolf.expAndGp).toBe('354 EXP · 12 GP');

    const stheno = byId.get('mon-62')!;
    expect(stheno.name).toBe('Stheno');
    expect(stheno.hp).toBe('630 HP');
    expect(stheno.expAndGp).toBe('432 EXP · 15 GP');
    expect(stheno.statusThreats).toMatch(/counters physical hits with Doom/i);

    const liveOak = byId.get('mon-06')!;
    expect(liveOak.name).toBe('Live Oak');
    expect(liveOak.hp).toBe('710 HP');
    expect(liveOak.expAndGp).toBe('447 EXP · 15 GP');

    const avizzard = byId.get('mon-55')!;
    expect(avizzard.hp).toBe('666 HP');
    const gargoyle = byId.get('mon-56')!;
    expect(gargoyle.hp).toBe('888 HP');

    const medusa = byId.get('boss-08')!;
    expect(medusa.name).toBe('Medusa');
    expect(medusa.hp).toBe('6,500 HP');
    expect(medusa.expAndGp).toBe('510 EXP · 15 GP');

    const jinn = byId.get('boss-07')!;
    expect(jinn.name).toBe('Jinn');
    expect(jinn.hp).toBe('6,000 HP');
    expect(jinn.expAndGp).toContain('39 GP total');
    expect(jinn.statusThreats).not.toContain('Beam (Sleep)');
    expect(jinn.statusThreats).toMatch(/counter physical hits with Blind/i);

    const gidrah = byId.get('boss-10')!;
    expect(gidrah.statusThreats).toMatch(/counters physical hits with Blind and Petrify/i);

    const cerberus = byId.get('mon-50')!;
    expect(cerberus.name).toBe('Cerberus');
    expect(cerberus.hp).toBe('935 HP');
    expect(cerberus.statusThreats).toMatch(/counters physical hits with Doom/i);
    expect(cerberus.statusThreats).not.toMatch(/Petri-touch/i);

    const stoneGolem = byId.get('boss-14')!;
    expect(stoneGolem.statusThreats).toMatch(/counter physical hits with Doom/i);
    expect(`${stoneGolem.statusThreats} ${stoneGolem.tactics}`).not.toMatch(/Petri-touch/i);

    const darkKing = byId.get('boss-17')!;
    expect(darkKing.hp).toContain('40,000 HP');
    expect(darkKing.statusThreats).toContain('Dark Saber');
    expect(darkKing.statusThreats).not.toContain('Dark Swords');

    const ooze = byId.get('mon-09')!;
    expect(ooze.statusThreats).toMatch(/reflects offensive magic/i);
    expect(ooze.statusThreats).toMatch(/counters physical hits with Poison/i);

    const beholder = byId.get('mon-40')!;
    expect(beholder.statusThreats).toMatch(/reflects offensive magic/i);
    expect(beholder.statusThreats).toMatch(/counters physical hits with Poison/i);

    const gather = byId.get('mon-39')!;
    expect(gather.statusThreats).toMatch(/255 waves/i);
    expect(gather.statusThreats).toMatch(/Selfdestruct/i);

    expect(DARK_KING_OVERFLOW_GUIDE.formula).toContain('65,536');
    expect(VERSION_DIFFS).toHaveLength(4);
  });

  it('has zero spoiler leaks across all 81 entries when spoilerSafe is true', () => {
    for (const entry of BESTIARY_ENTRIES) {
      const safeName = entry.spoilerAlias ?? entry.name;
      const safeCategory =
        entry.category === 'Doom Castle Counterpart' ? 'Endgame Counterpart' : entry.category;
      const safeFields = [
        safeName,
        safeCategory,
        entry.location,
        entry.hp,
        entry.expAndGp,
        entry.weakness,
        entry.immunities,
        entry.statusThreats,
        entry.tactics,
      ];

      const resolved = safeFields.map((text) => resolveSpoilerString(text, true)).join(' | ');
      for (const secret of SPOILER_SECRETS) {
        expect(
          resolved.includes(secret),
          `Spoiler leak "${secret}" in ${entry.id} (${entry.name}): ${resolved}`,
        ).toBe(false);
      }
    }

    const overflowResolved = [
      DARK_KING_OVERFLOW_GUIDE.formula,
      ...DARK_KING_OVERFLOW_GUIDE.steps,
      DARK_KING_OVERFLOW_GUIDE.phoebeNote,
      DARK_KING_OVERFLOW_GUIDE.lifeSpellCorrection,
      ...VERSION_DIFFS.flatMap((v) => [v.edition, v.release, v.keyDifferences]),
    ]
      .map((text) => resolveSpoilerString(text, true))
      .join(' | ');
    for (const secret of SPOILER_SECRETS) {
      expect(
        overflowResolved.includes(secret),
        `Spoiler leak "${secret}" in overflow/version reference`,
      ).toBe(false);
    }
  });

  it('contains zero developer jargon across all 81 bestiary entries and reference notes', () => {
    for (const entry of BESTIARY_ENTRIES) {
      const allText = [
        entry.name,
        entry.spoilerAlias ?? '',
        entry.category,
        entry.location,
        entry.hp,
        entry.expAndGp,
        entry.weakness,
        entry.immunities,
        entry.statusThreats,
        entry.tactics,
      ].join(' ');

      for (const [label, pattern] of JARGON_PATTERNS) {
        expect(
          pattern.test(allText),
          `Jargon "${label}" found in ${entry.id} (${entry.name})`,
        ).toBe(false);
      }
    }

    const extraText = [
      DARK_KING_OVERFLOW_GUIDE.formula,
      ...DARK_KING_OVERFLOW_GUIDE.steps,
      DARK_KING_OVERFLOW_GUIDE.phoebeNote,
      DARK_KING_OVERFLOW_GUIDE.lifeSpellCorrection,
      ...VERSION_DIFFS.flatMap((v) => [v.edition, v.release, v.keyDifferences]),
    ].join(' ');
    for (const [label, pattern] of JARGON_PATTERNS) {
      expect(
        pattern.test(extraText),
        `Jargon "${label}" found in overflow/version reference`,
      ).toBe(false);
    }
  });

  it('keeps Skeleton scoped strictly to Bone Dungeon and resolves every walkthrough inlineEnemies name', () => {
    expect(byId.get('mon-19')?.location).toBe('Bone Dungeon');
    const names = new Set(BESTIARY_ENTRIES.map((e) => e.name));
    for (const stop of WALKTHROUGH_STOPS) {
      for (const enemyName of stop.inlineEnemies) {
        expect(
          names.has(enemyName),
          `Walkthrough stop ${stop.id} references unknown inline enemy "${enemyName}"`,
        ).toBe(true);
      }
    }
  });
});
