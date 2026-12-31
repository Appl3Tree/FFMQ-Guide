import { EDITION_META, REGION_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { CrystalGateStatus, ProgressSnapshot } from '../../lib/progressAndGate';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode, GuideMode, NavTabId, RegionId } from '../../types/guide';
import { FocusTowerWorldSchematic } from '../svg/FocusTowerWorldSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface HubViewProps {
  progress: ProgressSnapshot;
  gates: CrystalGateStatus[];
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEdition: (mode: EditionMode) => void;
  onSetGuideMode: (mode: GuideMode) => void;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
  onJumpToRegion: (r: RegionId) => void;
}

export function HubView({
  progress,
  gates,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEdition,
  onSetGuideMode,
  onNavigate,
  onJumpToRegion,
}: HubViewProps) {
  const activeEdition = EDITION_META[editionMode];
  const resumeStop = WALKTHROUGH_STOPS.find(
    (s) => s.id === lastVisitedStopId && (guideMode !== 'story' || s.storyModeEssential),
  );
  const gatesDone = gates.filter((g) => g.satisfied).length;

  return (
    <div className="space-y-6">
      <section className="ffmq-hero rounded-3xl p-6 shadow-xl md:p-8">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="min-w-0 space-y-3 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ffmq-badge-crystal rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                SNES 100% Crystal Atlas
              </span>
              <span className="ffmq-badge-fire rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                {activeEdition.shortLabel} · 20 Battlefields · 12 Spells · RA #909
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] md:text-4xl">
              Final Fantasy Mystic Quest
            </h1>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
              Definitive zero-missable companion across all <strong>4 Elemental Regions</strong>{' '}
              (Foresta, Aquaria, Fireburg, Windia) &amp; the <strong>Focus Tower</strong>: all{' '}
              <strong>20 ROM-verified 10-Wave Battlefields</strong>, <strong>12 Weapons</strong>,{' '}
              <strong>12 Defensive Pieces</strong>, <strong>12 Spells</strong>,{' '}
              <strong>4 Companions across 8 Stints</strong>, <strong>17 Bosses</strong>, the exact{' '}
              <strong>16-Bit Cure Overflow</strong> math, and <strong>RetroAchievements #909</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  resumeStop
                    ? onNavigate('walkthrough', resumeStop.id)
                    : onNavigate('walkthrough', 'wt-01-hill-of-destiny')
                }
                className="btn-primary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                {resumeStop ? `Resume: ${resumeStop.regionLabel}` : 'Start Hill of Destiny'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('battlefields')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                All 20 Battlefields
              </button>
              <button
                type="button"
                onClick={() => onNavigate('armory-spells')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                Armory &amp; 12 Spells
              </button>
            </div>
          </div>

          <div className="ffmq-card min-w-0 rounded-2xl p-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Overall 100% Progress
              </span>
              <span className="font-mono text-2xl font-bold text-[var(--accent-crystal)]">
                {progress.percent}%
              </span>
            </div>
            <progress
              value={progress.completed}
              max={Math.max(1, progress.total)}
              aria-label={`Overall 100% completion: ${progress.percent}%`}
              className="ffmq-progress mt-2.5 h-2.5 w-full"
            />
            <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">
              {progress.completed} / {progress.total} tracked milestones
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Missable Guards</p>
                <p className="font-mono font-bold text-[var(--accent-danger)]">
                  {progress.missablesCompleted}/{progress.missablesTotal}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">Crystal Gates</p>
                <p className="font-mono font-bold text-[var(--accent-earth)]">
                  {gatesDone}/{gates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="ffmq-card min-w-0 rounded-2xl p-5 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crystal)]">
            Active Regional / Revision Lens
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            US SNES (v1.0 / v1.1 Rev 1) vs. JP (FF USA) &amp; PAL (Mystic Quest Legend)
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {(['snes-us', 'jp-pal'] as EditionMode[]).map((mode) => {
              const info = EDITION_META[mode];
              const active = editionMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetEdition(mode)}
                  className={`min-w-0 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'ffmq-callout-crystal border-[var(--accent-crystal)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--accent-fire)]'
                  }`}
                >
                  <p className="text-xs font-bold text-[var(--ink-primary)]">{info.label}</p>
                  <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{info.platforms}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid gap-2 rounded-xl bg-[var(--surface-elevated)] p-3 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
            <p>
              <strong className="text-[var(--ink-primary)]">Mechanics &amp; Bugs:</strong>{' '}
              <SpoilerText text={activeEdition.mechanicsNote} spoilerSafe={spoilerSafe} />
            </p>
            <p>
              <strong className="text-[var(--ink-primary)]">ROM / RA #909:</strong>{' '}
              {activeEdition.raAndRomNote}
            </p>
          </div>
        </div>

        <div className="ffmq-card flex min-w-0 flex-col justify-between rounded-2xl p-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-fire)]">
              Playstyle &amp; Permanent Missable Guards
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Guide Focus
            </h2>
            <div className="mt-3 flex gap-2">
              {(['completionist', 'story'] as GuideMode[]).map((gm) => (
                <button
                  key={gm}
                  type="button"
                  aria-pressed={guideMode === gm}
                  onClick={() => onSetGuideMode(gm)}
                  className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    guideMode === gm
                      ? 'ffmq-callout-fire border-[var(--accent-fire)] text-[var(--ink-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {gm === 'completionist' ? 'True 100% Atlas' : 'Story + Cutoffs'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Critical Cutoff Gates
            </p>
            {gates.map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--ink-secondary)]">
                  {resolveSpoilerString(g.label, spoilerSafe)}
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] font-bold ${
                    g.satisfied ? 'text-[var(--accent-earth)]' : 'text-[var(--accent-fire)]'
                  }`}
                >
                  {g.satisfied ? '✓ SECURED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ffmq-card rounded-2xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-earth)]">
              Region-by-Region Crystal Telemetry
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              4 Elemental Regions &amp; Focus Tower Endgame
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Click any region to filter its dungeons &amp; boss tactics
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {REGION_META.map((r) => {
            const stat = progress.byRegion[r.id];
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onJumpToRegion(r.id)}
                className="group min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-left transition hover:border-[var(--accent-crystal)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-crystal)]">
                    {r.shortLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-primary)]">
                    {stat.percent}%
                  </span>
                </div>
                <p className="mt-0.5 truncate font-display text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-crystal)]">
                  {r.dungeons}
                </p>
                {r.highlight && (
                  <p className="mt-0.5 truncate font-mono text-[9.5px] font-bold text-[var(--accent-fire)]">
                    {r.highlight}
                  </p>
                )}
                <progress
                  value={stat.completed}
                  max={Math.max(1, stat.total)}
                  aria-label={`${r.label} progress: ${stat.percent}%`}
                  className="ffmq-progress mt-2 h-1.5 w-full"
                />
                <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.completed}/{stat.total} milestones
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <FocusTowerWorldSchematic
        spoilerSafe={spoilerSafe}
        onSelectStop={(stopId) => onNavigate('walkthrough', stopId)}
      />
    </div>
  );
}
