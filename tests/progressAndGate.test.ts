import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluateCrystalGates } from '../src/lib/progressAndGate';
import type { TrackableItem } from '../src/data/trackables';

const SAMPLE: TrackableItem[] = [
  { id: 'wt-01-hill-of-destiny', label: 'Hill of Destiny', category: 'walkthrough', tab: 'walkthrough', stopId: 'wt-01-hill-of-destiny', regionId: 'foresta' },
  { id: 'arm-steel-shield', label: 'Steel Shield', category: 'armor', tab: 'armory-spells', stopId: 'arm-steel-shield', regionId: 'foresta', missable: true },
  { id: 'sp-heal', label: 'Heal', category: 'spell', tab: 'armory-spells', stopId: 'sp-heal', regionId: 'aquaria', missable: true },
  { id: 'bf-13', label: 'Battlefield #13', category: 'battlefield', tab: 'battlefields', stopId: 'bf-13', regionId: 'fireburg' },
];

describe('progressAndGate', () => {
  it('computes overall, region, category, and missable counts cleanly', () => {
    const snap = computeProgressSnapshot(SAMPLE, {
      'wt-01-hill-of-destiny': true,
      'arm-steel-shield': true,
    });
    expect(snap.total).toBe(4);
    expect(snap.completed).toBe(2);
    expect(snap.percent).toBe(50);
    expect(snap.missablesTotal).toBe(2);
    expect(snap.missablesCompleted).toBe(1);
    expect(snap.missablesRemaining).toBe(1);
    expect(snap.byRegion.foresta.percent).toBe(100);
    expect(snap.byRegion.aquaria.percent).toBe(0);
  });

  it('evaluates crystal gates accurately', () => {
    const gates = evaluateCrystalGates(
      { 'arm-steel-shield': true },
      [
        { id: 'g1', label: 'Steel Shield Secured', requiredIds: ['arm-steel-shield'] },
        { id: 'g2', label: 'Heal Secured', requiredIds: ['arm-steel-shield', 'sp-heal'] },
      ],
    );
    expect(gates[0].satisfied).toBe(true);
    expect(gates[1].satisfied).toBe(false);
  });
});
