import { useEffect, useMemo, useState } from 'react';
import {
  BESTIARY_ENTRIES,
  DARK_KING_OVERFLOW_GUIDE,
  VERSION_DIFFS,
} from '../../data/encyclopediaData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import { DarkKingOverflowSchematic } from '../svg/DarkKingOverflowSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexSubTab = 'bosses' | 'overflow' | 'versions';
type BestiaryFilter = 'all' | 'bosses' | 'monsters';

export function CodexView({
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [subTab, setSubTab] = useState<CodexSubTab>('bosses');
  const [bestiaryFilter, setBestiaryFilter] = useState<BestiaryFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (id === 'dark-king-overflow') setSubTab('overflow');
    else if (VERSION_DIFFS.some((v) => v.id === id)) setSubTab('versions');
    else {
      setSubTab('bosses');
      setBestiaryFilter('all');
    }
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const totalBosses = useMemo(
    () => BESTIARY_ENTRIES.filter((b) => b.category !== 'Regular Monster').length,
    [],
  );
  const totalMonsters = BESTIARY_ENTRIES.length - totalBosses;

  const searchableByIndex = useMemo(
    () =>
      BESTIARY_ENTRIES.map((b) => {
        const visibleName = spoilerSafe && b.spoilerAlias ? b.spoilerAlias : b.name;
        const visibleCategory =
          spoilerSafe && b.category === 'Doom Castle Counterpart'
            ? 'Endgame Counterpart'
            : b.category;
        return resolveSpoilerString(
          `${visibleName} ${visibleCategory} ${b.location} ${b.weakness} ${b.immunities} ${b.statusThreats} ${b.tactics}`,
          spoilerSafe,
        ).toLowerCase();
      }),
    [spoilerSafe],
  );

  const q = query.trim().toLowerCase();
  const filteredEntries = useMemo(
    () =>
      BESTIARY_ENTRIES.filter((b, idx) => {
        if (bestiaryFilter === 'bosses' && b.category === 'Regular Monster') return false;
        if (bestiaryFilter === 'monsters' && b.category !== 'Regular Monster') return false;
        if (!q) return true;
        return searchableByIndex[idx].includes(q);
      }),
    [bestiaryFilter, q, searchableByIndex],
  );

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
          Complete {BESTIARY_ENTRIES.length}-Enemy Bestiary · Cure Overflow Trick · US / JP / PAL / Virtual Console
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Enemy Bestiary, Cure Overflow &amp; Version Reference
        </h1>

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Bestiary sections">
          {(
            [
              ['bosses', `Bestiary (${filteredEntries.length} / ${BESTIARY_ENTRIES.length})`],
              ['overflow', 'Cure Overflow & Life Bug'],
              ['versions', `Version Differences (${VERSION_DIFFS.length})`],
            ] as [CodexSubTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={subTab === id}
              onClick={() => setSubTab(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                subTab === id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {subTab === 'bosses' && (
          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter enemy type">
              {(
                [
                  ['all', `All Enemies (${BESTIARY_ENTRIES.length})`],
                  ['bosses', `Bosses (${totalBosses})`],
                  ['monsters', `Regular Monsters (${totalMonsters})`],
                ] as [BestiaryFilter, string][]
              ).map(([filterId, label]) => (
                <button
                  key={filterId}
                  type="button"
                  aria-pressed={bestiaryFilter === filterId}
                  onClick={() => setBestiaryFilter(filterId)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    bestiaryFilter === filterId
                      ? 'ffmq-badge-crystal'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter all 81 enemies by name, area, weakness, or status threat…"
              aria-label="Filter enemy bestiary"
              className="ffmq-input w-full rounded-xl px-3.5 py-2 text-xs"
            />
          </div>
        )}
      </div>

      {subTab === 'bosses' && filteredEntries.length === 0 && (
        <div
          role="status"
          aria-live="polite"
          className="ffmq-card rounded-2xl p-5 text-center text-xs text-[var(--ink-secondary)]"
        >
          <p>
            No enemies match &ldquo;{query}&rdquo;. Try another name, area, or weakness, or switch the filter back to All Enemies.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setBestiaryFilter('all');
            }}
            className="btn-secondary mt-3 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
          >
            Show All {BESTIARY_ENTRIES.length} Enemies
          </button>
        </div>
      )}

      {subTab === 'bosses' && filteredEntries.length > 0 && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredEntries.map((b) => {
            const safeName =
              spoilerSafe && b.spoilerAlias
                ? `[[SPOILER:${b.spoilerAlias}|${b.name}]]`
                : b.name;
            return (
              <article key={b.id} id={b.id} className="ffmq-card rounded-2xl p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                  </h2>
                  <span className="ffmq-badge-fire rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {b.hp} · {b.expAndGp}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-crystal)]">
                  {spoilerSafe && b.category === 'Doom Castle Counterpart'
                    ? 'Endgame Counterpart'
                    : b.category}{' '}
                  · <SpoilerText text={b.location} spoilerSafe={spoilerSafe} />
                </p>
                <p className="mt-1.5 text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Weakness:</strong> {b.weakness} ·{' '}
                  <strong className="text-[var(--ink-primary)]">Immunities:</strong> {b.immunities}
                </p>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Status Threats:</strong>{' '}
                  <SpoilerText text={b.statusThreats} spoilerSafe={spoilerSafe} />
                </p>
                <p className="mt-1 text-[var(--ink-primary)]">
                  <SpoilerText text={b.tactics} spoilerSafe={spoilerSafe} />
                </p>
              </article>
            );
          })}
        </div>
      )}

      {subTab === 'overflow' && (
        <div id="dark-king-overflow" className="space-y-4">
          <DarkKingOverflowSchematic spoilerSafe={spoilerSafe} />
          <div className="ffmq-card rounded-2xl p-5 text-xs">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Step-by-Step 16-Bit Cure Overflow Breakdown
            </h2>
            <p className="mt-2 rounded-xl bg-[var(--surface-elevated)] px-3 py-2 font-mono text-[11px] font-bold text-[var(--accent-crystal)]">
              {DARK_KING_OVERFLOW_GUIDE.formula}
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[var(--ink-primary)]">
              {DARK_KING_OVERFLOW_GUIDE.steps.map((line, idx) => (
                <li key={idx}>
                  <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                </li>
              ))}
            </ol>
            <p className="ffmq-callout-fire mt-3 rounded-xl p-3 text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Phoebe’s Lv. 34 Cure Note:</strong>{' '}
              <SpoilerText text={DARK_KING_OVERFLOW_GUIDE.phoebeNote} spoilerSafe={spoilerSafe} />
            </p>
            <p className="ffmq-callout-danger mt-2 rounded-xl p-3 text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Life Spell Note:</strong>{' '}
              <SpoilerText text={DARK_KING_OVERFLOW_GUIDE.lifeSpellCorrection} spoilerSafe={spoilerSafe} />
            </p>
          </div>
        </div>
      )}

      {subTab === 'versions' && (
        <div className="grid gap-3 md:grid-cols-2">
          {VERSION_DIFFS.map((v) => (
            <article key={v.id} id={v.id} className="ffmq-card rounded-2xl p-4 text-xs">
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                {v.edition}
              </h2>
              <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-crystal)]">
                {v.release}
              </p>
              <p className="mt-2 leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={v.keyDifferences} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
