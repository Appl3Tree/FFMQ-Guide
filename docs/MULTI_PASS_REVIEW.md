# Multi-Pass 6-Persona Production Review — `FFMQ-Guide`

Every review pass was executed independently (`FfmqReviewer6P` for Passes 1, 2, 3, 5, 6 and `FfmqSecurityReviewer` for Pass 4). Zero Critical findings across all 6 passes; every High, Medium, and Low finding logged below was remediated and re-verified.

## Pass 1 — Senior Full-Stack Developer (`FfmqReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | `"Story + Cutoffs"` (`guideMode === 'story'`) toggle on Hub was a no-op because all 16 stops are story-essential. | `WalkthroughView.tsx` | Filtered optional non-unique EXP/GP Battlefields out of inline stop pickups in `Story + Cutoffs` mode with an explicit count note while retaining all 5 unique-reward Battlefields, spells, gear, and missable cutoffs. |
| **Low** | Toggling `"Only Cutoffs & Key Items"` did not clear `pinnedStopId`. | `WalkthroughView.tsx` | Cleared `pinnedStopId(null)` in the filter checkbox `onChange` handler. |
| **Low** | `commitState` wrapped unchanged `prev` returns with a new `updatedAt`, defeating no-op bailouts in `setNotes` and `setLastVisitedStop`. | `src/hooks/useGuideProgress.ts` | Added `const updated = updater(prev); if (updated === prev) return prev;` before stamping `updatedAt` or pushing to storage/cloud. |

## Pass 2 — Principal UI/UX Designer (`FfmqReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | Dark-mode `.btn-primary` and `.tab-pill-active` (`#0284c7` / `#f8fafc`) yielded `3.91:1` rest / `3.55:1` hover contrast (< WCAG AA `4.5:1`). | `src/index.css` | Darkened `.dark` `--btn-primary-bg` and `--tab-active-bg` to `linear-gradient(135deg, #0369a1, #075985)` with `#ffffff` (`5.93:1`–`7.58:1` rest, `>= 5.28:1` hover). |
| **Medium** | Dashed progression connector in `FocusTowerWorldSchematic` crossed `"SPENCER’S"` header text at `x = 240`. | `src/components/svg/FocusTowerWorldSchematic.tsx` | Moved header to `y = 142`, routed dashed connector cleanly below at `y = 156`, shifted row-2 nodes to `y = 178`, and expanded `viewBox` to `0 0 960 272`. |
| **Low** | `.ffmq-topbar` used translucent `rgba` + `backdrop-blur-md`. | `src/index.css`, `src/App.tsx` | Made `--surface-topbar` fully opaque (`#f8f6ef` light / `#0d1221` dark) and removed `backdrop-blur-md`. |

## Pass 3 — Veteran FFMQ 100% Completionist & Fact-Checker (`FfmqReviewer6P` + Chrome QA)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | `EDITION_META['jp-pal'].mechanicsNote` rendered unredacted `Skullrus Rex` on `HubView` under `spoilerSafe: true`; `index.html` meta description named `Doom Castle`. | `guideMeta.ts`, `HubView.tsx`, `index.html` | Redacted `Skullrus Rex` with `[[SPOILER:...]]`, wrapped `HubView` note in `<SpoilerText>`, updated `index.html` meta description to `Focus Tower`. |
| **High** | `ArmorySpellsView` rendered `w.fieldAction` raw (`[[SPOILER:...]]` visible on Steel Sword) and `CodexView` rendered `'Doom Castle Counterpart'` raw under `spoilerSafe: true`. | `ArmorySpellsView.tsx`, `CodexView.tsx` | Wrapped `w.fieldAction` and `w.effects` in `<SpoilerText>` and aliased `'Doom Castle Counterpart'` to `'Endgame Counterpart'` when `spoilerSafe` is ON. Verified `0` leaks across all tabs in real Chrome QA. |

