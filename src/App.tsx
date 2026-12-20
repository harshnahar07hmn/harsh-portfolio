import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { CAPABILITIES, PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import { ProjectVisual } from './components/ProjectVisual';
import { ProjectModal } from './components/ProjectModal';
import { CustomCursor } from './components/CustomCursor';
import { AmbientCanvas } from './components/AmbientCanvas';
import { useReveal } from './hooks/useReveal';

function RevealBlock({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

const MARQUEE_ITEMS = [
  'TRACELOCK',
  'WEBMCP',
  'DIGITAL DETECTIVE',
  'WORLDQUANT BRAIN',
  'TYPESCRIPT',
  'NEXT.JS 15',
  'REACT 19',
  'PYTHON 3',
  'SHA-256 INTEGRITY',
  'OPEN SOURCE',
];

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="relative min-h-screen bg-obsidian-950 text-zinc-100 obsidian-atmosphere overflow-x-clip">
      <CustomCursor />
      <AmbientCanvas />

      {/* Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-amberaccent-400 via-cyanaccent-400 to-amberaccent-400 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/60 bg-obsidian-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="font-serif text-3xl font-semibold tracking-tight text-zinc-50 transition-colors hover:text-amberaccent-400"
          >
            Harsh<span className="text-amberaccent-400">.</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 text-sm font-medium">
            <a href="#projects" className="text-zinc-300 transition-colors hover:text-amberaccent-400">
              Projects
            </a>
            <a
              href="#skills"
              className="hidden text-zinc-300 transition-colors hover:text-amberaccent-400 sm:inline"
            >
              Capabilities
            </a>
            <a href="#about" className="text-zinc-300 transition-colors hover:text-amberaccent-400">
              About
            </a>
            <a href="#contact" className="text-zinc-300 transition-colors hover:text-amberaccent-400">
              Contact
            </a>
            <div className="hidden h-4 w-px bg-zinc-800 sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on GitHub"
                className="rounded-lg border border-transparent p-2 text-zinc-400 transition-colors hover:border-zinc-800 hover:bg-obsidian-900 hover:text-zinc-100"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on LinkedIn"
                className="rounded-lg border border-transparent p-2 text-zinc-400 transition-colors hover:border-zinc-800 hover:bg-obsidian-900 hover:text-zinc-100"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-obsidian-900/90 px-4 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400 ambient-pulse" />
                <span>B.TECH CS &amp; AI · NEWTON SCHOOL OF TECHNOLOGY</span>
              </div>

              <h1 className="mt-7 font-serif text-6xl font-semibold leading-[0.96] tracking-tight text-zinc-50 sm:text-8xl">
                Harsh Nahar<span className="text-amberaccent-400">.</span>
              </h1>

              <p className="mt-6 max-w-xl font-serif text-2xl italic leading-snug text-zinc-300 sm:text-3xl">
                {PROFILE.tagline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#projects"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-2 rounded-full bg-amberaccent-400 px-7 py-3.5 text-sm font-semibold text-obsidian-950 shadow-lg shadow-amberaccent-400/15 transition-all hover:-translate-y-0.5 hover:bg-amberaccent-500"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 border-b border-zinc-700 pb-1 text-sm font-medium text-zinc-300 transition-colors hover:border-amberaccent-400 hover:text-zinc-50"
                >
                  About Me
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Identity & Telemetry Card */}
            <div className="lg:col-span-5">
              <div
                onMouseMove={handleCardMouseMove}
                className="spotlight-card rounded-2xl border border-zinc-800/90 bg-obsidian-900/90 p-6 shadow-2xl backdrop-blur-md transition-colors hover:border-zinc-700"
              >
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                    <Terminal className="h-4 w-4 text-amberaccent-400" aria-hidden="true" />
                    <span>ENGINEER PROFILE // BENGALURU</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                    ACTIVE
                  </span>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-zinc-800/60 pb-3">
                    <dt className="font-mono text-xs text-zinc-500">DEGREE</dt>
                    <dd className="text-right font-medium text-zinc-200">B.Tech in CS &amp; AI</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-zinc-800/60 pb-3">
                    <dt className="font-mono text-xs text-zinc-500">INSTITUTION</dt>
                    <dd className="text-right font-medium text-zinc-200">Newton School of Technology</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-zinc-800/60 pb-3">
                    <dt className="font-mono text-xs text-zinc-500">FOCUS</dt>
                    <dd className="text-right font-medium text-zinc-200">
                      Full-Stack · Open Source · WorldQuant
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-xs text-zinc-500">SHIPPED</dt>
                    <dd className="text-right font-mono text-xs text-amberaccent-400">
                      TRACELOCK · WebMCP · Digital Detective
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Kinetic Tech Ticker */}
        <div
          aria-hidden="true"
          className="border-y border-zinc-800/70 bg-obsidian-900/50 py-3.5 overflow-hidden"
        >
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-mono text-xs tracking-widest text-zinc-400">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-10">
                <span>{item}</span>
                <span className="text-amberaccent-400">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected Projects */}
        <section id="projects" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <RevealBlock className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
                Selected Work
              </span>
              <h2 className="mt-2 font-serif text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
                Featured Projects<span className="text-amberaccent-400">.</span>
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Systems, hackathon builds, and engineering foundations shipped with verifiable demos and clean architecture.
              </p>
            </RevealBlock>

            <div className="mt-16 space-y-24">
              {PROJECTS.map((project, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <RevealBlock key={project.id}>
                    <article className="grid items-center gap-10 lg:grid-cols-12">
                      <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                        <ProjectVisual
                          id={project.id}
                          onOpen={() => setSelectedProject(project)}
                        />
                      </div>

                      <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <span className="text-amberaccent-400">{project.index}</span>
                          <span className="h-px w-8 bg-zinc-700" aria-hidden="true" />
                          <span className="text-zinc-400">{project.badge}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
                          {project.title}
                          <span className="text-amberaccent-400">.</span>
                        </h3>

                        <p className="mt-1.5 text-sm font-medium text-cyanaccent-400">
                          {project.role}
                        </p>

                        <p className="mt-4 text-base leading-relaxed text-zinc-300">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-zinc-800 bg-obsidian-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-obsidian-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all hover:-translate-y-0.5 hover:border-amberaccent-400 hover:text-amberaccent-400"
                          >
                            Architecture &amp; Details
                          </button>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="DEMO"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-amberaccent-400 px-4 py-2.5 text-sm font-semibold text-obsidian-950 transition-all hover:-translate-y-0.5 hover:bg-amberaccent-500"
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
                              data-cursor="CODE"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-zinc-600 hover:text-zinc-50"
                            >
                              <Github className="h-4 w-4" aria-hidden="true" />
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </section>

        {/* Capabilities & Tech Stack */}
        <section id="skills" className="border-t border-zinc-800/80 bg-obsidian-900/40 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <RevealBlock>
              <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
                Capabilities
              </span>
              <h2 className="mt-2 font-serif text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
                Technical Stack<span className="text-amberaccent-400">.</span>
              </h2>
            </RevealBlock>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((cap) => (
                <RevealBlock key={cap.label}>
                  <div
                    onMouseMove={handleCardMouseMove}
                    className="spotlight-card h-full rounded-2xl border border-zinc-800 bg-obsidian-950/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700"
                  >
                    <div className="font-mono text-xs text-amberaccent-400">{cap.label}</div>
                    <h3 className="mt-2 font-serif text-3xl font-semibold text-zinc-50">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cap.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cap.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-zinc-800 bg-obsidian-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="border-t border-zinc-800/80 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <RevealBlock className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
                  Background
                </span>
                <h2 className="mt-2 font-serif text-5xl font-semibold tracking-tight text-zinc-50">
                  About<span className="text-amberaccent-400">.</span>
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-zinc-300">{PROFILE.about}</p>
              </div>

              <div className="border-t border-zinc-800 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Education
                </div>
                <div className="mt-2 font-semibold text-zinc-100">B.Tech in CS &amp; AI</div>
                <div className="text-sm text-zinc-400">{PROFILE.institution}</div>
                <div className="mt-5 font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Location
                </div>
                <div className="mt-1 text-sm text-zinc-300">{PROFILE.location}</div>
              </div>
            </RevealBlock>
          </div>
        </section>
      </main>

      {/* Contact / Footer */}
      <footer id="contact" className="relative z-10 border-t border-zinc-800 bg-obsidian-950 py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <RevealBlock>
            <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
              — Connect —
            </span>
            <h2 className="mt-4 font-serif text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
              Let&apos;s build something rigorous<span className="text-amberaccent-400">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-zinc-400">
              Open to engineering collaborations, open-source projects, and quantitative research discussions.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-obsidian-950 transition-all hover:-translate-y-0.5 hover:bg-amberaccent-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-zinc-600"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-zinc-600"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            <p className="mt-14 font-mono text-xs text-zinc-600">
              © 2026 {PROFILE.name} · Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </RevealBlock>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
