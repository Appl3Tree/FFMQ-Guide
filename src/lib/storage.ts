import {
  COMPANION_STORAGE_KEY,
  GUIDE_SLUG,
  STORAGE_KEY,
  THEME_STORAGE_KEY,
} from '../data/guideMeta';
import type {
  CompanionState,
  EditionMode,
  GuideMode,
  GuidePreferences,
  GuideStateV2,
  NavTabId,
  RegionId,
  ThemeMode,
} from '../types/guide';

export const MAX_IMPORT_BYTES = 512 * 1024;
export const MAX_NOTES_LENGTH = 16000;
export const MAX_NOTES_UTF8_BYTES = 16384;
export const MAX_CHECKED_KEYS = 160;
export const MAX_CLIENT_UPDATED_AT = 8640000000000000;

const UTF8_ENCODER = new TextEncoder();
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const SAFE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const VALID_THEMES = new Set<ThemeMode>(['dark', 'light']);
const VALID_EDITIONS = new Set<EditionMode>(['snes-us', 'jp-pal']);
const VALID_GUIDE_MODES = new Set<GuideMode>(['completionist', 'story']);
const VALID_TABS = new Set<NavTabId>([
  'hub',
  'walkthrough',
  'battlefields',
  'armory-spells',
  'companions',
  'codex',
  'achievements',
  'notes',
]);
const VALID_REGIONS = new Set<RegionId | 'all'>([
  'all',
  'foresta',
  'aquaria',
  'fireburg',
  'windia',
  'endgame',
]);

// eslint-disable-next-line no-control-regex
const UNSAFE_CTRL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

export function sanitizeCompanionText(
  raw: string,
  maxChars = MAX_NOTES_LENGTH,
  maxUtf8Bytes = MAX_NOTES_UTF8_BYTES,
): string {
  const stripped = raw.replace(UNSAFE_CTRL_RE, '').slice(0, maxChars);
  let out = stripped;
  if (UTF8_ENCODER.encode(out).length > maxUtf8Bytes) {
    let lo = 0;
    let hi = out.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (UTF8_ENCODER.encode(out.slice(0, mid)).length <= maxUtf8Bytes) lo = mid;
      else hi = mid - 1;
    }
    out = out.slice(0, lo);
  }
  if (out.length > 0) {
    const lastCode = out.charCodeAt(out.length - 1);
    if (lastCode >= 0xd800 && lastCode <= 0xdbff) out = out.slice(0, -1);
  }
  return out;
}

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  if (typeof val !== 'object' || val === null || Array.isArray(val)) return false;
  const proto = Object.getPrototypeOf(val);
  return proto === Object.prototype || proto === null;
}

export function createDefaultPreferences(): GuidePreferences {
  let theme: ThemeMode = 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch {
    // ignore
  }
  return {
    theme,
    editionMode: 'snes-us',
    guideMode: 'completionist',
    spoilerSafe: true,
  };
}

export function createDefaultState(): GuideStateV2 {
  return {
    schemaVersion: 2,
    checked: {},
    preferences: createDefaultPreferences(),
    notes: '',
    updatedAt: 0,
  };
}

export function createDefaultCompanion(): CompanionState {
  return {
    activeTab: 'hub',
    activeRegionFilter: 'all',
    showOnlyMissablesAndKey: false,
  };
}

export function sanitizeGuideState(
  raw: unknown,
  allowedIds: Set<string>,
): GuideStateV2 | null {
  if (!isPlainRecord(raw)) return null;
  if ('guideSlug' in raw && raw.guideSlug !== GUIDE_SLUG) return null;
  if ('schemaVersion' in raw && raw.schemaVersion !== 2) return null;
  const fallback = createDefaultState();

  const checked: Record<string, boolean> = {};
  if (isPlainRecord(raw.checked)) {
    let count = 0;
    for (const key of Object.keys(raw.checked)) {
      if (FORBIDDEN_KEYS.has(key) || !SAFE_ID_RE.test(key)) continue;
      if (!allowedIds.has(key)) continue;
      if (raw.checked[key] === true) {
        checked[key] = true;
        count += 1;
        if (count >= MAX_CHECKED_KEYS) break;
      }
    }
  }

  const rawPrefs = isPlainRecord(raw.preferences) ? raw.preferences : {};
  const preferences: GuidePreferences = {
    theme: VALID_THEMES.has(rawPrefs.theme as ThemeMode)
      ? (rawPrefs.theme as ThemeMode)
      : fallback.preferences.theme,
    editionMode: VALID_EDITIONS.has(rawPrefs.editionMode as EditionMode)
      ? (rawPrefs.editionMode as EditionMode)
      : fallback.preferences.editionMode,
    guideMode: VALID_GUIDE_MODES.has(rawPrefs.guideMode as GuideMode)
      ? (rawPrefs.guideMode as GuideMode)
      : fallback.preferences.guideMode,
    spoilerSafe:
      typeof rawPrefs.spoilerSafe === 'boolean'
        ? rawPrefs.spoilerSafe
        : fallback.preferences.spoilerSafe,
  };

  const notes = typeof raw.notes === 'string' ? sanitizeCompanionText(raw.notes) : '';

  const rawLastStop =
    typeof raw.lastVisitedStopId === 'string' ? raw.lastVisitedStopId.trim() : '';
  const lastVisitedStopId =
    rawLastStop && SAFE_ID_RE.test(rawLastStop) && allowedIds.has(rawLastStop)
      ? rawLastStop
      : undefined;

  const rawTs =
    typeof raw.clientUpdatedAt === 'number'
      ? raw.clientUpdatedAt
      : typeof raw.updatedAt === 'number'
        ? raw.updatedAt
        : 0;
  const updatedAt =
    Number.isSafeInteger(rawTs) && rawTs >= 0 && rawTs <= MAX_CLIENT_UPDATED_AT ? rawTs : 0;

  return {
    schemaVersion: 2,
    checked,
    preferences,
    notes,
    lastVisitedStopId,
    updatedAt,
  };
}

