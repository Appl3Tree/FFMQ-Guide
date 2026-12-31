import { useEffect } from 'react';
import { COMPANION_STINTS, KEY_ITEMS } from '../../data/companionsData';
import { CompanionAndFieldToolsSchematic } from '../svg/CompanionAndFieldToolsSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface CompanionsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function CompanionsView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CompanionsViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const keyDone = KEY_ITEMS.filter((k) => checked[k.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-earth)]">
          4 Fixed-Stat Companions Across 8 Stints · 4 Focus Coins · 3 Warp Crests · 9 Story Keys
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Companion Builds &amp; Key Items ({keyDone}/{KEY_ITEMS.length})
        </h1>
      </div>

      <CompanionAndFieldToolsSchematic />

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          All 8 Companion Stints (Exact Levels, Gear &amp; Spell Charges)
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {COMPANION_STINTS.map((c) => (
            <article key={c.id} id={c.id} className="ffmq-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  #{c.order}. {c.name} ({c.stintLabel}){' '}
                  <span className="font-mono text-[10px] font-normal text-[var(--ink-muted)]">
                    JP: {c.jpName}
                  </span>
                </h3>
                <span className="ffmq-badge-crystal rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {c.levelAndHp}
                </span>
              </div>
              <p className="mt-1.5 text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">Joins:</strong>{' '}
                <SpoilerText text={c.joinTrigger} spoilerSafe={spoilerSafe} /> ·{' '}
                <strong className="text-[var(--ink-primary)]">Leaves:</strong>{' '}
                <SpoilerText text={c.leaveTrigger} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">Fixed Gear:</strong> {c.equipment}
              </p>
              <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-earth)]">
                Spells: {c.spellsAndCharges}
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                <SpoilerText text={c.tacticalNote} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          All 16 Coins, Warp Crests &amp; Story Key Items ({keyDone}/16)
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {KEY_ITEMS.map((k) => (
            <div key={k.id} id={k.id} className="ffmq-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${k.id}`}
                  type="checkbox"
                  checked={checked[k.id] === true}
                  onChange={() => onToggle(k.id)}
                  aria-label={`Mark Key Item ${k.name} collected`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${k.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {k.name}
                  </label>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      k.category === 'Focus Coin'
                        ? 'ffmq-badge-fire'
                        : k.category === 'Warp Crest'
                          ? 'ffmq-badge-wind'
                          : 'ffmq-badge-crystal'
                    }`}
                  >
                    {k.category}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Where:</strong>{' '}
                  <SpoilerText text={k.location} spoilerSafe={spoilerSafe} />
                </p>
                <p className="font-mono text-[10.5px] text-[var(--accent-earth)]">
                  <SpoilerText text={k.useAndDestination} spoilerSafe={spoilerSafe} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
