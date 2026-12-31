import { describe, expect, it } from 'vitest';
import {
  MAX_NOTES_LENGTH,
  createDefaultState,
  parseBackupJson,
  sanitizeGuideState,
  serializeBackupJson,
} from '../src/lib/storage';

const ALLOWED = new Set(['wt-03-bone-dungeon', 'arm-steel-shield', 'sp-heal', 'bf-13']);

describe('storage sanitization and JSON backup', () => {
  it('strips unknown IDs and prototype-pollution keys safely', () => {
    const raw = JSON.parse(
      '{"schemaVersion":2,"guideSlug":"ffmq","checked":{"arm-steel-shield":true,"__proto__":true,"evil":true},"preferences":{"theme":"light","editionMode":"jp-pal","guideMode":"story","spoilerSafe":false},"notes":"Test\\u0000note","updatedAt":1700000000000}',
    );
    const cleaned = sanitizeGuideState(raw, ALLOWED);
    expect(cleaned).not.toBeNull();
    expect(cleaned!.checked).toEqual({ 'arm-steel-shield': true });
    expect(Object.prototype.hasOwnProperty.call(cleaned!.checked, '__proto__')).toBe(false);
    expect(cleaned!.preferences.editionMode).toBe('jp-pal');
    expect(cleaned!.notes).toBe('Testnote');
    expect(sanitizeGuideState({ schemaVersion: 3 }, ALLOWED)).toBeNull();
    expect(sanitizeGuideState({ guideSlug: 'ffcc' }, ALLOWED)).toBeNull();
  });

  it('round-trips valid export/import and rejects malformed or oversized payloads', () => {
    const state = {
      ...createDefaultState(),
      checked: { 'sp-heal': true, 'bf-13': true },
      notes: 'Grabbed Steel Shield before Falls Basin!',
    };
    const json = serializeBackupJson(state);
    const imported = parseBackupJson(json, ALLOWED);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.state.checked['sp-heal']).toBe(true);
      expect(imported.state.notes).toBe('Grabbed Steel Shield before Falls Basin!');
    }
    expect(parseBackupJson('{bad json', ALLOWED).ok).toBe(false);
    expect(parseBackupJson('x'.repeat(600_000), ALLOWED).ok).toBe(false);
  });

  it('truncates excessively long notes cleanly', () => {
    const cleaned = sanitizeGuideState({ notes: 'a'.repeat(MAX_NOTES_LENGTH + 500) }, ALLOWED);
    expect(cleaned!.notes.length).toBe(MAX_NOTES_LENGTH);
  });
});
