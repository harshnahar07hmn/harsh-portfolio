import type { ProjectItem } from '../data/portfolioData';

export function DriftingClouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] overflow-hidden opacity-75"
    >
      <svg
        viewBox="0 0 1440 400"
        fill="none"
        className="cloud-drift-slow absolute -top-6 left-0 w-[110%] max-w-none text-paper-200/70"
      >
        <path
          d="M-60 190 Q120 120 290 165 T640 150 T980 175 T1320 140 T1520 180 L1520 400 L-60 400 Z"
          fill="url(#cloudGrad1)"
        />
        <defs>
          <linearGradient id="cloudGrad1" x1="0" y1="120" x2="0" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        viewBox="0 0 1440 360"
        fill="none"
        className="cloud-drift-reverse absolute top-16 -left-12 w-[112%] max-w-none"
      >
        <path
          d="M-40 210 Q180 150 400 195 T820 175 T1220 205 T1500 170 L1500 360 L-40 360 Z"
          fill="url(#cloudGrad2)"
        />
        <defs>
          <linearGradient id="cloudGrad2" x1="0" y1="150" x2="0" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFEAE0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function HeroEmblem() {
  return (
    <div className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center sm:h-[400px] sm:w-[400px]">
      {/* Warm rising sun halo */}
      <div
        aria-hidden="true"
        className="sun-breathe absolute h-64 w-64 rounded-full bg-gradient-to-br from-terracotta-500/20 via-amber-300/15 to-transparent blur-2xl sm:h-72 sm:w-72"
      />

      <svg
        viewBox="0 0 400 400"
        fill="none"
        role="img"
        aria-label="Serene alpine sun and horizon emblem"
        className="relative h-full w-full"
      >
        {/* Outer organic brush circle */}
        <circle
          cx="200"
          cy="200"
          r="156"
          stroke="#1D2228"
          strokeWidth="1.25"
          strokeOpacity="0.22"
          strokeDasharray="6 6"
        />
        <circle cx="200" cy="200" r="142" stroke="#1D2228" strokeWidth="1.5" strokeOpacity="0.5" />

        {/* Rising terracotta sun */}
        <circle cx="242" cy="148" r="36" fill="#C85A32" fillOpacity="0.88" />

        {/* Distant misty mountains */}
        <path
          d="M72 248 Q128 190 176 226 T275 198 T335 248 Z"
          fill="#4A6B5D"
          fillOpacity="0.22"
        />
        {/* Foreground mountain ridge */}
        <path
          d="M62 256 L138 192 L195 234 L252 178 L338 256"
          stroke="#1D2228"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.78"
        />

        {/* Lake reflection lines */}
        <line x1="120" y1="274" x2="280" y2="274" stroke="#1D2228" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="145" y1="288" x2="255" y2="288" stroke="#C85A32" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="170" y1="302" x2="230" y2="302" stroke="#1D2228" strokeOpacity="0.2" strokeWidth="1" />

        {/* Subtle botanical pine accents */}
        <path d="M98 256 L98 232 M98 242 L91 236 M98 242 L105 236" stroke="#4A6B5D" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M304 256 L304 236 M304 245 L298 240 M304 245 L310 240" stroke="#4A6B5D" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      {/* Subtle floating light motes */}
      <span
        aria-hidden="true"
        className="mote-float absolute left-14 top-20 h-1.5 w-1.5 rounded-full bg-terracotta-500/60"
      />
      <span
        aria-hidden="true"
        className="mote-float absolute bottom-24 right-12 h-2 w-2 rounded-full bg-sage-600/40"
        style={{ animationDelay: '3s' }}
      />
    </div>
  );
}

