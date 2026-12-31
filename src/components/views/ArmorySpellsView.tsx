import { useEffect, useState } from 'react';
import {
  ARMORS,
  GEAR_MECHANICS_NOTES,
  SPELLS,
  WEAPONS,
} from '../../data/armorySpellsData';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface ArmorySpellsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type GearSubTab = 'weapons' | 'armor' | 'spells';

export function ArmorySpellsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: ArmorySpellsViewProps) {
  const [subTab, setSubTab] = useState<GearSubTab>('weapons');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (ARMORS.some((a) => a.id === id)) setSubTab('armor');
    else if (SPELLS.some((s) => s.id === id)) setSubTab('spells');
    else setSubTab('weapons');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const wpnDone = WEAPONS.filter((w) => checked[w.id]).length;
  const armDone = ARMORS.filter((a) => checked[a.id]).length;
  const spDone = SPELLS.filter((s) => checked[s.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffmq-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-fire)]">
          Benjamin’s Complete SNES Arsenal (12 Weapons · 12 Defensive Pieces · 12 Spells)
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Armory, Field Tools &amp; 12 Spell Seals ({editionMode === 'snes-us' ? 'US SNES' : 'JP / PAL'})
        </h1>

        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ['weapons', `12 Weapons (${wpnDone}/12)`],
              ['armor', `12 Armor / Shields / Accessories (${armDone}/12)`],
              ['spells', `12 Spells — White/Black/Wizard (${spDone}/12)`],
            ] as [GearSubTab, string][]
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
      </div>

      {subTab === 'weapons' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {WEAPONS.map((w) => (
            <div key={w.id} id={w.id} className="ffmq-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${w.id}`}
                  type="checkbox"
                  checked={checked[w.id] === true}
                  onChange={() => onToggle(w.id)}
                  aria-label={`Mark Weapon ${w.name} collected`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${w.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {w.name}
                  </label>
                  <span className="ffmq-badge-crystal rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    {w.family} · {w.basePower}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Field Tool:</strong>{' '}
                  <SpoilerText text={w.fieldAction} spoilerSafe={spoilerSafe} />
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Effects:</strong>{' '}
                  <SpoilerText text={w.effects} spoilerSafe={spoilerSafe} />
                </p>
                <p className="font-mono text-[10.5px] text-[var(--accent-earth)]">
                  <SpoilerText text={w.location} spoilerSafe={spoilerSafe} />
                </p>
                {w.missableNote && (
                  <p className="text-[10.5px] font-semibold text-[var(--accent-danger)]">{w.missableNote}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'armor' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ARMORS.map((a) => (
            <div key={a.id} id={a.id} className="ffmq-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${a.id}`}
                  type="checkbox"
                  checked={checked[a.id] === true}
                  onChange={() => onToggle(a.id)}
                  aria-label={`Mark ${a.name} collected`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${a.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {a.name}
                  </label>
                  <span className="ffmq-badge-fire rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    {a.slot} · DEF {a.def}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Bonuses:</strong> {a.statBonuses}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Protections:</strong> {a.protections}
                </p>
                <p className="font-mono text-[10.5px] text-[var(--accent-earth)]">
                  <SpoilerText text={a.location} spoilerSafe={spoilerSafe} />
                </p>
                {a.missableNote && (
                  <p className="text-[10.5px] font-semibold text-[var(--accent-danger)]">{a.missableNote}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'spells' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SPELLS.map((s) => (
            <div key={s.id} id={s.id} className="ffmq-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${s.id}`}
                  type="checkbox"
                  checked={checked[s.id] === true}
                  onChange={() => onToggle(s.id)}
                  aria-label={`Mark Spell ${s.name} learned`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-crystal)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${s.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {s.name}
                  </label>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      s.school === 'White'
                        ? 'ffmq-badge-earth'
                        : s.school === 'Black'
                          ? 'ffmq-badge-crystal'
                          : 'ffmq-badge-wind'
                    }`}
                  >
                    {s.school} · {s.power}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <SpoilerText text={s.effect} spoilerSafe={spoilerSafe} />
                </p>
                <p className="font-mono text-[10.5px] text-[var(--accent-earth)]">
                  <SpoilerText text={s.location} spoilerSafe={spoilerSafe} />
                </p>
                {s.missable && (
                  <p className="text-[10.5px] font-semibold text-[var(--accent-danger)]">
                    PERMANENTLY MISSABLE — Grab in Falls Basin BEFORE restoring Water Crystal!
                  </p>
                )}
                {s.versionNote && (
                  <p className="text-[10.5px] text-[var(--accent-crystal)]">
                    <SpoilerText text={s.versionNote} spoilerSafe={spoilerSafe} />
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <section id="gear-mechanics-notes" className="ffmq-callout-crystal rounded-2xl p-4 text-xs">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Verified ROM Mechanics, Bugs &amp; Chest Rules
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
          {GEAR_MECHANICS_NOTES.map((line, i) => (
            <li key={i}>
              <SpoilerText text={line} spoilerSafe={spoilerSafe} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
