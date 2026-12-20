import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  id: ProjectItem['id'];
  onOpen: () => void;
}

export function ProjectVisual({ id, onOpen }: ProjectVisualProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseMove={handleMouseMove}
      data-cursor="VIEW"
      aria-label={`Inspect ${id} architecture and details`}
      className="spotlight-card group w-full rounded-2xl border border-zinc-800/90 bg-obsidian-900/95 p-6 text-left shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-amberaccent-400/50"
    >
      {id === 'tracelock' && (
        <>
          <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ambient-pulse" />
              <span className="font-mono text-xs text-zinc-300">TRACELOCK // INTEGRITY LEDGER</span>
            </div>
            <span className="rounded bg-amberaccent-400/10 px-2 py-0.5 font-mono text-[11px] text-amberaccent-400">
              SHA-256 ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'TRC-1012', hash: '9f8e...4a21', status: 'SEALED' },
              { id: 'TRC-1013', hash: '3c7b...8e09', status: 'SEALED' },
              { id: 'TRC-1014', hash: 'a14d...f03c', status: 'QUAI ANCHORED' },
            ].map((block, idx) => (
              <div
                key={block.id}
                className="rounded-xl border border-zinc-800 bg-obsidian-950/90 p-3 transition-colors group-hover:border-zinc-700"
              >
                <div className="font-mono text-[10px] text-zinc-500">BLOCK #{idx + 12}</div>
                <div className="mt-1 font-mono text-xs font-semibold text-zinc-100">{block.id}</div>
                <div className="mt-1.5 font-mono text-[11px] text-cyanaccent-400">{block.hash}</div>
                <div className="mt-2 inline-block rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-400">
                  {block.status}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-800/70 bg-obsidian-950/70 px-3.5 py-2.5 font-mono text-[11px] text-zinc-400">
            <span>Hᵢ = SHA-256(Rᵢ || Hᵢ₋₁)</span>
            <span className="text-amberaccent-400">Cyprus-1 · Chain 15000</span>
          </div>
        </>
      )}

      {id === 'webmcp' && (
        <>
          <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyanaccent-400 ambient-pulse" />
              <span className="font-mono text-xs text-zinc-300">WEBMCP // AGENT TOOL BRIDGE</span>
            </div>
            <span className="rounded bg-cyanaccent-400/10 px-2 py-0.5 font-mono text-[11px] text-cyanaccent-400">
              9 TOOLS REGISTERED
            </span>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-obsidian-950/90 px-3.5 py-2.5 transition-colors group-hover:border-zinc-700">
              <span className="text-zinc-300">ask_next_question()</span>
              <span className="text-emerald-400">200 OK</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-amberaccent-400/35 bg-amberaccent-400/5 px-3.5 py-2.5">
              <span className="text-amberaccent-400">wait_for_answer()</span>
              <span className="text-amberaccent-400">await answerBridge</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-obsidian-950/90 px-3.5 py-2.5 transition-colors group-hover:border-zinc-700">
              <span className="text-zinc-300">evaluate_answer()</span>
              <span className="text-cyanaccent-400">score: 8.5 / 10</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-800/70 bg-obsidian-950/70 px-3.5 py-2.5 font-mono text-[11px] text-zinc-400">
            <span>Phase: profile → in_progress → review</span>
            <span className="text-zinc-300">Next.js 15</span>
          </div>
        </>
      )}

      {id === 'detective' && (
        <>
          <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amberaccent-400 ambient-pulse" />
              <span className="font-mono text-xs text-zinc-300">DIGITAL DETECTIVE // 9 MISSIONS</span>
            </div>
            <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
              PYTHON 3 · CLI
            </span>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-obsidian-950/90 p-4 font-mono text-xs leading-relaxed transition-colors group-hover:border-zinc-700">
            <div className="text-zinc-500">$ python3 number_converter.py</div>
            <div className="mt-1.5 text-zinc-300">
              Enter decimal integer: <span className="text-amberaccent-400">42</span>
            </div>
            <div className="mt-1.5 text-cyanaccent-400">
              Binary: 0b101010 &nbsp;|&nbsp; Hex: 0x2a
            </div>
            <div className="mt-3.5 border-t border-zinc-800/80 pt-3 text-[11px] text-zinc-400">
              [✓] 00-03 OS &amp; Terminal &nbsp; [✓] 04-06 Runtime &amp; Git &nbsp; [✓] 07-08 DNS &amp; Audit
            </div>
          </div>
        </>
      )}
    </button>
  );
}
