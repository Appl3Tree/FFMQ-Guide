import type { RegionId } from '../types/guide';
import type { TrackableCategory, TrackableItem } from '../data/trackables';

export interface ProgressSnapshot {
  completed: number;
  total: number;
  percent: number;
  missablesCompleted: number;
  missablesTotal: number;
  missablesRemaining: number;
  byCategory: Record<TrackableCategory, { completed: number; total: number; percent: number }>;
  byRegion: Record<RegionId, { completed: number; total: number; percent: number }>;
}

const CATEGORIES: TrackableCategory[] = [
  'walkthrough',
  'battlefield',
  'weapon',
  'armor',
  'spell',
  'key-item',
  'ra-challenge',
];

const REGIONS: RegionId[] = ['foresta', 'aquaria', 'fireburg', 'windia', 'endgame'];

export function computeProgressSnapshot(
  items: TrackableItem[],
  checked: Record<string, boolean>,
): ProgressSnapshot {
  const byCategory = {} as ProgressSnapshot['byCategory'];
  for (const c of CATEGORIES) byCategory[c] = { completed: 0, total: 0, percent: 0 };

  const byRegion = {} as ProgressSnapshot['byRegion'];
  for (const r of REGIONS) byRegion[r] = { completed: 0, total: 0, percent: 0 };

  let completed = 0;
  let missablesCompleted = 0;
  let missablesTotal = 0;

  for (const item of items) {
    const done = checked[item.id] === true;
    if (done) completed += 1;
    byCategory[item.category].total += 1;
    if (done) byCategory[item.category].completed += 1;

    if (item.regionId) {
      byRegion[item.regionId].total += 1;
      if (done) byRegion[item.regionId].completed += 1;
    }
    if (item.missable) {
      missablesTotal += 1;
      if (done) missablesCompleted += 1;
    }
  }

  for (const c of CATEGORIES) {
    const b = byCategory[c];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }
  for (const r of REGIONS) {
    const b = byRegion[r];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }

  return {
    completed,
    total: items.length,
    percent: items.length > 0 ? Math.round((completed / items.length) * 100) : 0,
    missablesCompleted,
    missablesTotal,
    missablesRemaining: Math.max(0, missablesTotal - missablesCompleted),
    byCategory,
    byRegion,
  };
}

export interface CrystalGateStatus {
  id: string;
  label: string;
  satisfied: boolean;
}

export function evaluateCrystalGates(
  checked: Record<string, boolean>,
  gates: { id: string; label: string; requiredIds: string[] }[],
): CrystalGateStatus[] {
  return gates.map((g) => ({
    id: g.id,
    label: g.label,
    satisfied: g.requiredIds.every((id) => checked[id] === true),
  }));
}