export function MountainDivider() {
  return (
    <div aria-hidden="true" className="mx-auto my-4 max-w-6xl px-6">
      <svg viewBox="0 0 1200 64" fill="none" className="h-12 w-full text-ink-900/15">
        <path
          d="M0 54 Q180 48 320 34 T620 42 T910 24 T1200 50"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="910" cy="24" r="3.5" fill="#C85A32" fillOpacity="0.7" />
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
      className="group relative block w-full overflow-hidden rounded-2xl border border-ink-900/10 bg-paper-100/70 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-terracotta-500/40 hover:shadow-xl hover:shadow-ink-900/5"
    >
      {id === 'tracelock' && (
        <svg viewBox="0 0 520 320" fill="none" className="w-full" aria-hidden="true">
          <rect width="520" height="320" rx="14" fill="#F7F4EE" />
          {/* Rising sun */}
          <circle cx="410" cy="86" r="42" fill="#C85A32" fillOpacity="0.16" />
          <circle cx="410" cy="86" r="24" fill="#C85A32" fillOpacity="0.82" />
          {/* Alpine silhouette */}
          <path d="M20 250 L145 140 L235 205 L330 120 L465 250 Z" fill="#4A6B5D" fillOpacity="0.14" />
          <path
            d="M20 250 L145 140 L235 205 L330 120 L465 250"
            stroke="#1D2228"
            strokeWidth="1.6"
            strokeOpacity="0.65"
            strokeLinejoin="round"
          />
          {/* Cryptographic chain nodes */}
          <line x1="88" y1="215" x2="260" y2="215" stroke="#C85A32" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="260" y1="215" x2="432" y2="215" stroke="#C85A32" strokeWidth="1.5" strokeDasharray="4 4" />
          {[
            { x: 88, label: 'TRC-1012' },
            { x: 260, label: 'SHA-256' },
            { x: 432, label: 'QUAI ANCHOR' },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x - 52}
                y="196"
                width="104"
                height="38"
                rx="8"
                fill="#F7F4EE"
                stroke="#1D2228"
                strokeOpacity="0.35"
              />
              <text
                x={node.x}
                y="219"
                textAnchor="middle"
                fill="#1D2228"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
          <text x="28" y="38" fill="#6A717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            EVIDENCE INTEGRITY // RFC 8785 + WORM
          </text>
        </svg>
      )}

      {id === 'webmcp' && (
        <svg viewBox="0 0 520 320" fill="none" className="w-full" aria-hidden="true">
          <rect width="520" height="320" rx="14" fill="#F7F4EE" />
          {/* Serene arch & orbital rings */}
          <circle cx="260" cy="155" r="88" stroke="#4A6B5D" strokeOpacity="0.25" strokeWidth="1.2" />
          <circle cx="260" cy="155" r="56" stroke="#C85A32" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="5 5" />
          <circle cx="260" cy="155" r="18" fill="#C85A32" fillOpacity="0.85" />
          {/* Tool nodes */}
          <rect x="64" y="78" width="132" height="36" rx="8" fill="#EFEAE0" stroke="#1D2228" strokeOpacity="0.25" />
          <text x="130" y="100" textAnchor="middle" fill="#1D2228" fontSize="11" fontFamily="JetBrains Mono, monospace">
            ask_question()
          </text>
          <rect x="324" y="78" width="132" height="36" rx="8" fill="#EFEAE0" stroke="#1D2228" strokeOpacity="0.25" />
          <text x="390" y="100" textAnchor="middle" fill="#1D2228" fontSize="11" fontFamily="JetBrains Mono, monospace">
            wait_for_answer()
          </text>
          <rect x="186" y="242" width="148" height="36" rx="8" fill="#EFEAE0" stroke="#4A6B5D" strokeOpacity="0.5" />
          <text x="260" y="264" textAnchor="middle" fill="#1D2228" fontSize="11" fontFamily="JetBrains Mono, monospace">
            evaluate_answer()
          </text>
          <text x="28" y="38" fill="#6A717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            WEBMCP // 9 AGENT-NATIVE TOOLS
          </text>
        </svg>
      )}

      {id === 'detective' && (
        <svg viewBox="0 0 520 320" fill="none" className="w-full" aria-hidden="true">
          <rect width="520" height="320" rx="14" fill="#F7F4EE" />
          {/* Misty valley & pine silhouettes */}
          <path d="M24 250 Q140 185 260 220 T500 205 L500 265 L24 265 Z" fill="#4A6B5D" fillOpacity="0.14" />
          {/* Compass / constellation */}
          <circle cx="388" cy="128" r="54" stroke="#1D2228" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M388 86 L396 120 L430 128 L396 136 L388 170 L380 136 L346 128 L380 120 Z" fill="#C85A32" fillOpacity="0.78" />
          {/* Mission lines */}
          <rect x="36" y="88" width="230" height="122" rx="10" fill="#EFEAE0" stroke="#1D2228" strokeOpacity="0.2" />
          <text x="54" y="118" fill="#6A717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            $ python3 number_converter.py
          </text>
          <text x="54" y="144" fill="#1D2228" fontSize="12" fontFamily="JetBrains Mono, monospace">
            42 → 0b101010 · 0x2a
          </text>
          <text x="54" y="174" fill="#4A6B5D" fontSize="11" fontFamily="JetBrains Mono, monospace">
            [✓] 9 Systems Missions
          </text>
          <text x="28" y="38" fill="#6A717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            SYSTEMS &amp; NETWORKING // PYTHON 3
          </text>
        </svg>
      )}

      <div className="mt-4 flex items-center justify-between text-xs font-medium text-ink-500 transition-colors group-hover:text-terracotta-600">
        <span>Click to inspect architecture &amp; highlights</span>
        <span aria-hidden="true">↗</span>
      </div>
    </button>
  );
}

export function FooterHorizon() {
  return (
    <div aria-hidden="true" className="relative -mb-1 w-full overflow-hidden bg-paper-50">
      <svg viewBox="0 0 1440 160" fill="none" className="block w-full">
        {/* Distant mist ridge */}
        <path
          d="M0 95 Q240 45 520 88 T1040 65 T1440 92 L1440 160 L0 160 Z"
          fill="#4A6B5D"
          fillOpacity="0.18"
        />
        {/* Deep twilight ink horizon */}
        <path
          d="M0 118 Q320 68 680 110 T1220 82 T1440 105 L1440 160 L0 160 Z"
          fill="#131720"
        />
        {/* Glowing moon above horizon */}
        <circle cx="1140" cy="48" r="18" fill="#EFEAE0" stroke="#C85A32" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
