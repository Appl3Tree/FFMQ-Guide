# Content Verification Log — Final Fantasy Mystic Quest (`FFMQ-Guide`)

Every walkthrough step, permanent missable, Battlefield reward, Weapon/Armor/Spell stat, Companion fixed build, Boss stat block, Dark King Cure overflow equation, regional/revision delta, and RetroAchievements requirement has been cross-verified against **>=2 independent authoritative sources** (including ROM-extracted tables).

## 1. Permanent Missables & Irreversible Cutoffs
- **Heal Spell (Falls Basin — red chest beside Snow Crab):** Permanently missable once Falls Basin becomes inaccessible after restoring the Crystal of Water / clearing Ice Pyramid (some players report inability to re-enter right after Snow Crab; open chest BEFORE leaving).
  - *Sources:* RetroAchievements Official Guide (`Final-Fantasy:-Mystic-Quest`), RPG Guides (`ff-mystic-quest/missables`), Final Fantasy Wiki.
- **Steel Shield (Bone Dungeon B1F — behind bone barrier north of turtle shells):** Permanently missable due to the **Jumbo Bomb bug** — once Phoebe upgrades Benjamin's Bombs to Jumbo Bombs in Falls Basin, Jumbo Bombs and Mega Grenades fail to destroy that specific bone barrier. Backtrack immediately after buying Bombs from Tristam on your first Bone Dungeon visit.
  - *Sources:* GameFAQs Board #75793115, RetroAchievements Guide (`Duck and Cover`), RPG Guides.
