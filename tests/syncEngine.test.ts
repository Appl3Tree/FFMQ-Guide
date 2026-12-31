import { describe, expect, it } from 'vitest';
import { createDefaultState } from '../src/lib/storage';
import { buildSyncConflict, mergeStates, statesDiffer } from '../src/lib/syncEngine';

describe('syncEngine', () => {
  it('detects conflicts with ownerUid/authSeq and merges progress cleanly', () => {
    const local = {
      ...createDefaultState(),
      checked: { 'wt-03-bone-dungeon': true, 'arm-steel-shield': true },
      notes: 'Local: cleared BF #13',
      updatedAt: 2000,
    };
    const cloud = {
      ...createDefaultState(),
      checked: { 'wt-03-bone-dungeon': true, 'sp-heal': true },
      notes: 'Cloud: Illiterate branch saved',
      updatedAt: 1500,
    };

    const conflict = buildSyncConflict(local, cloud, 'uid-1', 4);
    expect(conflict.ownerUid).toBe('uid-1');
    expect(conflict.authSeq).toBe(4);
    expect(conflict.onlyLocalIds).toEqual(['arm-steel-shield']);
    expect(conflict.onlyCloudIds).toEqual(['sp-heal']);

    const merged = mergeStates(local, cloud);
    expect(merged.checked).toEqual({
      'wt-03-bone-dungeon': true,
      'arm-steel-shield': true,
      'sp-heal': true,
    });
    expect(merged.notes).toContain('Local: cleared BF #13');
    expect(merged.notes).toContain('Cloud: Illiterate branch saved');
    expect(statesDiffer(local, local)).toBe(false);
    expect(statesDiffer(local, cloud)).toBe(true);
  });
});