export function storageKeyForUid(uid: string | null): string {
  return uid ? `${STORAGE_KEY}:uid:${uid}` : `${STORAGE_KEY}:guest`;
}

export function loadLocalState(allowedIds: Set<string>, uid: string | null): GuideStateV2 {
  // Strictly isolate signed-in accounts from guest storage so User A's guest edits never bleed into User B
  const candidates = uid ? [storageKeyForUid(uid)] : [`${STORAGE_KEY}:guest`, STORAGE_KEY];
  try {
    for (const key of candidates) {
      const raw = window.localStorage.getItem(key);
      if (raw === null) continue;
      const parsed: unknown = JSON.parse(raw, (k, v) => (FORBIDDEN_KEYS.has(k) ? undefined : v));
      const clean = sanitizeGuideState(parsed, allowedIds);
      return clean ?? createDefaultState();
    }
  } catch {
    // ignore storage read failures
  }
  return createDefaultState();
}

export function saveLocalState(state: GuideStateV2, uid: string | null): void {
  try {
    window.localStorage.setItem(storageKeyForUid(uid), JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function loadCompanionState(): CompanionState {
  const fallback = createDefaultCompanion();
  try {
    const raw = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw, (k, v) => (FORBIDDEN_KEYS.has(k) ? undefined : v));
    if (!isPlainRecord(parsed)) return fallback;
    return {
      activeTab: VALID_TABS.has(parsed.activeTab as NavTabId)
        ? (parsed.activeTab as NavTabId)
        : fallback.activeTab,
      activeRegionFilter: VALID_REGIONS.has(parsed.activeRegionFilter as RegionId | 'all')
        ? (parsed.activeRegionFilter as RegionId | 'all')
        : fallback.activeRegionFilter,
      showOnlyMissablesAndKey:
        typeof parsed.showOnlyMissablesAndKey === 'boolean'
          ? parsed.showOnlyMissablesAndKey
          : fallback.showOnlyMissablesAndKey,
    };
  } catch {
    return fallback;
  }
}

export function saveCompanionState(companion: CompanionState): void {
  try {
    window.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(companion));
  } catch {
    // ignore
  }
}

export function applyThemeToDom(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  if (theme === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

export function serializeBackupJson(state: GuideStateV2): string {
  return JSON.stringify(
    {
      guideSlug: GUIDE_SLUG,
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2,
  );
}

export function parseBackupJson(
  text: string,
  allowedIds: Set<string>,
): { ok: true; state: GuideStateV2 } | { ok: false; error: string } {
  if (typeof text !== 'string' || text.trim().length === 0) {
    return { ok: false, error: 'Backup file is empty.' };
  }
  if (UTF8_ENCODER.encode(text).length > MAX_IMPORT_BYTES) {
    return { ok: false, error: 'Backup file exceeds the 512 KiB safety limit.' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text, (key, value) => (FORBIDDEN_KEYS.has(key) ? undefined : value));
  } catch {
    return { ok: false, error: 'File is not valid JSON.' };
  }
  if (!isPlainRecord(parsed)) return { ok: false, error: 'Backup must be a JSON object.' };
  const describeSlug = (val: unknown): string =>
    typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean'
      ? sanitizeCompanionText(String(val), 48, 48)
      : 'invalid-slug';

  if ('schemaVersion' in parsed && parsed.schemaVersion !== 2) {
    return { ok: false, error: 'Unsupported backup schemaVersion.' };
  }
  if ('state' in parsed) {
    if (parsed.guideSlug !== GUIDE_SLUG) {
      return { ok: false, error: `This backup belongs to "${describeSlug(parsed.guideSlug)}", not "${GUIDE_SLUG}".` };
    }
    if (!isPlainRecord(parsed.state)) {
      return { ok: false, error: 'Backup "state" field must be an object.' };
    }
  } else if ('guideSlug' in parsed && parsed.guideSlug !== GUIDE_SLUG) {
    return { ok: false, error: `This backup belongs to "${describeSlug(parsed.guideSlug)}", not "${GUIDE_SLUG}".` };
  }
  const candidate = isPlainRecord(parsed.state) ? parsed.state : parsed;
  if ('guideSlug' in candidate && candidate.guideSlug !== GUIDE_SLUG) {
    return { ok: false, error: `This backup belongs to "${describeSlug(candidate.guideSlug)}", not "${GUIDE_SLUG}".` };
  }
  if (candidate.schemaVersion !== 2) {
    return { ok: false, error: 'Backup is missing or uses an unsupported schemaVersion (expected 2).' };
  }
  if (!('checked' in candidate) && !('preferences' in candidate) && !('notes' in candidate)) {
    return { ok: false, error: 'Backup JSON is missing guide progress fields.' };
  }
  if ('checked' in candidate && !isPlainRecord(candidate.checked)) {
    return { ok: false, error: 'Backup "checked" field must be an object.' };
  }
  if ('preferences' in candidate && !isPlainRecord(candidate.preferences)) {
    return { ok: false, error: 'Backup "preferences" field must be an object.' };
  }
  if ('notes' in candidate && typeof candidate.notes !== 'string') {
    return { ok: false, error: 'Backup "notes" field must be a string.' };
  }
  const sanitized = sanitizeGuideState(candidate, allowedIds);
  if (!sanitized) return { ok: false, error: 'Backup data did not pass schema validation.' };
  return { ok: true, state: { ...sanitized, updatedAt: Date.now() } };
}
