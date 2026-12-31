import type { GuideStateV2, SyncConflict } from '../types/guide';
import { MAX_CHECKED_KEYS, MAX_CLIENT_UPDATED_AT, sanitizeCompanionText } from './storage';

const FORBIDDEN_MERGE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function sortedCheckedKeys(state: GuideStateV2): string[] {
  return Object.keys(state.checked)
    .filter((k) => state.checked[k] === true)
    .sort();
}

export function hasMeaningfulProgress(state: GuideStateV2): boolean {
  return (
    sortedCheckedKeys(state).length > 0 ||
    state.notes.trim().length > 0 ||
    Boolean(state.lastVisitedStopId)
  );
}

export function statesDiffer(a: GuideStateV2, b: GuideStateV2): boolean {
  const keysA = sortedCheckedKeys(a);
  const keysB = sortedCheckedKeys(b);
  if (keysA.length !== keysB.length) return true;
  for (let i = 0; i < keysA.length; i += 1) {
    if (keysA[i] !== keysB[i]) return true;
  }
  if (a.notes.trim() !== b.notes.trim()) return true;
  if (a.preferences.editionMode !== b.preferences.editionMode) return true;
  if (a.preferences.guideMode !== b.preferences.guideMode) return true;
  if (a.preferences.spoilerSafe !== b.preferences.spoilerSafe) return true;
  return false;
}

export function buildSyncConflict(
  localState: GuideStateV2,
  cloudState: GuideStateV2,
  ownerUid = '',
  authSeq = 0,
): SyncConflict {
  const localKeys = sortedCheckedKeys(localState);
  const cloudKeys = sortedCheckedKeys(cloudState);
  const localSet = new Set(localKeys);
  const cloudSet = new Set(cloudKeys);
  return {
    ownerUid,
    authSeq,
    localState,
    cloudState,
    onlyLocalIds: localKeys.filter((k) => !cloudSet.has(k)),
    onlyCloudIds: cloudKeys.filter((k) => !localSet.has(k)),
  };
}

export function mergeStates(localState: GuideStateV2, cloudState: GuideStateV2): GuideStateV2 {
  const mergedChecked: Record<string, boolean> = {};
  let count = 0;
  for (const key of [...sortedCheckedKeys(cloudState), ...sortedCheckedKeys(localState)]) {
    if (FORBIDDEN_MERGE_KEYS.has(key) || mergedChecked[key]) continue;
    mergedChecked[key] = true;
    count += 1;
    if (count >= MAX_CHECKED_KEYS) break;
  }

  const localNote = localState.notes.trim();
  const cloudNote = cloudState.notes.trim();
  let mergedNotes = '';
  if (!localNote) mergedNotes = sanitizeCompanionText(cloudNote);
  else if (cloudNote && cloudNote !== localNote) {
    mergedNotes = sanitizeCompanionText(`${localNote}\n\n--- Cloud Notes ---\n${cloudNote}`);
  } else {
    mergedNotes = sanitizeCompanionText(localNote);
  }

  const nextTs = Math.min(
    MAX_CLIENT_UPDATED_AT,
    Math.max(Date.now(), localState.updatedAt, cloudState.updatedAt),
  );

  return {
    schemaVersion: 2,
    checked: mergedChecked,
    preferences: { ...localState.preferences },
    notes: mergedNotes,
    lastVisitedStopId: localState.lastVisitedStopId ?? cloudState.lastVisitedStopId,
    updatedAt: Number.isSafeInteger(nextTs) ? nextTs : Date.now(),
  };
}
