import { useEffect } from 'react';
import { RA_MISSABLE_CHALLENGES, RA_SET_SUMMARY } from '../../data/achievementsData';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function AchievementsView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: AchievementsViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const doneCount = RA_MISSABLE_CHALLENGES.filter((r) => checked[r.id]).length;

  return (
    <div className="space-y-5">
      <section id="ra-set-909" className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-wind)]">
          RetroAchievements SNES Set #{RA_SET_SUMMARY.gameId} · {RA_SET_SUMMARY.totalAchievements} Achievements · {RA_SET_SUMMARY.totalPoints} Points ({RA_SET_SUMMARY.authors})
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Missable Mastery Challenges ({doneCount}/{RA_MISSABLE_CHALLENGES.length})
        </h1>
        <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
          <strong>Required ROM:</strong> <code>{RA_SET_SUMMARY.supportedRomName}</code> (MD5:{' '}
          <code>{RA_SET_SUMMARY.supportedRomMd5}</code>). US v1.0, JP, and PAL cartridges are not
          hashed for this set. <strong>Subsets:</strong> {RA_SET_SUMMARY.subsetCount} (Base Set only).
        </p>
        <p className="ffmq-callout-fire mt-2.5 rounded-xl p-3 text-xs text-[var(--ink-primary)]">
          <SpoilerText text={RA_SET_SUMMARY.saveBranchRoadmap} spoilerSafe={spoilerSafe} />
        </p>
      </section>

      <div className="grid gap-3 md:grid-cols-2">
        {RA_MISSABLE_CHALLENGES.map((r) => (
          <div key={r.id} id={r.id} className="ffmq-card flex items-start gap-3 rounded-2xl p-4 text-xs">
            <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
              <input
                id={`chk-${r.id}`}
                type="checkbox"
                checked={checked[r.id] === true}
                onChange={() => onToggle(r.id)}
                aria-label={`Mark RetroAchievement ${r.name} completed`}
                className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
              />
            </label>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={`chk-${r.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                  {r.name}
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="ffmq-badge-wind rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    {r.points} pts · #{r.raId}
                  </span>
                  {r.missable && (
                    <span className="ffmq-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                      MISSABLE
                    </span>
                  )}
                </div>
              </div>
              <p className="text-[var(--ink-primary)]">
                <SpoilerText text={r.requirement} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={r.strategyAndSaveBranch} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
