export function JourneyArt() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-line bg-white p-4 shadow-[0_20px_50px_rgba(70,50,140,0.08)] sm:p-6">
      <svg viewBox="0 0 640 460" className="h-auto w-full" role="img" aria-label="A path from day 1 to a gold finish worth $40 back">
        <rect x="0" y="0" width="640" height="460" fill="#FBFBFE" />
        <path
          d="M78 360 C 150 360, 170 250, 250 236 S 360 150, 430 168 S 520 96, 575 78"
          fill="none"
          stroke="#E4E0F4"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M78 360 C 150 360, 170 250, 250 236 S 360 150, 430 168 S 520 96, 575 78"
          fill="none"
          stroke="#6D4AFF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g>
          <circle cx="78" cy="360" r="16" fill="#fff" stroke="#6D4AFF" strokeWidth="4" />
          <text x="78" y="396" textAnchor="middle" fill="#5C5C6D" fontFamily="JetBrains Mono, monospace" fontSize="13">
            DAY 1
          </text>
        </g>
        <g>
          <circle cx="250" cy="236" r="9" fill="#6D4AFF" />
          <text x="250" y="214" textAnchor="middle" fill="#5C5C6D" fontFamily="JetBrains Mono, monospace" fontSize="13">
            WEEK 2
          </text>
        </g>
        <g>
          <circle cx="430" cy="168" r="9" fill="#6D4AFF" />
          <text x="430" y="148" textAnchor="middle" fill="#5C5C6D" fontFamily="JetBrains Mono, monospace" fontSize="13">
            WEEK 3
          </text>
        </g>
        <g>
          <circle cx="575" cy="78" r="22" fill="#FFC53D" />
          <path d="M575 62 v-22 h18" stroke="#8A5600" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="548" y="118" textAnchor="middle" fill="#8A5600" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="700">
            +$40
          </text>
        </g>
      </svg>
      <div className="paper absolute bottom-8 left-6 w-44 rotate-[-6deg] rounded-lg px-3 py-3 sm:bottom-12 sm:left-10">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gold-ink">Today&apos;s routine</p>
        <p className="mt-1 font-display text-lg font-semibold leading-tight">One focused block</p>
        <p className="mt-1 text-sm text-muted">25 minutes, then check in.</p>
      </div>
    </div>
  );
}
