export function CompanionAndFieldToolsSchematic() {
  const tools = [
    { name: 'Swords (Steel→Excalibur)', duty: 'Stab glowing statues & switches', where: 'Ice Pyramid · Tree · Summit', x: 18, col: 'var(--accent-crystal)' },
    { name: 'Axes (Axe→Giant’s Axe)', duty: 'Chop small trees & mushrooms', where: 'Forests · Pazuzu Switches', x: 254, col: 'var(--accent-earth)' },
    { name: 'Claws (Cat→Dragon Claw)', duty: 'Climb walls & grapple Y-hooks', where: 'Wintry · Tree · Gale · Summit', x: 490, col: 'var(--accent-wind)' },
    { name: 'Bombs (Bomb→Mega Grenade)', duty: 'Blast cracked walls & boulders', where: 'Bone B1F* · Mine · Lava Dome', x: 726, col: 'var(--accent-fire)' },
  ];

  return (
    <div className="ffmq-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-earth)]">
            Verified 4-Weapon Field Tools &amp; Exact 8-Stint Companion Rotation
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Only Benjamin Gains EXP · Companions Have Fixed Levels, Gear &amp; Spell Charges
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          *Bone B1F Bug: Regular Bombs Only!
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 186"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Mystic Quest 4 weapon field tool roles and exact 8-stint companion join order from Kaeli 1 through Phoebe 2"
        >
          {tools.map((t) => (
            <g key={t.name}>
              <rect x={t.x} y="14" width="216" height="82" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={t.x + 8} y="15" width="200" height="4" rx="2" fill={t.col} />
              <text x={t.x + 12} y="40" className="svg-label" fontSize="11.2" fontWeight="700">
                {t.name}
              </text>
              <text x={t.x + 12} y="59" className="svg-sub" fontSize="10.2">
                {t.duty}
              </text>
              <text x={t.x + 12} y="80" fill={t.col} fontSize="9.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {t.where}
              </text>
            </g>
          ))}

          <rect x="18" y="114" width="924" height="58" rx="10" fill="var(--surface-elevated)" stroke="var(--accent-crystal)" strokeWidth="1.4" />
          <text x="480" y="137" textAnchor="middle" className="svg-title" fontSize="11">
            EXACT COMPANION ROTATION ACROSS ALL 4 REGIONS (FIXED LEVELS)
          </text>
          <text x="480" y="158" textAnchor="middle" className="svg-label" fontSize="10.4" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            Kaeli (Lv.3) → Tristam (Lv.7) → Phoebe (Lv.15) → Reuben (Lv.23) → Tristam (Lv.23) → Kaeli (Lv.31) → Reuben (Lv.31) → Phoebe (Lv.34)
          </text>
        </svg>
      </div>
    </div>
  );
}
