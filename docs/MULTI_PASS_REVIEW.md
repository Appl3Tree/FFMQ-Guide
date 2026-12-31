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
