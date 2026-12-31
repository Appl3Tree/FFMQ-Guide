import { describe, expect, it } from 'vitest';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('spoilerText', () => {
  it('redacts [[SPOILER:alias|secret]] when spoilerSafe is true and reveals when false', () => {
    const input = 'Defeat [[SPOILER:Final Boss|Dark King]] atop [[SPOILER:Upper Focus Tower|Doom Castle]].';
    expect(resolveSpoilerString(input, true)).toBe('Defeat Final Boss atop Upper Focus Tower.');
    expect(resolveSpoilerString(input, false)).toBe('Defeat Dark King atop Doom Castle.');

    const segments = parseSpoilerSegments(input);
    expect(segments.filter((s) => s.spoiler).length).toBe(2);
  });
});
