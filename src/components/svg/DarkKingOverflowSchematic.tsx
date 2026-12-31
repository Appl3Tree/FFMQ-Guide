interface DarkKingOverflowSchematicProps {
  spoilerSafe: boolean;
}

export function DarkKingOverflowSchematic({ spoilerSafe }: DarkKingOverflowSchematicProps) {
  const bossName = spoilerSafe ? 'FINAL BOSS' : 'DARK KING';
  return (
    <div className="ffmq-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
            ROM-Verified 16-Bit Unsigned Overflow Mechanics (All SNES &amp; VC Releases)
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Why Benjamin’s Cure Deals ~26,000+ Damage (NOT Undead!) &amp; Why Phoebe’s Cure Heals
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          uint16 Wrap · mod 65,536
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 202"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Technical schematic of the 16-bit unsigned integer Cure overflow glitch on the final boss versus the US and JP/PAL Life spell difference"
        >
          <rect x="16" y="14" width="456" height="174" rx="12" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="24" y="15" width="440" height="4" rx="2" fill="var(--accent-danger)" />
          <text x="32" y="40" className="svg-title" fontSize="11.2">
            {bossName} 16-BIT CURE OVERFLOW (40,000 MAX HP)
          </text>
          <text x="32" y="66" className="svg-label" fontSize="10.4" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            Heal = (50 + floor(1.5 × MAG))% × 40,000 ÷ Targets
          </text>
          <text x="32" y="90" fill="var(--accent-earth)" fontSize="10.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            Benjamin (32 MAG): +39,200 HP → 79,200 mod 65,536
          </text>
          <text x="32" y="112" fill="var(--accent-earth)" fontSize="10.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            = 13,664 HP left (Displays 26,336 WHITE DAMAGE!)
          </text>
          <text x="32" y="138" fill="var(--accent-danger)" fontSize="10.4" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            TRAP: If HP + Heal &lt; 65,536 → Clamps to 40,000 FULL HEAL!
          </text>
          <text x="32" y="164" className="svg-sub" fontSize="10.1">
            Phoebe (99 MAG): +79,200 → 53,664 &gt; 40,000 → clamps to full heal.
          </text>

          <rect x="488" y="14" width="456" height="174" rx="12" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="496" y="15" width="440" height="4" rx="2" fill="var(--accent-crystal)" />
          <text x="504" y="40" className="svg-title" fontSize="11.2">
            LIFE SPELL REGIONAL BUG (US vs. JP / PAL)
          </text>
          <text x="504" y="68" fill="var(--accent-fire)" fontSize="10.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            US SNES (v1.0 &amp; v1.1 Rev 1):
          </text>
          <text x="504" y="88" className="svg-sub" fontSize="10.4">
            Inverted flag: offensive Life instant-kills NON-UNDEAD foes!
          </text>
          <text x="504" y="116" fill="var(--accent-crystal)" fontSize="10.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            JP (FF USA) &amp; PAL (Mystic Quest Legend):
          </text>
          <text x="504" y="136" className="svg-sub" fontSize="10.4">
            Fixed: Life kills UNDEAD only (one-shots undead Crystal Fiends!).
          </text>
          <text x="504" y="164" className="svg-sub" fontSize="10.1">
            Myth busted: Final Boss is NOT undead — Life does zero damage.
          </text>
        </svg>
      </div>
    </div>
  );
}