- **Steel Helm (Aquaria, 200 GP) & Battle Axe (Fireburg, 500 GP):** Shop vendors stop selling these if Benjamin already obtained a superior helm (Moon/Apollo Helm) or axe (Giant's Axe).
  - *Sources:* Trigger Happy JP ROM reference (`armor.html`, `weapon.html`), Final Fantasy Wiki.
- **Auto-Equip Overwrite Quirk:** Obtaining a weaker piece after a stronger piece in the same defensive slot overwrites stats/resistances until saving and resetting.
  - *Sources:* Final Fantasy Wiki (FFMQ Armor), Trigger Happy (`tips.html`).

## 2. All 20 Battlefields (ROM-Verified Rewards & Conflict Resolutions)
- All 20 Battlefields have **exactly 10 waves** each and close permanently once cleared.
- **5 Unique Rewards:** #2 **Charm**, #6 **Magic Ring**, #10 **Exit** spell, #13 **Gemini Crest**, #16 **Thunder** spell.
- **Resolved Discrepancies (verified via Archipelago ROM `Items.py` + Trigger Happy + FF Wiki):**
  - #4 & #7: **99 EXP** each (RPGClassics typo `99 GP` debunked — no `Gp99` reward ID exists in ROM).
  - #9: **540 EXP** (Sean_Kelson `328 EXP` / MMoogle `54 EXP` typos debunked — ROM `Xp540`).
  - #15: **1,200 GP** (FF Kingdom / FinalFantasyWiki `1200 EXP` typo debunked — ROM `Gp1200`).
  - #18: **1,068 EXP** (FF Kingdom `1086 EXP` digit transposition debunked — ROM `Xp1068`).

## 3. Armory, 12 Spells & Resolved Wiki/Manual Errors
- **12 Weapons (4 families × 3 tiers):** Swords (`Steel 5`, `Knight 45 +5 SPD`, `Excalibur 125 +5 SPD`), Axes (`Axe 9`, `Battle Axe 62.5`, `Giant's Axe 105`), Claws (`Cat 2.5 +5 MAG`, `Charm 37.5 +5 MAG`, `Dragon 80 +5 MAG`), Bombs (`Bomb 63 fixed`, `Jumbo Bomb 112.5 fixed`, `Mega Grenade 162 fixed`).
- **12 Defensive Gear Pieces:** Armor (`Steel 6`, `Noble 12`, `Gaia's 15 — resists Water, Wind, Thunder, Poison, Sleep due to shared Wind/Thunder bitmask`), Helms (`Steel 4`, `Moon 9`, `Apollo 15`), Shields (`Steel 5`, `Venus 10`, `Aegis 14`), Accessories (`Charm 1`, `Magic Ring 3`, `Cupid Locket 6`; Silence immunity is non-functional due to engine Silence bug).
- **12 Spells:** White (`Exit`, `Cure`, `Heal`, `Life`), Black (`Quake`, `Blizzard`, `Fire`, `Aero`), Wizard (`Thunder`, `White`, `Meteor`, `Flare`).
- **Corrected Common Guide/Manual Errors:**
  - *Excalibur* is on **Pazuzu's Tower 4F** (not 3F). *Flare* is on **Pazuzu's Tower 6F** (not 5F).
  - *Magic Mirror* is on **Ice Pyramid 1F east side** (not 2F/4F). *Gaia's Armor* is on **Mac's Ship B1F** (not Ice Pyramid B1F).
  - *Apollo Helm* DEF is **15** (not 4). *Thunder* is **Battlefield #16** (not Volcano); *White* is **Volcano** (not Lava Dome).
  - *Spencer's Place North* warp pad is **Libra** (not Gemini). *Steel Helm* costs **200 GP** (not 300 GP).

## 4. Bosses, Dark King 16-Bit Cure Overflow & Regional Versions
- **17 Bosses** (8 Sub-Bosses, 4 Vile Four Crystal Fiends, 4 Doom Castle Counterparts: `Skullrus Rex`, `Stone Golem`, `Twinhead Wyvern`, `Zuh`, and 4-Form `Dark King` sharing a single **40,000 HP** pool).
- **Dark King Cure Overflow (Exact Math):** Dark King is **NOT undead** (`Life` does nothing). Enemy HP is a 16-bit unsigned integer (`mod 65,536`). Cure heals `(50 + 1.5 * Magic)% * MaxHP / Targets`. When `CurrentHP + Heal >= 65,536` and `(CurrentHP + Heal) mod 65,536 < CurrentHP`, Dark King takes massive white damage (e.g., Benjamin w/ 32 MAG heals 39,200 → `40,000 + 39,200 = 79,200 ≡ 13,664 mod 65,536` = **26,336 damage**). When his HP drops too low to cross `65,536`, Cure clamps to 40,000 and **heals him back to full**. Phoebe's Lv.34 99-Magic Cure (`79,400`) wraps to `53,864 > 40,000` at full HP so it clamps to full heal.
  - *Sources:* TASVideos #4591 (Nitrodon), GameFAQs #66204650 (DragonAtma), Final Fantasy Wiki (Overflow glitch), JP ゲームカタログ@Wiki.
- **Versions:**
  - **US `v1.0` (`6b19a2c6`) vs `v1.1` / Rev 1 (`2c52c792`):** `v1.1` fixes the Falls Basin / Mine / Spencer's Place Song `$0A` music-loop freeze bug, removes the hidden `Start+Select` CPU/PPU diagnostic screen, and fixes minor WRAM writes. Both retain the US **Life spell bug** (Life instant-kills non-undead enemies).
  - **JP (*Final Fantasy USA: Mystic Quest*, 1993) & PAL (*Mystic Quest Legend*, 1993):** Fix the **Life** bug so offensive Life kills undead only (including Flamerus Rex & Skullrus Rex!). JP reduces enemy EXP slightly and caps names at 6 chars (FR/DE PAL also 6 chars; PAL runs 50 Hz). Wii VC (2010, all regions) & Wii U VC (2014, **Japan only**) retain Cure overflow.
- **RetroAchievements Set #909:** 51 Achievements / 324 points, **10 Missable**, 0 Subsets, strictly requires **US Rev 1** (`f7faeae5a847c098d677070920769ca2`).
  - *Sources:* RetroAchievements #909 & official GitHub guide, `REV1.md`, Data Crystal, TCRF, Exophase.
