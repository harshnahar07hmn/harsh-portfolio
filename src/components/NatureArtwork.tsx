import type { ProjectItem } from '../data/portfolioData';

const FOREGROUND_PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: `fg-${i}`,
  left: `${(i * 7.1 + 4) % 95}%`,
  duration: `${10 + (i % 5) * 2.1}s`,
  delay: `${-(i * 1.4)}s`,
  size: i % 2 === 0 ? 11 : 8,
}));

const BACKGROUND_PETALS = Array.from({ length: 10 }, (_, i) => ({
  id: `bg-${i}`,
  left: `${(i * 9.7 + 8) % 94}%`,
  duration: `${16 + (i % 4) * 3}s`,
  delay: `${-(i * 2.2)}s`,
  size: 6,
}));

export function FloatingPetals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {BACKGROUND_PETALS.map((p) => (
        <span
          key={p.id}
          className="petal-fall absolute -top-6 rounded-tl-full rounded-br-full bg-vermilion-500/30 blur-[0.5px]"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.65}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
      {FOREGROUND_PETALS.map((p) => (
        <span
          key={p.id}
          className="petal-fall absolute -top-6 rounded-tl-full rounded-br-full bg-vermilion-500/60"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 0.65}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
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
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[560px] overflow-hidden opacity-90"
    >
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        className="cloud-drift-1 absolute -top-6 left-0 w-[114%] max-w-none"
      >
        <path
          d="M-60 190 Q120 115 290 165 T640 145 T980 175 T1320 135 T1520 180 L1520 420 L-60 420 Z"
          fill="url(#washiCloud1)"
        />
        <defs>
          <linearGradient id="washiCloud1" x1="0" y1="115" x2="0" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        viewBox="0 0 1440 380"
        fill="none"
        className="cloud-drift-2 absolute top-16 -left-10 w-[114%] max-w-none"
      >
        <path
          d="M-40 215 Q180 150 400 195 T820 175 T1220 205 T1500 170 L1500 380 L-40 380 Z"
          fill="url(#washiCloud2)"
        />
        <defs>
          <linearGradient id="washiCloud2" x1="0" y1="150" x2="0" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFEAE0" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

interface HeroEnsoEmblemProps {
  parallax: { x: number; y: number };
}

export function HeroEnsoEmblem({ parallax }: HeroEnsoEmblemProps) {
  return (
    <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px]">
      <div
        aria-hidden="true"
        className="sun-breathe absolute h-64 w-64 rounded-full bg-gradient-to-br from-vermilion-500/20 via-amber-300/15 to-transparent blur-2xl"
      />

      <svg
        viewBox="0 0 400 400"
        fill="none"
        role="img"
        aria-label="Serene ink circle and mountain horizon illustration"
        className="relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)`,
        }}
      >
        {/* Outer rotating ink ring */}
        <g className="enso-rotate">
          <circle
            cx="200"
            cy="200"
            r="158"
            stroke="#1C1F24"
            strokeWidth="1.25"
            strokeOpacity="0.22"
            strokeDasharray="10 8"
          />
          <circle cx="200" cy="42" r="2.5" fill="#D14B3A" fillOpacity="0.7" />
        </g>
        <circle cx="200" cy="200" r="142" stroke="#1C1F24" strokeWidth="1.6" strokeOpacity="0.55" />

        {/* Rising vermilion sun (shifts slightly more for depth) */}
        <g
          style={{
            transform: `translate3d(${parallax.x * 0.5}px, ${parallax.y * 0.5}px, 0)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <circle cx="246" cy="146" r="36" fill="#D14B3A" fillOpacity="0.9" />
        </g>

        {/* Distant misty mountains */}
        <path
          d="M72 248 Q128 190 176 226 T275 198 T335 248 Z"
          fill="#4A6B5D"
          fillOpacity="0.22"
        />
        <path
          d="M62 256 L138 192 L195 234 L252 178 L338 256"
          stroke="#1C1F24"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.82"
        />

        {/* Subtle pine silhouette */}
        <path d="M98 256 L98 232 M98 242 L91 236 M98 242 L105 236" stroke="#4A6B5D" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M304 256 L304 236 M304 245 L298 240 M304 245 L310 240" stroke="#4A6B5D" strokeWidth="1.4" strokeLinecap="round" />

        {/* Water reflections */}
        <line x1="120" y1="274" x2="280" y2="274" stroke="#1C1F24" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="145" y1="288" x2="255" y2="288" stroke="#D14B3A" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="170" y1="302" x2="230" y2="302" stroke="#1C1F24" strokeOpacity="0.2" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function MountainDivider() {
  return (
    <div aria-hidden="true" className="mx-auto my-2 max-w-6xl px-6">
      <svg viewBox="0 0 1200 60" fill="none" className="h-12 w-full text-ink-900/15">
        <path
          d="M0 50 Q180 44 320 30 T620 38 T910 20 T1200 46"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="910" cy="20" r="3.5" fill="#D14B3A" fillOpacity="0.75" />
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
      className="group relative block w-full overflow-hidden rounded-2xl border border-ink-900/10 bg-paper-100/80 p-5 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-vermilion-500/45 hover:shadow-2xl hover:shadow-ink-900/10"
    >
      <div className="overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.02]">
        {id === 'tracelock' && (
          <svg viewBox="0 0 520 300" fill="none" className="w-full" aria-hidden="true">
            <rect width="520" height="300" rx="12" fill="#F7F4EE" />
            <circle cx="410" cy="82" r="40" fill="#D14B3A" fillOpacity="0.16" />
            <circle cx="410" cy="82" r="22" fill="#D14B3A" fillOpacity="0.86" />
            <path d="M20 240 L145 130 L235 195 L330 112 L465 240 Z" fill="#4A6B5D" fillOpacity="0.14" />
            <path
              d="M20 240 L145 130 L235 195 L330 112 L465 240"
              stroke="#1C1F24"
              strokeWidth="1.6"
              strokeOpacity="0.7"
              strokeLinejoin="round"
            />
            <line x1="88" y1="205" x2="432" y2="205" stroke="#D14B3A" strokeWidth="1.5" strokeDasharray="4 4" />
            {[
              { x: 88, label: 'TRC-1012' },
              { x: 260, label: 'SHA-256' },
              { x: 432, label: 'QUAI ANCHOR' },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x - 52}
                  y="186"
                  width="104"
                  height="38"
                  rx="8"
                  fill="#F7F4EE"
                  stroke="#1C1F24"
                  strokeOpacity="0.35"
                />
                <text
                  x={node.x}
                  y="209"
                  textAnchor="middle"
                  fill="#1C1F24"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        )}

        {id === 'webmcp' && (
          <svg viewBox="0 0 520 300" fill="none" className="w-full" aria-hidden="true">
            <rect width="520" height="300" rx="12" fill="#F7F4EE" />
            <circle cx="260" cy="148" r="84" stroke="#4A6B5D" strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="260" cy="148" r="54" stroke="#D14B3A" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="5 5" />
            <circle cx="260" cy="148" r="18" fill="#D14B3A" fillOpacity="0.88" />
            <rect x="64" y="72" width="132" height="36" rx="8" fill="#EFEAE0" stroke="#1C1F24" strokeOpacity="0.25" />
            <text x="130" y="94" textAnchor="middle" fill="#1C1F24" fontSize="11" fontFamily="JetBrains Mono, monospace">
              ask_question()
            </text>
            <rect x="324" y="72" width="132" height="36" rx="8" fill="#EFEAE0" stroke="#1C1F24" strokeOpacity="0.25" />
            <text x="390" y="94" textAnchor="middle" fill="#1C1F24" fontSize="11" fontFamily="JetBrains Mono, monospace">
              wait_for_answer()
            </text>
            <rect x="186" y="230" width="148" height="36" rx="8" fill="#EFEAE0" stroke="#4A6B5D" strokeOpacity="0.5" />
            <text x="260" y="252" textAnchor="middle" fill="#1C1F24" fontSize="11" fontFamily="JetBrains Mono, monospace">
              evaluate_answer()
            </text>
          </svg>
        )}

        {id === 'detective' && (
          <svg viewBox="0 0 520 300" fill="none" className="w-full" aria-hidden="true">
            <rect width="520" height="300" rx="12" fill="#F7F4EE" />
            <path d="M24 240 Q140 175 260 210 T500 195 L500 255 L24 255 Z" fill="#4A6B5D" fillOpacity="0.14" />
            <circle cx="388" cy="122" r="52" stroke="#1C1F24" strokeOpacity="0.25" strokeWidth="1.2" />
            <path d="M388 82 L396 114 L428 122 L396 130 L388 162 L380 130 L348 122 L380 114 Z" fill="#D14B3A" fillOpacity="0.82" />
            <rect x="36" y="78" width="230" height="122" rx="10" fill="#EFEAE0" stroke="#1C1F24" strokeOpacity="0.22" />
            <text x="54" y="108" fill="#6B727C" fontSize="11" fontFamily="JetBrains Mono, monospace">
              $ python3 number_converter.py
            </text>
            <text x="54" y="134" fill="#1C1F24" fontSize="12" fontFamily="JetBrains Mono, monospace">
              42 → 0b101010 · 0x2a
            </text>
            <text x="54" y="164" fill="#4A6B5D" fontSize="11" fontFamily="JetBrains Mono, monospace">
              [✓] 9 Systems Missions
            </text>
          </svg>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-medium text-ink-500 transition-colors group-hover:text-vermilion-600">
        <span>Explore Architecture &amp; Highlights</span>
        <span aria-hidden="true">↗</span>
      </div>
    </button>
  );
}

export function FooterInkHorizon() {
  return (
    <div aria-hidden="true" className="relative -mb-1 w-full overflow-hidden bg-paper-50">
      <svg viewBox="0 0 1440 160" fill="none" className="block w-full">
        <path
          d="M0 95 Q240 45 520 88 T1040 65 T1440 92 L1440 160 L0 160 Z"
          fill="#4A6B5D"
          fillOpacity="0.16"
        />
        <path
          d="M0 118 Q320 68 680 110 T1220 82 T1440 105 L1440 160 L0 160 Z"
          fill="#111318"
        />
        <circle cx="1140" cy="48" r="18" fill="#EFEAE0" stroke="#D14B3A" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