## Pass 4 — Application Security Engineer (`FfmqSecurityReviewer`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | `loadLocalState` fell back to `:guest` / legacy keys for signed-in accounts, risking cross-account local/cloud data bleed on shared browsers. | `src/lib/storage.ts` | Strictly isolated signed-in accounts to `[storageKeyForUid(uid)]` only (never falling through to `:guest`). |
| **Low** | `parseBackupJson` did not validate top-level `schemaVersion` on wrapped backups or require `schemaVersion === 2` / `guideSlug === 'ffmq'` on wrapped envelopes. | `src/lib/storage.ts` | Enforced strict `schemaVersion === 2` and `guideSlug === 'ffmq'` validation on both envelope and inner state. |
| **Low** | `scripts/postbuild.mjs` did not assert `directives.size === 10`, missed single-quoted/protocol-relative external asset URLs, and compared UTF-8 strings instead of raw `Buffer.equals`. | `scripts/postbuild.mjs` | Added exact `directives.size === 10` assertion, expanded remote URL regexes, and enforced `Buffer.equals` byte parity on `dist/404.html`. |
| **Low** | Dismissing `AuthSyncModal` mid-request left `busy = true` locked on reopen. | `src/components/ui/AuthSyncModal.tsx` | Reset `setBusy(false)` inside the `useEffect([open])` initialization. |
| **Info** | `resetProgress` lacked the `expectedUid` guard used by `setNotes`/`replaceState`. | `useGuideProgress.ts`, `NotesView.tsx` | Added `expectedUid` guard to `resetProgress` and passed `ownerUid` from `NotesView`. |

## Pass 5 — Performance Engineer (`FfmqReviewer6P`)
- **0 findings.** All 4 lazy data chunks (`battlefields-data`, `armory-spells-data`, `achievements-data`, `encyclopedia-reference`) and `firebase` verified `0 B` cold-load in both `dist/` and Chrome network traces.

## Pass 6 — QA & Accessibility Engineer (`FfmqReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | `AuthSyncModal` lacked keyboard `Tab`/`Shift+Tab` focus wrapping; modal traps missed clicks on non-focusable copy moving focus to `document.body`. | `AuthSyncModal.tsx`, `CommandPalette.tsx`, `SyncConflictModal.tsx` | Added keyboard-only `Tab`/`Shift+Tab` wrapping (preserving full password-manager popup safety!) and `!dialogRef.current.contains(document.activeElement)` recovery across all 3 modals. |
| **Medium** | `CommandPalette` `ArrowDown`/`ArrowUp` did not scroll highlighted option into view; modal lacked `overflow-y-auto` / `dvh` sizing on mobile landscape / virtual keyboard. | `src/components/ui/CommandPalette.tsx` | Added `scrollIntoView({ block: 'nearest' })` effect and `flex max-h-[calc(100dvh-1.5rem)] flex-col` + `min-h-0 flex-1 overflow-y-auto` responsive layout. |
| **Low** | Offline Boss Codex `"Click to retry."` copy was a non-interactive `<p>`. | `src/components/views/WalkthroughView.tsx` | Replaced with an interactive `<button type="button" onClick={() => void ensureBestiaryLoaded()}>`. |

---

## T2-08 Deepening Independent Review (`FFMQReviewer` + `FFMQSecurityReviewer-2`)

Independent read-only review of the complete 81-enemy SNES Bestiary expansion and Stops 1–16 brown-box deepening. `FFMQSecurityReviewer-2` returned **PASS (0 Critical, 0 High, 0 Medium, 0 Low)** across all changed files, `firestore.rules`, CSP, `postbuild.mjs`, storage/sync sanitization, and CI workflow permissions. `FFMQReviewer` reported **0 Critical, 2 High, 4 Medium, and 3 Low** findings—every single one was remediated and re-verified before final QA:

| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | `mon-19` (`Skeleton`) listed `Bone Dungeon, Volcano`, contradicting Volcano's `Red Bone` encounters. | `src/data/encyclopediaData.ts`, `tests/bestiary.test.ts` | Scoped `mon-19` location strictly to `'Bone Dungeon'` and added a unit test assertion. |
| **High** | `docs/CONTENT_VERIFICATION.md` retained older Cerberus `Petri-touch`, Jinn `Beam`/no-Blind, and `"17 Bosses"` text contradicting the ROM-verified `T2-08` updates. | `docs/CONTENT_VERIFICATION.md` | Reconciled §1, §4, §5.2, Unknown/Unverified, and YouTube verification rows with ROM `BattleSimulator.cs`, `enemies.csv`, `rooms.yaml`, `Spanettone #79148`, and `Vorxu`. |
| **Medium** | `mon-56` (`Gargoyle`) suggested unavailable `"Phoebe’s Bow of Grace"` and `boss-01` (`Behemoth`) suggested unavailable `"Cure Potion"` on Hill of Destiny. | `src/data/encyclopediaData.ts` | Updated `Gargoyle` tactics to `Kaeli’s Giant’s Axe, or Reuben’s Morning Star` and `Behemoth` tactics to solo sword + `Retry`. |
| **Medium** | Stops 3 & 12 omitted `Mad Plant`/`Poison Toad` and `Mummy`/`Specter` from `inlineEnemies`; `Exit` guidance on `Skullrus Rex` vs. `Stone Golem` was asymmetric. | `src/data/walkthroughData.ts`, `src/data/encyclopediaData.ts` | Added missing regular enemies to Stops 3 & 12 and documented `Exit (0 EXP/GP)` consistently for both bosses. |
| **Medium** | Spoiler-safe aliases differed between `WalkthroughView.tsx` (`Rematch Fiend`) and `encyclopediaData.ts` (`Trial Counterpart`); `searchIndex.ts` used `'Upper Tower Trial Boss'` while `CodexView.tsx` used `'Endgame Counterpart'`. | `WalkthroughView.tsx`, `CodexView.tsx`, `searchIndex.ts` | Unified `BOSS_SPOILER_ALIASES` to `Trial Counterpart` and unified spoiler-safe category to `'Endgame Counterpart'` across views and search. |
| **Medium** | 10–14 inline enemy chips on Stops 5/12/15 needed Boss visual distinction, `Collapse all`, `py-1.5` tap targets, `aria-hidden` triangles, `aria-controls`, `role="group"`, and `role="status"` loading region. | `src/components/views/WalkthroughView.tsx` | Added `BOSS_ENEMY_NAMES` subtle Boss tag, `Collapse all (N)` button when `>= 2` cards are open, `aria-controls` / panel `id` wiring, `aria-hidden="true"` on `▲`/`▼`, `role="group"`, and `role="status" aria-live="polite"`. |
| **Low** | `CodexView.tsx` empty state lacked `role="status"` + reset button; sub-tab and walkthrough region filter strips lacked `role="group"`. | `CodexView.tsx`, `WalkthroughView.tsx` | Added `role="status" aria-live="polite"` + `"Show All 81 Enemies"` reset button and `role="group"` + `aria-label` on both filter strips. |
| **Low** | `CodexView.tsx` ran `resolveSpoilerString` regexes across all 81 entries on every keystroke. | `src/components/views/CodexView.tsx` | Precomputed `searchableByIndex` via `useMemo(..., [spoilerSafe])`. |
| **Low** | Residual `AoE` acronym in Stop 6, stale `"Bosses"` loading label in `CommandPalette.tsx`, and missing static-import / reference-note test guards. | `walkthroughData.ts`, `CommandPalette.tsx`, `audit-search.mjs`, `bestiary.test.ts` | Replaced `AoE` with plain English, updated `CommandPalette.tsx` to `Bestiary…`, added `App.tsx`/`WalkthroughView.tsx` lazy-chunk checks to `audit-search.mjs`, and extended `bestiary.test.ts` spoiler/jargon checks to `DARK_KING_OVERFLOW_GUIDE` and `VERSION_DIFFS`. |
