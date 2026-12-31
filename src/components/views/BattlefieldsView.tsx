import { useEffect, useMemo, useState } from 'react';
import { BATTLEFIELDS, BATTLEFIELD_GLITCH_NOTES } from '../../data/battlefieldsData';
import type { RegionId } from '../../types/guide';

interface BattlefieldsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function BattlefieldsView({
  checked,
  onToggle,
  focusRequest,
  onClearFocus,
}: BattlefieldsViewProps) {
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all' | 'unique'>('all');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setRegionFilter('all');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filtered = useMemo(() => {
    if (regionFilter === 'all') return BATTLEFIELDS;
    if (regionFilter === 'unique') return BATTLEFIELDS.filter((b) => b.rewardType === 'unique');
    return BATTLEFIELDS.filter((b) => b.regionId === regionFilter);
  }, [regionFilter]);

  const doneCount = BATTLEFIELDS.filter((b) => checked[b.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-earth)]">
          All 20 World-Map Battlefields (10 Waves Each)
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Battlefields Tracker ({doneCount}/20)
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          5 unique item/spell rewards, 10 EXP rewards, and 5 GP rewards. Your remaining wave count
          saves if you leave to heal; once all 10 waves are cleared, that Battlefield closes
          permanently. Unique rewards are <strong>#2 Charm</strong>, <strong>#6 Magic Ring</strong>,{' '}
          <strong>#10 Exit</strong>, <strong>#13 Gemini Crest</strong>, and <strong>#16 Thunder</strong>.
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'All 20'],
              ['unique', '5 Unique Rewards'],
              ['foresta', 'Foresta (1–3)'],
              ['aquaria', 'Aquaria (4–11)'],
              ['fireburg', 'Fireburg (12–18)'],
              ['windia', 'Windia (19–20)'],
            ] as [RegionId | 'all' | 'unique', string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={regionFilter === id}
              onClick={() => setRegionFilter(id)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                regionFilter === id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((bf) => (
          <div
            key={bf.id}
            id={bf.id}
            className={`ffmq-card flex items-start gap-3 rounded-2xl p-4 text-xs ${
              bf.rewardType === 'unique' ? 'border-[var(--accent-fire)]' : ''
            }`}
          >
            <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
              <input
                id={`chk-${bf.id}`}
                type="checkbox"
                checked={checked[bf.id] === true}
                onChange={() => onToggle(bf.id)}
                aria-label={`Mark Battlefield #${bf.number} (${bf.location}) cleared`}
                className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
              />
            </label>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <label
                  htmlFor={`chk-${bf.id}`}
                  className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]"
                >
                  #{bf.number} · {bf.regionLabel}
                </label>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                    bf.rewardType === 'unique'
                      ? 'ffmq-badge-fire'
                      : bf.rewardType === 'exp'
                        ? 'ffmq-badge-earth'
                        : 'ffmq-badge-crystal'
                  }`}
                >
                  {bf.reward}
                </span>
              </div>
              <p className="font-semibold text-[var(--ink-primary)]">{bf.location}</p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <strong>Enemies ({bf.waves} waves):</strong> {bf.enemies}
              </p>
              {bf.tip && <p className="font-mono text-[10px] text-[var(--accent-fire)]">{bf.tip}</p>}
            </div>
          </div>
        ))}
      </div>

      <section id="bf-glitches" className="grid gap-3 md:grid-cols-2">
        {BATTLEFIELD_GLITCH_NOTES.map((g) => (
          <div key={g.title} className="ffmq-callout-danger rounded-2xl p-4 text-xs">
            <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">{g.title}</h2>
            <p className="mt-1 text-[var(--ink-secondary)]">{g.detail}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
