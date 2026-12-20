import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor || null);
        setIsPointerHover(true);
      } else if (target?.closest('a, button, [role="button"]')) {
        setLabel(null);
        setIsPointerHover(true);
      } else {
        setLabel(null);
        setIsPointerHover(false);
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Trailing outer ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 -ml-5 -mt-5 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          label
            ? 'h-16 w-16 -ml-8 -mt-8 border-amberaccent-400/80 bg-amberaccent-400/15 backdrop-blur-sm'
            : isPointerHover
              ? 'h-12 w-12 -ml-6 -mt-6 border-amberaccent-400/70 bg-amberaccent-400/10'
              : 'h-9 w-9 -ml-[18px] -mt-[18px] border-zinc-400/40'
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold tracking-wider text-amberaccent-400">
            {label}
          </span>
        )}
      </div>

      {/* Crisp inner dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-amberaccent-400 transition-opacity duration-150 ${
          label ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
