export interface SpoilerSegment {
  text: string;
  spoiler?: true;
  alias?: string;
}

const SPOILER_TOKEN_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;

export function parseSpoilerSegments(input: string): SpoilerSegment[] {
  if (!input.includes('[[SPOILER:')) return [{ text: input }];
  const out: SpoilerSegment[] = [];
  let lastIndex = 0;
  SPOILER_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = SPOILER_TOKEN_RE.exec(input)) !== null) {
    if (match.index > lastIndex) {
      out.push({ text: input.slice(lastIndex, match.index) });
    }
    out.push({ text: match[2], alias: match[1], spoiler: true });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < input.length) {
    out.push({ text: input.slice(lastIndex) });
  }
  return out;
}

export function resolveSpoilerString(input: string, spoilerSafe: boolean): string {
  if (!input.includes('[[SPOILER:')) return input;
  return parseSpoilerSegments(input)
    .map((seg) => (seg.spoiler && spoilerSafe ? seg.alias ?? 'Redacted' : seg.text))
    .join('');
}
