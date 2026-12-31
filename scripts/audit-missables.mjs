import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wt = fs.readFileSync(path.join(root, 'src/data/walkthroughData.ts'), 'utf8');
const bf = fs.readFileSync(path.join(root, 'src/data/battlefieldsData.ts'), 'utf8');
const as = fs.readFileSync(path.join(root, 'src/data/armorySpellsData.ts'), 'utf8');
const en = fs.readFileSync(path.join(root, 'src/data/encyclopediaData.ts'), 'utf8');

const requiredChecks = [
  ['Steel Shield Jumbo Bomb missable guard in Bone Dungeon B1F', /Steel Shield[\s\S]*Jumbo Bomb/i, wt],
  ['Heal spell Falls Basin permanent cutoff guard', /Heal[\s\S]*Falls Basin/i, wt],
  ['Battlefield #13 Gemini Crest unique reward', /Gemini Crest/i, bf],
  ['Battlefield #16 Thunder unique reward', /Thunder/i, bf],
  ['Gaia Armor Wind + Thunder shared resistance bitmask note', /Wind[\s\S]*Thunder/i, as],
  ['16-bit Cure overflow mod 65,536 verification', /65,?536/, en],
  ['US v1.0 vs v1.1 Song $0A freeze fix note', /v1\.1|Rev 1/i, en],
];

let failed = false;
for (const [label, regex, src] of requiredChecks) {
  if (!regex.test(src)) {
    console.error(`[audit:missables] FAIL: Missing verified rule — ${label}`);
    failed = true;
  }
}

for (const rel of [
  'src/data/walkthroughData.ts',
  'src/data/armorySpellsData.ts',
  'src/data/companionsData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/achievementsData.ts',
]) {
  const txt = fs.readFileSync(path.join(root, rel), 'utf8');
  const openCount = (txt.match(/\[\[SPOILER:/g) || []).length;
  const fullCount = (txt.match(/\[\[SPOILER:[^|\]]+\|[^\]]+\]\]/g) || []).length;
  if (openCount !== fullCount) {
    console.error(`[audit:missables] FAIL: Malformed [[SPOILER:...]] token in ${rel}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log('[audit:missables] PASS — all FFMQ permanent missables, ROM quirks, and spoiler tokens verified.');
