import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = [
  'src/data/walkthroughData.ts',
  'src/data/battlefieldsData.ts',
  'src/data/armorySpellsData.ts',
  'src/data/companionsData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/achievementsData.ts',
  'src/data/trackables.ts',
];

let failed = false;
const fail = (msg) => {
  console.error(`[audit:data] FAIL: ${msg}`);
  failed = true;
};

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

for (const rel of files) {
  const txt = read(rel);
  if (/TODO|TBD|FIXME|lorem ipsum/i.test(txt)) fail(`Placeholder token found in ${rel}`);
}

const wt = read('src/data/walkthroughData.ts');
const bf = read('src/data/battlefieldsData.ts');
const as = read('src/data/armorySpellsData.ts');
const co = read('src/data/companionsData.ts');
const en = read('src/data/encyclopediaData.ts');
const ac = read('src/data/achievementsData.ts');

const stopCount = (wt.match(/id:\s*'wt-\d{2}-/g) || []).length;
const bfCount = (bf.match(/id:\s*'bf-\d{2}'/g) || []).length;
const wpnCount = (as.match(/id:\s*'wpn-/g) || []).length;
const armCount = (as.match(/id:\s*'arm-/g) || []).length;
const spCount = (as.match(/id:\s*'sp-/g) || []).length;
const compCount = (co.match(/id:\s*'comp-\d{2}'/g) || []).length;
const keyCount = (co.match(/id:\s*'key-/g) || []).length;
const bossCount = (en.match(/id:\s*'boss-\d{2}'/g) || []).length;
const monCount = (en.match(/id:\s*'mon-\d{2}'/g) || []).length;
const raCount = (ac.match(/id:\s*'ra-\d{2}'/g) || []).length;

if (stopCount !== 16) fail(`Expected 16 walkthrough stops, found ${stopCount}`);
if (bfCount !== 20) fail(`Expected 20 Battlefields, found ${bfCount}`);
if (wpnCount !== 12) fail(`Expected 12 Weapons, found ${wpnCount}`);
if (armCount !== 12) fail(`Expected 12 Defensive Armor pieces, found ${armCount}`);
if (spCount !== 12) fail(`Expected 12 Spells, found ${spCount}`);
if (compCount !== 8) fail(`Expected 8 Companion stints, found ${compCount}`);
if (keyCount !== 16) fail(`Expected 16 Key Items, found ${keyCount}`);
if (bossCount !== 17) fail(`Expected 17 Bosses, found ${bossCount}`);
if (monCount !== 64) fail(`Expected 64 Regular Monsters, found ${monCount}`);
if (raCount !== 10) fail(`Expected 10 RA missable challenges, found ${raCount}`);

if (failed) process.exit(1);
console.log(
  `[audit:data] PASS — ${stopCount} stops, ${bfCount} Battlefields, ${wpnCount} weapons, ${armCount} armor, ${spCount} spells, ${compCount} companion stints, ${keyCount} key items, ${bossCount} bosses + ${monCount} monsters (${bossCount + monCount} bestiary entries), ${raCount} RA missables.`,
);
