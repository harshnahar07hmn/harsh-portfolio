export function ArcReactorHero() {
  return (
    <div className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center sm:h-[340px] sm:w-[340px]">
      <div
        aria-hidden="true"
        className="arc-pulse absolute h-48 w-48 rounded-full bg-arc-400/20 blur-3xl"
      />

      <svg
        viewBox="0 0 320 320"
        fill="none"
        role="img"
        aria-label="Minimalist Arc Reactor emblem"
        className="relative h-full w-full"
      >
        <g className="hud-spin-slow">
          <circle
            cx="160"
            cy="160"
            r="132"
            stroke="#38BDF8"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="16 10"
          />
          <circle cx="160" cy="28" r="2.5" fill="#F59E0B" />
          <circle cx="160" cy="292" r="2.5" fill="#F59E0B" />
        </g>

        <g className="hud-spin-reverse">
          <circle
            cx="160"
            cy="160"
            r="100"
            stroke="#EF4444"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="20 14"
          />
          <circle
            cx="160"
            cy="160"
            r="78"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
        </g>

        <circle cx="160" cy="160" r="54" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.25" />
        <polygon
          points="160,118 197,182 123,182"
          stroke="#7DD3FC"
          strokeWidth="1.75"
          strokeOpacity="0.85"
          fill="#38BDF8"
          fillOpacity="0.08"
        />
        <circle cx="160" cy="160" r="18" fill="#38BDF8" fillOpacity="0.9" />
        <circle cx="160" cy="160" r="8" fill="#F8FAFC" />
      </svg>
    </div>
  );
}
