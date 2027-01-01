import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const searchIdx = fs.readFileSync(path.join(root, 'src/data/searchIndex.ts'), 'utf8');
const allCorpus = [
  'src/data/walkthroughData.ts',
  'src/data/battlefieldsData.ts',
  'src/data/armorySpellsData.ts',
  'src/data/companionsData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/achievementsData.ts',
]
  .map((rel) => fs.readFileSync(path.join(root, rel), 'utf8'))
  .join('\n');

const probes = [
  'Steel Shield',
  'Jumbo Bomb',
  'Falls Basin',
  'Gemini Crest',
  'Dragon Claw',
  'Excalibur',
  'Pazuzu',
  'Mobius Crest',
  'Gaia',
  '65,536',
  'Illiterate',
  'Flamerus Rex',
];

let failed = false;
for (const probe of probes) {
  if (!allCorpus.toLowerCase().includes(probe.toLowerCase())) {
    console.error(`[audit:search] FAIL: Required probe "${probe}" absent from indexed corpus.`);
    failed = true;
  }
}

if (!searchIdx.includes('loadExtendedSearchDocs') || !searchIdx.includes('searchDocs')) {
  console.error('[audit:search] FAIL: searchIndex.ts must export loadExtendedSearchDocs & searchDocs.');
  failed = true;
}

for (const lazyMod of ['battlefieldsData', 'armorySpellsData', 'achievementsData', 'encyclopediaData']) {
  if (new RegExp(`from\\s+['"]\\./${lazyMod}['"]`).test(searchIdx)) {
    console.error(`[audit:search] FAIL: searchIndex.ts eagerly imports lazy chunk ${lazyMod}.`);
    failed = true;
  }
}

for (const eagerEntry of ['src/App.tsx', 'src/components/views/WalkthroughView.tsx']) {
  const src = fs.readFileSync(path.join(root, eagerEntry), 'utf8');
  if (/^import\s+(?!type\b).*from\s+['"][^'"]*encyclopediaData['"]/m.test(src)) {
    console.error(`[audit:search] FAIL: ${eagerEntry} statically imports lazy chunk encyclopediaData.`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`[audit:search] PASS — all ${probes.length} search probes present & all 4 lazy chunks isolated.`);
