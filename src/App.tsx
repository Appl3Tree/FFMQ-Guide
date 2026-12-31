import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { HubView } from './components/views/HubView';
import { NotesView } from './components/views/NotesView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { CRYSTAL_GATES, EDITION_META, NAV_TABS } from './data/guideMeta';
import { TRACKABLE_ITEMS } from './data/trackables';
import { useGuideProgress } from './hooks/useGuideProgress';
import { isFirebaseConfigured } from './lib/firebase';
import { computeProgressSnapshot, evaluateCrystalGates } from './lib/progressAndGate';
import type { NavTabId, RegionId } from './types/guide';

const BattlefieldsView = lazy(() =>
  import('./components/views/BattlefieldsView').then((m) => ({ default: m.BattlefieldsView })),
);
const ArmorySpellsView = lazy(() =>
  import('./components/views/ArmorySpellsView').then((m) => ({ default: m.ArmorySpellsView })),
);
const CompanionsView = lazy(() =>
  import('./components/views/CompanionsView').then((m) => ({ default: m.CompanionsView })),
);
const CodexView = lazy(() =>
  import('./components/views/CodexView').then((m) => ({ default: m.CodexView })),
);
const AchievementsView = lazy(() =>
  import('./components/views/AchievementsView').then((m) => ({ default: m.AchievementsView })),
);

function ViewFallback() {
  return (
    <div className="ffmq-card rounded-2xl p-8 text-center text-sm text-[var(--ink-secondary)]">
      Loading Crystal Atlas module…
    </div>
  );
}

