import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { CAPABILITIES, PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import { ProjectModal } from './components/ProjectModal';
import {
  BrushDivider,
  DriftingClouds,
  FloatingPetals,
  FooterInkHorizon,
  HeroEnsoEmblem,
  ProjectIllustration,
} from './components/NatureArtwork';
import { useReveal } from './hooks/useReveal';

type SectionId = 'home' | 'about' | 'projects' | 'contact';

const NAV_ITEMS: { label: string; id: SectionId }[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-vermilion-600">
      <span aria-hidden="true" className="h-px w-7 bg-vermilion-500/60" />
      <span>{index}</span>
      <span className="text-ink-400" aria-hidden="true">
        /
      </span>
      <span>{label}</span>
    </div>
  );
}

function HankoSeal({ className = '', children = '花' }: { className?: string; children?: ReactNode }) {
  return (
    <span aria-hidden="true" className={`seal ${className}`}>
      {children}
    </span>
  );
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isPointerMoving, setIsPointerMoving] = useState(false);

  /* Scroll spy for the header nav */
  useEffect(() => {
    const onScroll = () => {
      const ids: SectionId[] = ['home', 'about', 'projects', 'contact'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 220) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Subtle pointer parallax for the hero ensō emblem */
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    let frame = 0;
    let idleTimer: number | undefined;
    let nextX = 0;
    let nextY = 0;

    const onMove = (e: MouseEvent) => {
      nextX = (e.clientX / window.innerWidth - 0.5) * 2;
      nextY = (e.clientY / window.innerHeight - 0.5) * 2;
      setIsPointerMoving(true);

      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setIsPointerMoving(false);
        setParallax({ x: 0, y: 0 });
      }, 240);

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          setParallax({ x: nextX, y: nextY });
          frame = 0;
        });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (frame) window.cancelAnimationFrame(frame);
      if (idleTimer) window.clearTimeout(idleTimer);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="washi-bg relative flex min-h-screen flex-col text-ink-900">
      {/* Ambient Washi layers */}
      <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-0" />
      <DriftingClouds />
      <FloatingPetals />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ------------------------------- Header ------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-ink-900/10 bg-paper-50/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4">
          <a
            href="#home"
            className="group flex items-center gap-2.5 rounded-md"
            aria-label="Harsh Nahar — back to top"
          >
            <HankoSeal className="h-8 w-8 -rotate-3 rounded-[7px] text-sm transition-transform duration-300 group-hover:rotate-3">
              花
            </HankoSeal>
            <span className="hidden font-serif text-2xl font-semibold leading-none tracking-tight text-ink-900 sm:inline">
              Harsh Nahar<span className="text-vermilion-500">.</span>
            </span>
            <span className="font-serif text-xl font-semibold leading-none tracking-tight text-ink-900 sm:hidden">
              Harsh<span className="text-vermilion-500">.</span>
            </span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-active={isActive}
                  aria-current={isActive ? 'true' : undefined}
                  className={`nav-link rounded-full px-2.5 py-1.5 text-[13px] font-medium sm:px-3.5 sm:text-sm ${
                    item.id === 'home' ? 'hidden sm:inline-block' : ''
                  } ${isActive ? 'text-vermilion-600' : 'text-ink-600 hover:text-ink-900'}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1">
        {/* -------------------------------- Hero -------------------------------- */}
        <section id="home" className="relative scroll-mt-24 overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-24">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-vermilion-600 sm:text-xs">
                  <span aria-hidden="true" className="h-px w-7 bg-vermilion-500/60" />
                  B.Tech CS &amp; AI · Bengaluru
                </p>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="mt-5 font-serif text-[3.6rem] font-semibold leading-[0.88] tracking-tight text-ink-950 sm:text-[5.5rem] lg:text-[6.6rem]">
                  Harsh
                  <span className="block">
                    Nahar<span className="text-vermilion-500">.</span>
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={180}>
                <p className="mt-7 max-w-xl font-serif text-2xl italic leading-snug text-ink-700 sm:text-[1.75rem]">
                  Building full-stack systems, open-source tools, and quantitative research — with
                  clarity and restraint.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-600 sm:text-base">
                  I&apos;m an undergraduate at Newton School of Technology focused on practical
                  full-stack applications, tamper-evident security architectures, and systematic
                  alpha research with WorldQuant.
                </p>
              </Reveal>

              <Reveal delay={340}>
                <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#projects"
                    className="lift inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 shadow-lg shadow-ink-900/15 hover:bg-vermilion-600"
                  >
                    Explore selected work
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#about"
                    className="lift inline-flex items-center gap-2 rounded-full border border-ink-900/20 bg-paper-100/50 px-6 py-3 text-sm font-medium text-ink-900 hover:border-vermilion-500/60 hover:text-vermilion-600"
                  >
                    About me
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={420}>
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
                  <span className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vermilion-500/60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-vermilion-500" />
                    </span>
                    Open to internships &amp; roles
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-vermilion-500" aria-hidden="true" />
                    Bengaluru, India
                  </span>
                </div>
              </Reveal>
            </div>

            <div className="relative lg:col-span-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-y-1/2 select-none font-jp text-xs tracking-[0.5em] text-ink-400/70 [writing-mode:vertical-rl] lg:block"
              >
                墨と紙
              </span>
              <Reveal delay={200}>
                <HeroEnsoEmblem parallax={parallax} isMoving={isPointerMoving} />
              </Reveal>
            </div>
          </div>

          <div className="mx-auto hidden max-w-6xl justify-center pb-8 sm:flex">
            <div className="flex flex-col items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink-400">
                Scroll
              </span>
              <span className="scroll-line relative block h-10 w-px bg-ink-900/10" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* -------------------------------- About ------------------------------- */}
        <section id="about" className="scroll-mt-20 border-t border-ink-900/10 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionEyebrow index="01" label="About" />
              <h2 className="mt-4 max-w-2xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl">
                Quiet systems, sharp thinking<span className="text-vermilion-500">.</span>
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-7" delay={80}>
                <div className="space-y-4 text-[15px] leading-relaxed text-ink-600 sm:text-base">
                  <p>{PROFILE.about}</p>
                  <p>
                    Across hackathons and independent systems work, I gravitate toward projects where
                    correctness matters — whether that&apos;s forward-chaining SHA-256 audit logs in
                    TRACELOCK, wiring structured browser tool-calls in WebMCP, or inspecting OS and
                    network internals in Python.
                  </p>
                </div>

                <div className="mt-8 grid gap-6 border-t border-ink-900/10 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                      Education
                    </p>
                    <p className="mt-2 font-serif text-xl font-semibold text-ink-900">
                      B.Tech in CS &amp; AI
                    </p>
                    <p className="mt-0.5 text-sm text-ink-600">{PROFILE.institution}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                      Core interests
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      Full-Stack Engineering · Security &amp; Integrity · Open Source · WorldQuant
                      BRAIN
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-5" delay={160}>
                <aside className="washi-card relative h-full overflow-hidden rounded-2xl p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-3 select-none font-jp text-[8.5rem] leading-none text-ink-900/[0.05]"
                  >
                    道
                  </span>
                  <div className="relative flex items-center justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-vermilion-600">
                      At a glance
                    </p>
                    <HankoSeal className="h-9 w-9 rotate-3 rounded-lg text-base">誠</HankoSeal>
                  </div>

                  <dl className="relative mt-5 space-y-3.5 text-sm">
                    {[
                      ['Currently', 'B.Tech CS & AI undergraduate'],
                      ['Base', 'Bengaluru, India'],
                      ['Building', 'Full-stack · Security · Quant research'],
                      ['Open to', 'Internships, OSS & hackathon teams'],
                    ].map(([label, value]) => (
                      <div key={label} className="border-b border-ink-900/[0.07] pb-3.5 last:border-b-0 last:pb-0">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
                          {label}
                        </dt>
                        <dd className="mt-1 text-ink-800">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="relative mt-6 grid grid-cols-3 gap-3 border-t border-ink-900/10 pt-5 text-center">
                    {[
                      ['03', 'Projects'],
                      ['09', 'Browser tools'],
                      ['09', 'Systems missions'],
                    ].map(([value, label]) => (
                      <div key={label}>
                        <div className="font-serif text-3xl font-semibold leading-none text-vermilion-500">
                          {value}
                        </div>
                        <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-500">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                </aside>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((cap, index) => (
                <Reveal key={cap.label} delay={index * 110}>
                  <article className="washi-card washi-card-hover group h-full rounded-2xl p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion-600">
                        {cap.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rotate-45 rounded-[1px] bg-vermilion-500/50 transition-transform duration-500 group-hover:rotate-90 group-hover:bg-vermilion-500"
                      />
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-ink-950">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{cap.description}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {cap.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-ink-900/10 bg-paper-50/70 px-2.5 py-0.5 font-mono text-[10.5px] text-ink-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <BrushDivider />

        {/* ------------------------------- Projects ------------------------------ */}
        <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="projects-zone rounded-3xl border border-vermilion-500/15 bg-paper-50/45 p-6 backdrop-blur-sm sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal>
                <SectionEyebrow index="02" label="Selected work" />
                <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl">
                  Projects<span className="text-vermilion-500">.</span>
                </h2>
                <p className="mt-3 max-w-xl font-serif text-lg italic leading-relaxed text-ink-600 sm:text-xl">
                  A focused collection of shipped builds, hackathon platforms, and systems tooling.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400 sm:inline">
                  (03) Case studies
                </span>
              </Reveal>
            </div>

            <div className="mt-12 space-y-8 sm:space-y-10">
              {PROJECTS.map((project, index) => (
                <Reveal key={project.id} delay={index * 70}>
                  <article className="washi-card washi-card-hover group relative overflow-hidden rounded-3xl p-6 sm:p-9">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-3 right-5 hidden select-none font-serif text-[7rem] font-semibold leading-none text-ink-900/[0.045] sm:block"
                    >
                      {project.index}
                    </span>

                    <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                      <div className="lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
                          <span className="text-vermilion-600">{project.index}</span>
                          <span className="text-ink-300" aria-hidden="true">
                            /
                          </span>
                          <span className="text-ink-500">{project.badge}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-950 transition-colors group-hover:text-vermilion-600 sm:text-4xl">
                          {project.title}
                          <span className="text-vermilion-500">.</span>
                        </h3>

                        <p className="mt-1.5 font-serif text-lg italic leading-snug text-ink-500">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-[15px]">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-ink-900/10 bg-paper-50/70 px-3 py-1 font-mono text-[11px] text-ink-600"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="lift inline-flex items-center gap-1.5 rounded-full bg-vermilion-500 px-5 py-2.5 text-sm font-medium text-paper-50 shadow-lg shadow-vermilion-500/20 hover:bg-vermilion-600"
                            >
                              Live Demo
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="lift inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-paper-100/50 px-5 py-2.5 text-sm font-medium text-ink-900 hover:border-vermilion-500/50 hover:text-vermilion-600"
                            >
                              <Github className="h-4 w-4" aria-hidden="true" />
                              GitHub
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="lift inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-transparent px-4 py-2.5 text-sm font-medium text-ink-700 hover:border-vermilion-500/50 hover:text-vermilion-600"
                          >
                            Architecture details
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <ProjectIllustration
                          id={project.id}
                          onOpen={() => setSelectedProject(project)}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            </div>
          </div>
        </section>

        <BrushDivider />

        {/* -------------------------------- Contact ------------------------------ */}
        <section id="contact" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-vermilion-500/[0.07] blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionEyebrow index="03" label="Contact" />
                  <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-6xl">
                    Let&apos;s connect<span className="text-vermilion-500">.</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-600 sm:text-base">
                    Open to software engineering roles, open-source collaborations, hackathon builds,
                    and quantitative research conversations. The inbox is always open.
                  </p>
                </Reveal>

                <Reveal delay={120}>
                  <div className="mt-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">
                      Direct email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-2 inline-block break-all font-serif text-2xl font-medium italic text-ink-950 underline decoration-vermilion-500/40 decoration-2 underline-offset-[10px] transition-colors hover:text-vermilion-600 hover:decoration-vermilion-500 sm:text-3xl"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="lift inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 hover:bg-vermilion-600"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send an email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="lift inline-flex items-center gap-2 rounded-full border border-ink-900/20 bg-paper-100/50 px-5 py-3 text-sm font-medium text-ink-900 hover:border-vermilion-500/60 hover:text-vermilion-600"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4 text-moss-500" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy address
                        </>
                      )}
                    </button>
                  </div>
                </Reveal>
              </div>

              <Reveal className="lg:col-span-5" delay={200}>
                <div className="washi-card relative h-full overflow-hidden rounded-2xl p-7">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">
                      Elsewhere
                    </p>
                    <HankoSeal className="h-9 w-9 -rotate-3 rounded-lg text-base">縁</HankoSeal>
                  </div>

                  <div className="mt-5 space-y-3">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lift group flex items-center justify-between gap-3 rounded-xl border border-ink-900/10 bg-paper-50/60 px-4 py-3.5 hover:border-vermilion-500/45"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 bg-paper-100 text-ink-800 transition-colors group-hover:border-vermilion-500/40 group-hover:text-vermilion-600">
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-ink-900">GitHub</span>
                          <span className="block font-mono text-[11px] text-ink-500">
                            @harshnahar07hmn
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion-600"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lift group flex items-center justify-between gap-3 rounded-xl border border-ink-900/10 bg-paper-50/60 px-4 py-3.5 hover:border-vermilion-500/45"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 bg-paper-100 text-ink-800 transition-colors group-hover:border-vermilion-500/40 group-hover:text-vermilion-600">
                          <Linkedin className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-ink-900">LinkedIn</span>
                          <span className="block font-mono text-[11px] text-ink-500">
                            Harsh Nahar
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion-600"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="lift group flex items-center justify-between gap-3 rounded-xl border border-ink-900/10 bg-paper-50/60 px-4 py-3.5 hover:border-vermilion-500/45"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 bg-paper-100 text-ink-800 transition-colors group-hover:border-vermilion-500/40 group-hover:text-vermilion-600">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-ink-900">Email</span>
                          <span className="block font-mono text-[11px] text-ink-500">
                            Usually replies within a day
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion-600"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  <p className="mt-6 border-t border-ink-900/10 pt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-400">
                    Bengaluru, India · IST (UTC+5:30)
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------- Twilight ink footer ------------------------- */}
      <footer className="relative z-10 mt-6 bg-twilight-950 text-paper-200">
        <FooterInkHorizon />
        <div className="mx-auto max-w-6xl px-6 pb-10">
          <div className="flex flex-col justify-between gap-8 border-b border-paper-100/10 pb-8 sm:flex-row sm:items-center">
            <a href="#home" className="flex items-center gap-3 rounded-md" aria-label="Harsh Nahar — back to top">
              <HankoSeal className="h-9 w-9 -rotate-3 rounded-lg text-base">花</HankoSeal>
              <span className="font-serif text-2xl font-semibold tracking-tight text-paper-50">
                Harsh Nahar<span className="text-vermilion-500">.</span>
              </span>
            </a>

            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-paper-300/70 transition-colors hover:text-paper-50"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="lift flex h-9 w-9 items-center justify-center rounded-full border border-paper-100/15 text-paper-200/80 hover:border-vermilion-500/70 hover:text-vermilion-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="lift flex h-9 w-9 items-center justify-center rounded-full border border-paper-100/15 text-paper-200/80 hover:border-vermilion-500/70 hover:text-vermilion-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="lift flex h-9 w-9 items-center justify-center rounded-full border border-paper-100/15 text-paper-200/80 hover:border-vermilion-500/70 hover:text-vermilion-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper-300/40 sm:flex-row sm:items-center">
            <span>© 2026 {PROFILE.name} · Bengaluru, India</span>
            <span>Ink · Paper · Restraint</span>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
