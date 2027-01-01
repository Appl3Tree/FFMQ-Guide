import { useEffect, useMemo, useState } from 'react';
import { REGION_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { BossBestiaryEntry, EditionMode, GuideMode, RegionId } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  activeRegionFilter: RegionId | 'all';
  showOnlyMissablesAndKey: boolean;
  onSetRegionFilter: (r: RegionId | 'all') => void;
  onSetShowOnlyMissablesAndKey: (v: boolean) => void;
  onVisitStop: (stopId: string) => void;
  onSetGuideMode?: (mode: GuideMode) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const UNIQUE_BATTLEFIELD_IDS = new Set(['bf-02', 'bf-06', 'bf-10', 'bf-13', 'bf-16']);

const BOSS_SPOILER_ALIASES: Record<string, string> = {
  'Skullrus Rex': 'Earth Trial Counterpart (B2F)',
  'Stone Golem': 'Ice Trial Counterpart (4F)',
  'Twinhead Wyvern': 'Fire Trial Counterpart (5F)',
  Zuh: 'Wind Trial Counterpart (6F)',
  'Dark King': 'Final Boss (4 Forms)',
};

const BOSS_ENEMY_NAMES = new Set([
  'Behemoth',
  'Minotaur',
  'Flamerus Rex',
  'Squidite',
  'Snow Crab',
  'Ice Golem',
  'Jinn',
  'Medusa',
  'Dualhead Hydra',
  'Gidrah',
  'Dullahan',
  'Pazuzu',
  'Skullrus Rex',
  'Stone Golem',
  'Twinhead Wyvern',
  'Zuh',
  'Dark King',
]);

export function WalkthroughView({
  checked,
  onToggle,
  editionMode,
  guideMode,
  spoilerSafe,
  activeRegionFilter,
  showOnlyMissablesAndKey,
  onSetRegionFilter,
  onSetShowOnlyMissablesAndKey,
  onVisitStop,
  onSetGuideMode,
  focusRequest,
  onClearFocus,
}: WalkthroughViewProps) {
  const [expandedEnemies, setExpandedEnemies] = useState<Record<string, boolean>>({});
  const [bestiaryMap, setBestiaryMap] = useState<Record<string, BossBestiaryEntry> | null>(null);
  const [loadingBestiary, setLoadingBestiary] = useState(false);
  const [bestiaryError, setBestiaryError] = useState(false);
  const [pinnedStopId, setPinnedStopId] = useState<string | null>(null);

  const ensureBestiaryLoaded = async () => {
    if (bestiaryMap || loadingBestiary) return;
    setLoadingBestiary(true);
    setBestiaryError(false);
    try {
      const mod = await import('../../data/encyclopediaData');
      const map: Record<string, BossBestiaryEntry> = {};
      for (const entry of mod.BESTIARY_ENTRIES) {
        map[entry.name] = entry;
      }
      setBestiaryMap(map);
    } catch {
      setBestiaryError(true);
    } finally {
      setLoadingBestiary(false);
    }
  };

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (targetId.startsWith('core-region-')) {
      const reg = targetId.replace('core-region-', '') as RegionId;
      if (REGION_META.some((r) => r.id === reg)) {
        setPinnedStopId(null);
        onSetRegionFilter(reg);
        if (showOnlyMissablesAndKey) onSetShowOnlyMissablesAndKey(false);
        onClearFocus?.();
        return;
      }
    }
    const matchingStop = WALKTHROUGH_STOPS.find(
      (s) => s.id === targetId || s.pickups.some((p) => p.id === targetId),
    );
    if (matchingStop) {
      setPinnedStopId(matchingStop.id);
      if (activeRegionFilter !== 'all' && activeRegionFilter !== matchingStop.regionId) {
        onSetRegionFilter('all');
      }
      if (showOnlyMissablesAndKey) onSetShowOnlyMissablesAndKey(false);
    }
    const timer = window.setTimeout(() => {
      const el =
        document.getElementById(targetId) ?? document.getElementById(`wt-pk-${targetId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [
    focusRequest,
    activeRegionFilter,
    showOnlyMissablesAndKey,
    onSetRegionFilter,
    onSetShowOnlyMissablesAndKey,
    onClearFocus,
  ]);

  const visibleStops = useMemo(() => {
    return WALKTHROUGH_STOPS.filter((stop) => {
      if (pinnedStopId && stop.id === pinnedStopId) return true;
      if (activeRegionFilter !== 'all' && stop.regionId !== activeRegionFilter) return false;
      if (guideMode === 'story' && !stop.storyModeEssential) return false;
      if (
        showOnlyMissablesAndKey &&
        !stop.cutoffWarning &&
        !stop.pickups.some((p) => p.missable || p.category === 'key-item')
      ) {
        return false;
      }
      return true;
    });
  }, [activeRegionFilter, guideMode, showOnlyMissablesAndKey, pinnedStopId]);

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crystal)]">
              Complete SNES 100% Step-by-Step Route
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              4-Region &amp; Focus Tower Walkthrough ({visibleStops.length} Stops)
            </h1>
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]">
            <input
              type="checkbox"
              checked={showOnlyMissablesAndKey}
              onChange={(e) => {
                setPinnedStopId(null);
                onSetShowOnlyMissablesAndKey(e.target.checked);
              }}
              className="h-4 w-4 accent-[var(--accent-crystal)]"
            />
            Only Cutoffs &amp; Key Items
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter walkthrough by region">
          <button
            type="button"
            aria-pressed={activeRegionFilter === 'all'}
            onClick={() => {
              setPinnedStopId(null);
              onSetRegionFilter('all');
            }}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
              activeRegionFilter === 'all'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            All
          </button>
          {REGION_META.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={activeRegionFilter === r.id}
              onClick={() => {
                setPinnedStopId(null);
                onSetRegionFilter(r.id);
              }}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                activeRegionFilter === r.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {r.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {visibleStops.length === 0 && (
        <div className="ffmq-callout-fire rounded-2xl p-6 text-center text-sm text-[var(--ink-primary)]">
          <p className="font-display text-base font-bold">
            No stops match your current filter.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {guideMode === 'story' && onSetGuideMode && (
              <button
                type="button"
                onClick={() => onSetGuideMode('completionist')}
                className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Switch to True 100% Atlas
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPinnedStopId(null);
                onSetRegionFilter('all');
                onSetShowOnlyMissablesAndKey(false);
              }}
              className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Show All 16 Stops
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = checked[stop.id] === true;
          const displayTitle = spoilerSafe && stop.spoilerTitle ? stop.spoilerTitle : stop.title;
          const edNote =
            editionMode === 'snes-us' ? stop.versionDelta?.snesUs : stop.versionDelta?.jpPal;

          return (
            <article
              key={stop.id}
              id={stop.id}
              className={`ffmq-card rounded-2xl p-5 transition ${
                isDone ? 'border-[var(--accent-earth)]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                  <input
                    type="checkbox"
                    id={`chk-${stop.id}`}
                    checked={isDone}
                    onChange={() => {
                      onVisitStop(stop.id);
                      onToggle(stop.id);
                    }}
                    aria-label={`Mark ${resolveSpoilerString(displayTitle, spoilerSafe)} complete`}
                    className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
                  />
                </label>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-crystal)]">
                      STOP {stop.order} · {stop.regionLabel}
                    </span>
                    {stop.partnerLabel && (
                      <span className="ffmq-badge-earth rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold">
                        Partner: {stop.partnerLabel}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                  </h2>
                </div>
              </div>

              {stop.cutoffWarning && (
                <div className="ffmq-callout-danger mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-danger)]">
                    Before you go:{' '}
                  </strong>
                  <SpoilerText text={stop.cutoffWarning} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {edNote && (
                <div className="ffmq-callout-crystal mt-3 rounded-xl px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
                  <strong className="font-mono uppercase text-[var(--accent-crystal)]">
                    {editionMode === 'snes-us' ? 'US SNES Note: ' : 'JP / PAL Note: '}
                  </strong>
                  <SpoilerText text={edNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--ink-primary)]">
                {stop.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>

              {(() => {
                const displayPickups =
                  guideMode === 'story'
                    ? stop.pickups.filter(
                        (p) => p.category !== 'battlefield' || UNIQUE_BATTLEFIELD_IDS.has(p.id),
                      )
                    : stop.pickups;
                const hiddenOptionalCount = stop.pickups.length - displayPickups.length;
                if (displayPickups.length === 0 && hiddenOptionalCount === 0) return null;
                return (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-fire)]">
                      Check Off Here ({displayPickups.filter((p) => checked[p.id]).length}/{displayPickups.length})
                    </p>
                    {hiddenOptionalCount > 0 && (
                      <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                        {hiddenOptionalCount} optional EXP/GP battlefield{hiddenOptionalCount > 1 ? 's' : ''} hidden in Story + Cutoffs
                      </span>
                    )}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {displayPickups.map((pickup) => (
                      <div
                        key={pickup.id}
                        id={`wt-pk-${pickup.id}`}
                        className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-xs transition hover:border-[var(--accent-crystal)]"
                      >
                        <label className="-m-1.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                          <input
                            id={`chk-${stop.id}-${pickup.id}`}
                            type="checkbox"
                            checked={checked[pickup.id] === true}
                            onChange={() => {
                              onVisitStop(stop.id);
                              onToggle(pickup.id);
                            }}
                            aria-label={`Mark ${resolveSpoilerString(pickup.name, spoilerSafe)} collected`}
                            className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
                          />
                        </label>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[var(--ink-primary)]">
                              <SpoilerText text={pickup.name} spoilerSafe={spoilerSafe} />
                            </span>
                            {pickup.missable && (
                              <span className="ffmq-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                                MISSABLE
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                            <SpoilerText text={pickup.location} spoilerSafe={spoilerSafe} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                );
              })()}

              {stop.boss && (
                <div className="ffmq-callout-fire mt-4 rounded-xl p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    ⚔ Boss Guide:{' '}
                    {spoilerSafe && stop.boss.spoilerAlias ? (
                      <SpoilerText
                        text={`[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]`}
                        spoilerSafe={spoilerSafe}
                      />
                    ) : (
                      stop.boss.name
                    )}{' '}
                    <span className="font-mono text-[11px] font-normal text-[var(--accent-fire)]">
                      ({stop.boss.hp}{stop.boss.partner && ` · Partner: ${stop.boss.partner}`})
                    </span>
                  </h3>
                  <div className="mt-2 grid gap-2 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Weakness:</strong>{' '}
                      <SpoilerText text={stop.boss.weakness} spoilerSafe={spoilerSafe} />
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Status Threats:</strong>{' '}
                      <SpoilerText text={stop.boss.statusThreats} spoilerSafe={spoilerSafe} />
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {stop.boss.strategy.map((line, i) => (
                      <li key={i}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {stop.inlineEnemies.length > 0 && (() => {
                const openEnemies = stop.inlineEnemies.filter(
                  (enemyName) => expandedEnemies[`${stop.id}::${enemyName}`],
                );
                return (
                  <div className="mt-4">
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        Enemies in This Stop (HP, Weaknesses &amp; Tactics)
                      </p>
                      {openEnemies.length >= 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedEnemies((prev) => {
                              const next = { ...prev };
                              for (const name of openEnemies) {
                                delete next[`${stop.id}::${name}`];
                              }
                              return next;
                            })
                          }
                          className="font-mono text-[11px] font-semibold text-[var(--accent-crystal)] underline-offset-2 hover:underline"
                        >
                          Collapse all ({openEnemies.length})
                        </button>
                      )}
                    </div>
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label={`Enemies in Stop ${stop.order}`}
                    >
                      {stop.inlineEnemies.map((enemyName, idx) => {
                        const key = `${stop.id}::${enemyName}`;
                        const panelId = `inline-enemy-${stop.id}-${idx}`;
                        const isOpen = Boolean(expandedEnemies[key]);
                        const isBoss = BOSS_ENEMY_NAMES.has(enemyName);
                        const btnLabel =
                          spoilerSafe && BOSS_SPOILER_ALIASES[enemyName]
                            ? BOSS_SPOILER_ALIASES[enemyName]
                            : enemyName;
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => {
                              void ensureBestiaryLoaded();
                              setExpandedEnemies((prev) => ({ ...prev, [key]: !prev[key] }));
                            }}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                              isOpen
                                ? 'ffmq-badge-crystal'
                                : isBoss
                                  ? 'border border-[var(--accent-fire)]/50 bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-fire)]'
                                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {isBoss && (
                              <span className="mr-1 font-mono text-[10px] uppercase text-[var(--accent-fire)]">
                                Boss
                              </span>
                            )}
                            {btnLabel}{' '}
                            <span aria-hidden="true">{isOpen ? '▲' : '▼'}</span>
                          </button>
                        );
                      })}
                    </div>

                    {stop.inlineEnemies.map((enemyName, idx) => {
                      if (!expandedEnemies[`${stop.id}::${enemyName}`]) return null;
                      const panelId = `inline-enemy-${stop.id}-${idx}`;
                      const entry = bestiaryMap?.[enemyName];
                      const fallbackAlias =
                        spoilerSafe && BOSS_SPOILER_ALIASES[enemyName]
                          ? BOSS_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      const safeName =
                        entry && spoilerSafe && entry.spoilerAlias
                          ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                          : entry?.name ?? fallbackAlias;
                      return (
                        <div
                          key={`card-${stop.id}-${enemyName}`}
                          id={panelId}
                          className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          {!entry ? (
                            bestiaryError ? (
                              <button
                                type="button"
                                onClick={() => void ensureBestiaryLoaded()}
                                className="text-left font-semibold text-[var(--accent-danger)] underline"
                              >
                                Could not load enemy info. Click to try again.
                              </button>
                            ) : (
                              <p
                                role="status"
                                aria-live="polite"
                                className="text-[var(--ink-muted)]"
                              >
                                {loadingBestiary ? 'Loading enemy info…' : `No entry for ${fallbackAlias}.`}
                              </p>
                            )
                          ) : (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[var(--ink-primary)]">
                                  <SpoilerText text={safeName} spoilerSafe={spoilerSafe} /> — {entry.hp}
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-fire)]">
                                  {entry.expAndGp}
                                </span>
                              </div>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Weakness:</strong> {entry.weakness} ·{' '}
                                <strong className="text-[var(--ink-primary)]">Immunities:</strong> {entry.immunities}
                              </p>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Status Threats:</strong>{' '}
                                <SpoilerText text={entry.statusThreats} spoilerSafe={spoilerSafe} />
                              </p>
                              <p className="text-[var(--ink-primary)]">
                                <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </article>
          );
        })}
      </div>
    </div>
  );
}
