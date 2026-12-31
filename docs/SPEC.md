# Technical & Design Specification — Final Fantasy Mystic Quest (`FFMQ-Guide`)

## 1. Visual Identity — 16-Bit SNES Storybook Crystal Atlas
- **Atmosphere:** Inspired by the Focus Tower's four elemental crystal shrines (Foresta Earth, Aquaria Water, Fireburg Fire, Windia Wind) and the iconic 1992 SNES instructional atlas aesthetic.
- **Color Palette (Strict WCAG AA+ `>= 5.3:1` Contrast):**
  - **Dark Mode (`Focus Tower Indigo-Slate`):** `#0d1221` canvas, `#151c31` cards, `#1d2642` elevated surfaces, Crystal Gold (`#f59e0b`), Frost Cyan (`#38bdf8`), Emerald Moss (`#34d399`), Wind Violet (`#c084fc`), Danger Rose (`#fb7185`).
  - **Light Mode (`SNES Atlas Vellum`):** `#f8f6ef` canvas, `#ffffff` cards, `#eeeadd` elevated surfaces, Focus Cobalt (`#1d4ed8`), Foresta Pine (`#065f46`), Fireburg Ochre (`#92400e`), Windia Plum (`#6b21a8`), Crimson (`#9f1239`).
- **Typography:** Self-hosted `@fontsource/cinzel` (display), `@fontsource/inter` (body), `@fontsource/jetbrains-mono` (stats, EXP/GP, ROM math, key items). Zero external font requests.

## 2. Navigation & Core Completionist Features
- **8 Sections:**
  1. `Hub` — Overall 100% progress, Region & Crystal telemetry, Edition Lens (`US SNES v1.0/v1.1` vs `JP / PAL`), Playstyle Lens (`True 100%` vs `Story + Missables`), Key Cutoff Gates, and interactive `FocusTowerWorldSchematic` SVG.
  2. `Walkthrough` — 16 chronological stops across Hill of Destiny, Foresta, Aquaria, Fireburg, Windia, Mac's Ship, and Upper Focus Tower with inline Boss Dossiers, inline key-item & missable checkboxes, puzzle walkthroughs, and Story Mode `pinnedStopId` support.
  3. `20 Battlefields` — Complete ROM-verified 20-Battlefield tracker (all 10 waves each, exact EXP/GP/unique reward badges, Double Level-Up & 255-Wave underflow warnings).
  4. `Armory & 12 Spells` — All 12 Weapons (4 families × 3 tiers + field-action tool duties), all 12 Defensive Gear pieces (with Auto-Equip overwrite bug & Wind/Thunder shared resistance notes), and all 12 Spells (White/Black/Wizard + US vs JP/PAL Life bug).
  5. `Companions & Tools` — Exact 4-companion rotation timeline (`Kaeli`, `Tristam`, `Phoebe`, `Reuben`), fixed Lv/HP/gear/spell tables, Key Items/Coins/Crests tracker, and `CompanionAndFieldToolsSchematic` SVG.
  6. `Boss Codex & Mechanics` — All 17 Boss & Sub-Boss dossiers (exact HP/EXP/GP, weaknesses, immunities, status threats), verified 16-bit Cure Overflow (`mod 65,536`) breakdown with `DarkKingOverflowSchematic` SVG, and US `v1.0`/`v1.1`/JP/PAL/VC version table.
  7. `RetroAchievements` — Complete RetroAchievements SNES Set #909 (51 achievements / 324 pts, Rev 1 hash `f7faeae5a847c098d677070920769ca2`) with all 10 verified Missable challenge cards & save-branching roadmap.
  8. `Hero's Journal` — UID-scoped local Caravan/Hero telemetry (current region, Benjamin level, Battlefields cleared, active partner, next goal), synced cloud notes, validated 512 KiB JSON Export/Import, and password-manager-safe Firebase Cloud Sync (`/users/{uid}/guides/ffmq`).

## 3. Architecture, Security & Performance Contract
- Lazy-loaded views & data chunks (`battlefields-data`, `armory-spells-data`, `achievements-data`, `encyclopedia-reference`, `firebase`) with `0 B` cold-load invariant on initial Hub paint.
- Default **Spoiler-Safe Mode ON** (`[[SPOILER:alias|secret]]` redacting Crystal of Light, Dark King, Doom Castle 4 counterparts) with global toggle + per-item reveal and zero spoiler leaks in CommandPalette or views.
- Hardened `firestore.rules` (`checked.size() <= 160`, `/users/{uid}/guides/ffmq`), parsed CSP gate in `scripts/postbuild.mjs`, SHA-pinned GitHub Actions CI/Pages deploy.
