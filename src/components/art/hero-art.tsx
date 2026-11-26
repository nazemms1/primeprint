/**
 * A press sheet with finished pieces on it. Drawn as one SVG so it scales
 * cleanly on every screen. Direction is fixed: artwork is not mirrored in RTL.
 */
export function HeroArt({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 560 520"
      role="img"
      aria-label={label}
      direction="ltr"
      className="h-auto w-full"
    >
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2" className="fill-ink/15" />
        </pattern>
        <filter id="lift" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#16161d" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Press sheet with trim marks */}
      <rect x="56" y="40" width="448" height="420" rx="6" className="fill-card" filter="url(#lift)" />
      <path
        d="M56 14v18M30 40h18M504 14v18M512 40h18M56 468v18M30 460h18M504 468v18M512 460h18"
        className="stroke-ink/50"
        strokeWidth="1.5"
      />

      {/* Poster */}
      <g>
        <rect x="88" y="72" width="244" height="320" rx="4" className="fill-sand" />
        <rect x="88" y="72" width="244" height="320" fill="url(#dots)" />
        <g className="[&>*]:mix-blend-multiply">
          <circle cx="178" cy="190" r="72" className="fill-brand-cyan" />
          <circle cx="242" cy="190" r="72" className="fill-brand-magenta" />
          <circle cx="210" cy="244" r="72" className="fill-brand-yellow" />
        </g>
        <rect x="112" y="336" width="150" height="12" rx="6" className="fill-ink" />
        <rect x="112" y="360" width="104" height="8" rx="4" className="fill-ink/35" />
      </g>

      {/* Box */}
      <g className="drift" style={{ animationDelay: "-2s" }}>
        <g filter="url(#lift)">
          <path d="M340 128l78-36 84 34-78 40z" className="fill-brand-yellow" />
          <path d="M340 128l84 38v112l-84-40z" className="fill-ink" />
          <path d="M424 166l78-40v110l-78 42z" className="fill-brand-magenta" />
        </g>
        <path d="M374 111l84 36v22l-14 7v-23l-84-34z" className="fill-card/80" />
        <circle cx="382" cy="203" r="17" className="fill-brand-cyan" />
        <circle cx="382" cy="203" r="7" className="fill-card" />
      </g>

      {/* Business cards */}
      <g className="drift">
        <g transform="rotate(-9 150 430)" filter="url(#lift)">
          <rect x="42" y="372" width="196" height="112" rx="10" className="fill-brand-cyan" />
        </g>
        <g transform="rotate(4 190 430)" filter="url(#lift)">
          <rect x="86" y="376" width="196" height="112" rx="10" className="fill-card" />
          <circle cx="120" cy="410" r="13" className="fill-brand-magenta" />
          <circle cx="134" cy="410" r="13" className="fill-brand-yellow mix-blend-multiply" />
          <rect x="108" y="442" width="98" height="9" rx="4.5" className="fill-ink" />
          <rect x="108" y="460" width="66" height="6" rx="3" className="fill-ink/35" />
          <rect x="262" y="376" width="8" height="112" className="fill-brand-magenta" />
        </g>
      </g>

      {/* Round sticker */}
      <g className="drift" style={{ animationDelay: "-4s" }}>
        <g filter="url(#lift)">
          <circle cx="428" cy="370" r="70" className="fill-card" />
        </g>
        <circle cx="428" cy="370" r="58" className="fill-brand-cyan" />
        <circle cx="428" cy="370" r="46" fill="none" strokeWidth="2" strokeDasharray="4 6" className="stroke-card" />
        <path
          d="M428 338l9 21 23 2-17 15 5 23-20-12-20 12 5-23-17-15 23-2z"
          className="fill-brand-yellow"
        />
      </g>

      {/* Registration target and control strip */}
      <g className="stroke-ink" strokeWidth="1.5" fill="none">
        <circle cx="280" cy="20" r="9" />
        <path d="M280 4v32M264 20h32" />
      </g>
      <g transform="translate(176 502)">
        {["fill-brand-cyan", "fill-brand-magenta", "fill-brand-yellow", "fill-ink", "fill-brand-cyan/50", "fill-brand-magenta/50", "fill-brand-yellow/50", "fill-ink/50"].map(
          (swatch, index) => (
            <rect key={swatch} x={index * 26} width="26" height="14" className={swatch} />
          ),
        )}
      </g>
    </svg>
  );
}