export function App() {
  const {
    state,
    companion,
    user,
    syncStatus,
    syncError,
    conflict,
    allowedIds,
    toggleItem,
    toggleTheme,
    setEditionMode,
    setGuideMode,
    setSpoilerSafe,
    setNotes,
    setLastVisitedStop,
    replaceState,
    resetProgress,
    resolveConflict,
    setActiveTab,
    setActiveRegionFilter,
    setShowOnlyMissablesAndKey,
  } = useGuideProgress();
  const firebaseEnabled = isFirebaseConfigured;

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [focusRequest, setFocusRequest] = useState<{ id: string; seq: number } | null>(null);
  const focusSeqRef = useRef(0);

  const { theme, editionMode, guideMode, spoilerSafe } = state.preferences;

  const progress = useMemo(
    () => computeProgressSnapshot(TRACKABLE_ITEMS, state.checked),
    [state.checked],
  );
  const gates = useMemo(
    () => evaluateCrystalGates(state.checked, CRYSTAL_GATES),
    [state.checked],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleClearFocus = useCallback(() => {
    setFocusRequest(null);
  }, []);

  const handleNavigate = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setActiveTab(tab);
      if (targetId) {
        focusSeqRef.current += 1;
        setFocusRequest({ id: targetId, seq: focusSeqRef.current });
      } else {
        setFocusRequest(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [setActiveTab],
  );

  const handleJumpToRegion = useCallback(
    (r: RegionId) => {
      setActiveRegionFilter(r);
      setShowOnlyMissablesAndKey(false);
      setActiveTab('walkthrough');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveRegionFilter, setShowOnlyMissablesAndKey, setActiveTab],
  );

  const syncLabel = !firebaseEnabled
    ? 'Local'
    : user
      ? syncStatus === 'syncing'
        ? 'Syncing…'
        : syncStatus === 'conflict'
          ? 'Conflict'
          : syncStatus === 'error'
            ? 'Sync Error'
            : 'Synced'
      : 'Sign In';

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="ffmq-skip-link sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:px-3 focus:py-1.5 focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <header className="ffmq-topbar sticky top-0 z-30 border-b border-[var(--border-subtle)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              rel="noopener noreferrer"
              className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--ink-secondary)] transition hover:border-[var(--accent-crystal)] hover:text-[var(--ink-primary)] sm:inline-block"
            >
              ← FF Hub
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('hub')}
              className="flex min-w-0 items-center gap-2 text-left"
            >
              <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
                <rect width="64" height="64" rx="14" fill="var(--surface-card)" stroke="var(--accent-fire)" strokeWidth="2.5" />
                <polygon points="32,8 39,24 32,56 25,24" fill="var(--accent-crystal)" fillOpacity="0.25" stroke="var(--accent-fire)" strokeWidth="2" />
                <circle cx="16" cy="22" r="5" fill="#22c55e" />
                <circle cx="48" cy="22" r="5" fill="#38bdf8" />
                <circle cx="16" cy="42" r="5" fill="#f97316" />
                <circle cx="48" cy="42" r="5" fill="#c084fc" />
              </svg>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold leading-tight text-[var(--ink-primary)] sm:text-base">
                  FF Mystic Quest
                </p>
                <p className="truncate font-mono text-[10px] text-[var(--accent-crystal)]">
                  {EDITION_META[editionMode].shortLabel} · {progress.percent}% ({progress.completed}/{progress.total})
                </p>
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open global search (Ctrl+K)"
              className="btn-secondary flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold"
            >
              <span>Search</span>
              <kbd className="hidden rounded bg-[var(--surface-card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => setSpoilerSafe(!spoilerSafe)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                spoilerSafe ? 'ffmq-badge-earth' : 'ffmq-badge-danger'
              }`}
              title="Toggle Spoiler-Safe Mode"
            >
              {spoilerSafe ? 'Spoilers: Safe' : 'Spoilers: Open'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="btn-secondary rounded-xl px-2.5 py-1.5 text-xs font-semibold"
            >
              {theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </button>

            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                user ? 'ffmq-badge-earth' : 'btn-secondary'
              }`}
            >
              {syncLabel}
            </button>
          </div>
        </div>

      </header>

      <div className="ffmq-topbar border-b border-[var(--border-subtle)]">
        <nav
          aria-label="Primary guide sections"
          className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-5"
        >
          {NAV_TABS.map((tab) => {
            const active = companion.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavigate(tab.id)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'tab-pill-active'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-3 py-6 sm:px-5">
        {companion.activeTab === 'hub' && (
          <HubView
            progress={progress}
            gates={gates}
            editionMode={editionMode}
            guideMode={guideMode}
            spoilerSafe={spoilerSafe}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetEdition={setEditionMode}
            onSetGuideMode={setGuideMode}
            onNavigate={handleNavigate}
            onJumpToRegion={handleJumpToRegion}
          />
        )}

        {companion.activeTab === 'walkthrough' && (
          <WalkthroughView
            checked={state.checked}
            onToggle={toggleItem}
            editionMode={editionMode}
            guideMode={guideMode}
            spoilerSafe={spoilerSafe}
            activeRegionFilter={companion.activeRegionFilter}
            showOnlyMissablesAndKey={companion.showOnlyMissablesAndKey}
            onSetRegionFilter={setActiveRegionFilter}
            onSetShowOnlyMissablesAndKey={setShowOnlyMissablesAndKey}
            onVisitStop={setLastVisitedStop}
            onSetGuideMode={setGuideMode}
            focusRequest={focusRequest}
            onClearFocus={handleClearFocus}
          />
        )}

        {companion.activeTab === 'battlefields' && (
          <Suspense fallback={<ViewFallback />}>
            <BattlefieldsView
              checked={state.checked}
              onToggle={toggleItem}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'armory-spells' && (
          <Suspense fallback={<ViewFallback />}>
            <ArmorySpellsView
              checked={state.checked}
              onToggle={toggleItem}
              editionMode={editionMode}
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'companions' && (
          <Suspense fallback={<ViewFallback />}>
            <CompanionsView
              checked={state.checked}
              onToggle={toggleItem}
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'codex' && (
          <Suspense fallback={<ViewFallback />}>
            <CodexView
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'achievements' && (
          <Suspense fallback={<ViewFallback />}>
            <AchievementsView
              checked={state.checked}
              onToggle={toggleItem}
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'notes' && (
          <NotesView
            state={state}
            ownerUid={user?.uid ?? null}
            allowedIds={allowedIds}
            onUpdateNotes={setNotes}
            onReplaceState={replaceState}
            onResetProgress={resetProgress}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}
      </main>

      <footer className="ffmq-topbar mt-10 border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--ink-muted)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4">
          <span>Final Fantasy Mystic Quest 100% Crystal Atlas — US SNES, JP &amp; PAL</span>
          <a
            href="https://appl3tree.github.io/FF-Guides/"
            rel="noopener noreferrer"
            className="font-mono text-[var(--accent-crystal)] hover:underline"
          >
            Back to Final Fantasy Guides Hub ↗
          </a>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        editionMode={editionMode}
        spoilerSafe={spoilerSafe}
      />

      <AuthSyncModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        user={user}
        syncStatus={syncStatus}
        syncError={syncError}
      />

      {conflict && (
        <SyncConflictModal
          conflict={conflict}
          spoilerSafe={spoilerSafe}
          onResolve={resolveConflict}
        />
      )}
    </div>
  );
}
