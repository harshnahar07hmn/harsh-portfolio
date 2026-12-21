import type { ProjectItem } from '../data/portfolioData';

/* Deterministic petal fields so the layout is stable between renders. */
const FOREGROUND_PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: `fg-${i}`,
  left: `${(i * 7.3 + 5) % 96}%`,
  delay: `${-(i * 2.4)}s`,
  duration: `${22 + (i % 5) * 3.2}s`,
  size: i % 3 === 0 ? 11 : i % 3 === 1 ? 8 : 9,
  opacity: 0.24 + (i % 4) * 0.04,
}));

const BACKGROUND_PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: `bg-${i}`,
  left: `${(i * 8.9 + 11) % 95}%`,
  delay: `${-(i * 3.2)}s`,
  duration: `${30 + (i % 4) * 4.5}s`,
  size: 6,
  opacity: 0.14,
}));

export function FloatingPetals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {BACKGROUND_PETALS.map((p) => (
        <span
          key={p.id}
          className="petal-fall absolute rounded-tl-full rounded-br-full bg-vermilion-500 blur-[0.6px]"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.68}px`,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
      {FOREGROUND_PETALS.map((p) => (
        <span
          key={p.id}
          className="petal-fall absolute rounded-tl-full rounded-br-full bg-vermilion-500"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.68}px`,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
            boxShadow: '0 0 0 0.5px rgba(185, 60, 45, 0.25)',
          }}
        />
      ))}
    </div>
  );
}

export function DriftingClouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[640px] overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 440"
        fill="none"
        preserveAspectRatio="none"
        className="cloud-drift-1 absolute -top-8 left-0 h-[540px] w-[112%] max-w-none"
      >
        <defs>
          <linearGradient id="washiCloud1" x1="0" y1="100" x2="0" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 205 Q110 118 290 172 T640 148 T980 182 T1320 132 T1520 186 L1520 440 L-60 440 Z"
          fill="url(#washiCloud1)"
        />
      </svg>

      <svg
        viewBox="0 0 1440 400"
        fill="none"
        preserveAspectRatio="none"
        className="cloud-drift-2 absolute top-24 -left-10 h-[460px] w-[112%] max-w-none"
      >
        <defs>
          <linearGradient id="washiCloud2" x1="0" y1="150" x2="0" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFEAE0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 225 Q180 150 400 200 T820 178 T1220 212 T1500 172 L1500 400 L-40 400 Z"
          fill="url(#washiCloud2)"
        />
      </svg>
    </div>
  );
}

interface HeroEnsoEmblemProps {
  parallax: { x: number; y: number };
  isMoving?: boolean;
}

export function HeroEnsoEmblem({ parallax, isMoving = false }: HeroEnsoEmblemProps) {
  return (
    <div className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px]">
      <div
        aria-hidden="true"
        className={`sun-breathe absolute h-56 w-56 rounded-full bg-gradient-to-br from-vermilion-500/25 via-vermilion-400/10 to-transparent blur-2xl transition-opacity sm:h-72 sm:w-72 ${
          isMoving ? 'opacity-100 duration-300' : 'opacity-45 duration-1000'
        }`}
      />

      <svg
        viewBox="0 0 400 400"
        fill="none"
        role="img"
        aria-label="Rotating ink ensō circle over layered misty mountains and a rising vermilion sun"
        className={`relative h-full w-full transition-all ease-out ${
          isMoving ? 'opacity-100 duration-300' : 'opacity-90 duration-1000'
        }`}
        style={{
          transform: `translate3d(${parallax.x * 10}px, ${parallax.y * 10}px, 0)`,
        }}
      >
        {/* Rotating outer dotted ring */}
        <g className="enso-rotate">
          <circle
            cx="200"
            cy="200"
            r="168"
            stroke="#1C1F24"
            strokeWidth="1"
            strokeOpacity="0.22"
            strokeDasharray="3 11"
          />
          <circle cx="200" cy="32" r="3" fill="#D14B3A" fillOpacity="0.85" />
          <circle cx="368" cy="200" r="1.8" fill="#1C1F24" fillOpacity="0.35" />
        </g>

        {/* Counter-rotating fine ink ring */}
        <g className="enso-rotate-reverse">
          <circle
            cx="200"
            cy="200"
            r="140"
            stroke="#4A6B5D"
            strokeWidth="1"
            strokeOpacity="0.35"
            strokeDasharray="26 14"
          />
        </g>

        {/* Brush ensō — thick ink sweep with a dry-brush echo */}
        <circle
          cx="200"
          cy="200"
          r="151"
          stroke="#1C1F24"
          strokeWidth="10"
          strokeLinecap="round"
          strokeOpacity="0.9"
          strokeDasharray="860 90"
          transform="rotate(-112 200 200)"
        />
        <circle
          cx="200"
          cy="200"
          r="146"
          stroke="#1C1F24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.28"
          strokeDasharray="180 24 90 30 240 60"
          transform="rotate(-124 200 200)"
        />

        {/* Rising vermilion sun with deeper parallax */}
        <g
          style={{
            transform: `translate3d(${parallax.x * 18}px, ${parallax.y * 18}px, 0)`,
            transition: 'transform 0.35s ease-out',
          }}
        >
          <circle cx="246" cy="140" r="42" fill="#D14B3A" fillOpacity="0.12" />
          <circle cx="246" cy="140" r="31" fill="#D14B3A" fillOpacity="0.92" />
        </g>

        {/* Distant moss mountains */}
        <path d="M68 246 Q126 188 178 226 T282 196 T338 248 Z" fill="#4A6B5D" fillOpacity="0.2" />
        <path d="M52 256 L132 194 L190 236 L256 180 L346 256" stroke="#1C1F24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.78" />

        {/* Pine silhouettes */}
        <path d="M92 256 L92 234 M92 244 L85 238 M92 244 L99 238" stroke="#4A6B5D" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M310 256 L310 238 M310 247 L304 242 M310 247 L316 242" stroke="#4A6B5D" strokeWidth="1.4" strokeLinecap="round" />

        {/* Mist & water reflections */}
        <line x1="112" y1="276" x2="288" y2="276" stroke="#1C1F24" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="144" y1="290" x2="256" y2="290" stroke="#D14B3A" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="168" y1="304" x2="232" y2="304" stroke="#1C1F24" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="184" y1="318" x2="216" y2="318" stroke="#1C1F24" strokeOpacity="0.12" strokeWidth="1" />

        {/* Small ink birds */}
        <path d="M96 122 q6 -6 12 0 q6 -6 12 0" stroke="#1C1F24" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.45" />
        <path d="M124 104 q5 -5 10 0 q5 -5 10 0" stroke="#1C1F24" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.35" />
      </svg>

      {/* Floating kanji seal */}
      <span className="seal float-slow absolute -bottom-2 right-6 h-12 w-12 -rotate-6 rounded-[10px] text-xl sm:right-10 sm:h-14 sm:w-14 sm:text-2xl">
        花
      </span>
    </div>
  );
}

