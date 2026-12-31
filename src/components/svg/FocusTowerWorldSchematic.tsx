interface FocusTowerWorldSchematicProps {
  spoilerSafe: boolean;
  onSelectStop?: (stopId: string) => void;
}

export function FocusTowerWorldSchematic({
  spoilerSafe,
  onSelectStop,
}: FocusTowerWorldSchematicProps) {
  const endgameTitle = spoilerSafe ? '5. Upper Focus Tower' : '5. Doom Castle Summit';
  const endgameSub = spoilerSafe
    ? '4 Rematch Floors · Final Boss'
    : 'Skullrus → Stone → Wyvern → Zuh → Dark King';

  const nodes = [
    {
      id: 'foresta',
      stopId: 'wt-02-level-forest-foresta',
      title: '1. Foresta · Earth',
      sub: 'Level Forest · Bone Dungeon',
      badge: 'STEEL SHIELD BEFORE FALLS!',
      x: 18,
      y: 48,
      w: 220,
      accent: 'var(--accent-earth)',
    },
    {
      id: 'aquaria',
      stopId: 'wt-05-wintry-cave',
      title: '2. Aquaria · Water',
      sub: 'Wintry · Falls Basin · Pyramid',
      badge: 'HEAL SPELL CUTOFF!',
      x: 256,
      y: 48,
      w: 220,
      accent: 'var(--accent-crystal)',
    },
    {
      id: 'fireburg',
      stopId: 'wt-08-fireburg-mine',
      title: '3. Fireburg · Fire',
      sub: 'Mine · Volcano · Lava Dome',
      badge: 'BF #13 Gemini · Mega Grenade',
      x: 494,
      y: 48,
      w: 220,
      accent: 'var(--accent-fire)',
    },
    {
      id: 'windia',
      stopId: 'wt-11-rope-bridge-alive-forest',
      title: '4. Windia · Wind',
      sub: 'Giant Tree · Gale · Pazuzu',
      badge: 'Excalibur (4F) · Flare (6F)',
      x: 732,
      y: 48,
      w: 210,
      accent: 'var(--accent-wind)',
    },
    {
      id: 'ship',
      stopId: 'wt-14-spencer-north-macs-ship',
      title: '4b. Spencer North & Mac’s Ship',
      sub: 'Thunder Rock → Mobius Crest → Captain Cap',
      badge: 'Gaia’s Armor (B1F) · Final Partner',
      x: 18,
      y: 178,
      w: 446,
      accent: 'var(--accent-crystal)',
    },
    {
      id: 'summit',
      stopId: 'wt-15-upper-focus-tower-fiends',
      title: endgameTitle,
      sub: endgameSub,
      badge: 'Aegis Shield (B2F) · Cure Overflow',
      x: 494,
      y: 178,
      w: 448,
      accent: 'var(--accent-danger)',
    },
  ];

  return (
    <div className="ffmq-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crystal)]">
            Verified Focus Tower 4-Crystal Progression &amp; Cutoff Schematic
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            4 Coins Unlock Focus Tower Doors · 3 Crests Unlock Warp Pads · Zero Missed Items
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          20 Battlefields · 12 Spells · 17 Bosses
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 272"
          className="h-auto min-w-[680px] w-full"
          role="group"
          aria-label="Interactive Final Fantasy Mystic Quest progression schematic showing Foresta, Aquaria, Fireburg, Windia, Mac's Ship, and Upper Focus Tower"
        >
          <defs>
            <marker id="ffmq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-crystal)" />
            </marker>
          </defs>

          <text x="18" y="28" className="svg-title" fontSize="11.2">
            THE FOUR ELEMENTAL REGIONS (SAND → RIVER → SUN → SKY COINS UNLOCK FOCUS TOWER)
          </text>
          <text x="18" y="142" className="svg-title" fontSize="11.2">
            ENDGAME SEQUENCE: FLOOD SPENCER’S PLACE → SAIL MAC’S SHIP → UPPER FOCUS TOWER
          </text>

          <path d="M 238 85 L 252 85" className="svg-crystal-stroke" strokeWidth="1.6" markerEnd="url(#ffmq-arr)" />
          <path d="M 476 85 L 490 85" className="svg-crystal-stroke" strokeWidth="1.6" markerEnd="url(#ffmq-arr)" />
          <path d="M 714 85 L 728 85" className="svg-crystal-stroke" strokeWidth="1.6" markerEnd="url(#ffmq-arr)" />
          <path d="M 837 122 L 837 156 L 241 156 L 241 174" fill="none" className="svg-fire-stroke" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#ffmq-arr)" />
          <path d="M 464 215 L 490 215" className="svg-crystal-stroke" strokeWidth="1.6" markerEnd="url(#ffmq-arr)" />

          {nodes.map((n) => (
            <g
              key={n.id}
              onClick={() => onSelectStop?.(n.stopId)}
              onKeyDown={(e) => {
                if (onSelectStop && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectStop(n.stopId);
                }
              }}
              role={onSelectStop ? 'button' : undefined}
              tabIndex={onSelectStop ? 0 : undefined}
              aria-label={onSelectStop ? `Jump to ${n.title}` : undefined}
              className={onSelectStop ? 'svg-interactive-node cursor-pointer' : undefined}
            >
              <rect x={n.x} y={n.y} width={n.w} height="74" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={n.x + 8} y={n.y + 1} width={n.w - 16} height="4" rx="2" fill={n.accent} />
              <text x={n.x + 12} y={n.y + 26} className="svg-label" fontSize="11.5" fontWeight="700">
                {n.title}
              </text>
              <text x={n.x + 12} y={n.y + 44} className="svg-sub" fontSize="10.2">
                {n.sub}
              </text>
              <text x={n.x + 12} y={n.y + 62} fill={n.accent} fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {n.badge}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
