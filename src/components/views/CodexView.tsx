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

export function CodexView({
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [subTab, setSubTab] = useState<CodexSubTab>('bosses');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (id === 'dark-king-overflow') setSubTab('overflow');
    else if (VERSION_DIFFS.some((v) => v.id === id)) setSubTab('versions');
    else setSubTab('bosses');
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const q = query.trim().toLowerCase();
  const filteredBosses = useMemo(
    () =>
      BESTIARY_ENTRIES.filter((b) => {
        if (!q) return true;
        const visibleName = spoilerSafe && b.spoilerAlias ? b.spoilerAlias : b.name;
        const searchable = resolveSpoilerString(
          `${visibleName} ${b.location} ${b.weakness} ${b.immunities} ${b.statusThreats} ${b.tactics}`,
          spoilerSafe,
        ).toLowerCase();
        return searchable.includes(q);
      }),
    [q, spoilerSafe],
  );

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
          All 17 Bosses (ROM-Verified Stats) · 16-Bit Cure Overflow Math · US v1.0 / v1.1 / JP / PAL / VC
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Boss Bestiary, Overflow Glitch &amp; Version Reference
        </h1>

        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ['bosses', `17 Boss Dossiers (${filteredBosses.length})`],
              ['overflow', '16-Bit Cure Overflow & Life Bug'],
              ['versions', `Version & Regional Diffs (${VERSION_DIFFS.length})`],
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
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter bosses by name, location, weakness, or status threat…"
            aria-label="Filter boss bestiary"
            className="ffmq-input mt-3 w-full rounded-xl px-3.5 py-2 text-xs"
          />
        )}
      </div>

      {subTab === 'bosses' && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredBosses.map((b) => {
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
              Step-by-Step 16-Bit Unsigned Overflow Breakdown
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
              <strong className="text-[var(--ink-primary)]">Life Spell Fact-Check:</strong>{' '}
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
                {v.releaseAndRom}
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