export function BrushDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`mx-auto w-full max-w-6xl px-6 ${className}`}>
      <svg viewBox="0 0 1200 34" fill="none" className="h-8 w-full text-ink-900/15">
        <path
          d="M0 20 Q170 14 320 19 T640 16 T940 20 T1200 15"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="934" cy="20" r="3.2" fill="#D14B3A" fillOpacity="0.7" />
        <circle cx="1084" cy="16" r="1.6" fill="#1C1F24" fillOpacity="0.25" />
      </svg>
    </div>
  );
}

interface ProjectIllustrationProps {
  id: ProjectItem['id'];
  onOpen: () => void;
}

export function ProjectIllustration({ id, onOpen }: ProjectIllustrationProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Inspect ${id} architecture and details`}
      className="washi-card washi-card-hover group relative block w-full overflow-hidden rounded-2xl p-4 text-left sm:p-5"
    >
      <div className="overflow-hidden rounded-xl bg-paper-50/80">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.035]">
          {id === 'tracelock' && (
            <svg viewBox="0 0 520 300" fill="none" className="w-full" aria-hidden="true">
              <rect width="520" height="300" fill="#F7F4EE" />
              <circle cx="414" cy="80" r="46" fill="#D14B3A" fillOpacity="0.12" />
              <circle cx="414" cy="80" r="24" fill="#D14B3A" fillOpacity="0.88" />
              <path d="M18 242 L148 132 L238 196 L334 110 L468 242 Z" fill="#4A6B5D" fillOpacity="0.15" />
              <path
                d="M18 242 L148 132 L238 196 L334 110 L468 242"
                stroke="#1C1F24"
                strokeWidth="1.6"
                strokeOpacity="0.7"
                strokeLinejoin="round"
              />
              <line x1="76" y1="212" x2="444" y2="212" stroke="#D14B3A" strokeWidth="1.5" strokeDasharray="4 5" />
              {[
                { x: 84, label: 'TRC-1012' },
                { x: 260, label: 'SHA-256' },
                { x: 436, label: 'QUAI ANCHOR' },
              ].map((node) => (
                <g key={node.label}>
                  <rect
                    x={node.x - 54}
                    y="192"
                    width="108"
                    height="38"
                    rx="9"
                    fill="#FCFAF6"
                    stroke="#1C1F24"
                    strokeOpacity="0.3"
                  />
                  <circle cx={node.x - 40} cy="211" r="2.6" fill="#D14B3A" />
                  <text
                    x={node.x + 6}
                    y="215"
                    textAnchor="middle"
                    fill="#1C1F24"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              <path d="M104 160 h28 M104 172 h48 M372 156 h36" stroke="#1C1F24" strokeOpacity="0.16" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          )}

          {id === 'webmcp' && (
            <svg viewBox="0 0 520 300" fill="none" className="w-full" aria-hidden="true">
              <rect width="520" height="300" fill="#F7F4EE" />
              <path d="M20 258 Q150 190 268 224 T504 208 L504 280 L20 280 Z" fill="#4A6B5D" fillOpacity="0.12" />
              <circle cx="260" cy="152" r="88" stroke="#1C1F24" strokeOpacity="0.35" strokeWidth="7" strokeDasharray="430 80" strokeLinecap="round" transform="rotate(-70 260 152)" />
              <circle cx="260" cy="152" r="58" stroke="#D14B3A" strokeOpacity="0.5" strokeWidth="1.3" strokeDasharray="5 5" />
              <circle cx="260" cy="152" r="17" fill="#D14B3A" fillOpacity="0.9" />
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={260 + Math.cos(rad) * 88}
                    cy={152 + Math.sin(rad) * 88}
                    r="4"
                    fill="#4A6B5D"
                    fillOpacity="0.65"
                  />
                );
              })}
              <g fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                <rect x="38" y="62" width="148" height="34" rx="9" fill="#FCFAF6" stroke="#1C1F24" strokeOpacity="0.25" />
                <text x="112" y="83" textAnchor="middle" fill="#1C1F24">
                  ask_next_question()
                </text>
                <rect x="334" y="62" width="148" height="34" rx="9" fill="#FCFAF6" stroke="#1C1F24" strokeOpacity="0.25" />
                <text x="408" y="83" textAnchor="middle" fill="#1C1F24">
                  wait_for_answer()
                </text>
                <rect x="180" y="240" width="160" height="34" rx="9" fill="#FCFAF6" stroke="#4A6B5D" strokeOpacity="0.55" />
                <text x="260" y="261" textAnchor="middle" fill="#1C1F24">
                  evaluate_answer()
                </text>
              </g>
              <text x="460" y="152" textAnchor="middle" fill="#D14B3A" fontSize="22" fontFamily="Noto Serif JP, serif" opacity="0.85">
                問
              </text>
            </svg>
          )}

          {id === 'detective' && (
            <svg viewBox="0 0 520 300" fill="none" className="w-full" aria-hidden="true">
              <rect width="520" height="300" fill="#F7F4EE" />
              <path d="M20 244 Q142 178 262 212 T504 196 L504 262 L20 262 Z" fill="#4A6B5D" fillOpacity="0.14" />
              <circle cx="394" cy="118" r="54" stroke="#1C1F24" strokeOpacity="0.55" strokeWidth="2.5" />
              <path d="M432 156 L470 196" stroke="#1C1F24" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.75" />
              <path d="M394 84 L401 112 L429 118 L401 124 L394 152 L387 124 L359 118 L387 112 Z" fill="#D14B3A" fillOpacity="0.85" />
              <rect x="34" y="70" width="246" height="136" rx="11" fill="#FCFAF6" stroke="#1C1F24" strokeOpacity="0.22" />
              <circle cx="52" cy="86" r="3" fill="#D14B3A" fillOpacity="0.8" />
              <circle cx="64" cy="86" r="3" fill="#4A6B5D" fillOpacity="0.6" />
              <circle cx="76" cy="86" r="3" fill="#1C1F24" fillOpacity="0.3" />
              <g fontFamily="JetBrains Mono, monospace">
                <text x="52" y="118" fill="#6E7681" fontSize="11">
                  $ python3 number_converter.py
                </text>
                <text x="52" y="146" fill="#1C1F24" fontSize="12.5">
                  42 → 0b101010 · 0x2a
                </text>
                <text x="52" y="174" fill="#4A6B5D" fontSize="11">
                  [✓] 9 Systems Missions
                </text>
                <text x="52" y="192" fill="#8D949D" fontSize="10.5">
                  $ dig example.com +short
                </text>
              </g>
              <path d="M300 64 q7 -7 14 0 q7 -7 14 0" stroke="#1C1F24" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.4" />
            </svg>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-medium text-ink-600 transition-colors group-hover:text-vermilion-600">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
          Explore architecture &amp; highlights
        </span>
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          ↗
        </span>
      </div>
    </button>
  );
}

export function FooterInkHorizon() {
  return (
    <div aria-hidden="true" className="relative -mb-px w-full overflow-hidden bg-twilight-950">
      <svg viewBox="0 0 1440 190" fill="none" preserveAspectRatio="none" className="block h-28 w-full sm:h-40">
        <circle cx="1120" cy="62" r="46" fill="#D14B3A" fillOpacity="0.1" />
        <circle cx="1120" cy="62" r="24" fill="#F7F4EE" fillOpacity="0.9" />
        <circle cx="1120" cy="62" r="24" stroke="#D14B3A" strokeOpacity="0.4" strokeWidth="1.5" />
        <path
          d="M0 118 Q240 58 520 104 T1040 76 T1440 108 L1440 190 L0 190 Z"
          fill="#1A2029"
        />
        <path
          d="M0 142 Q320 84 680 128 T1220 98 T1440 124 L1440 190 L0 190 Z"
          fill="#0B0E13"
        />
        <path d="M0 142 Q320 84 680 128 T1220 98 T1440 124" stroke="#4A6B5D" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="200" y1="164" x2="520" y2="164" stroke="#F7F4EE" strokeOpacity="0.08" />
        <line x1="840" y1="172" x2="1180" y2="172" stroke="#F7F4EE" strokeOpacity="0.06" />
      </svg>
    </div>
  );
}
