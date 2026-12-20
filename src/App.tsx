import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import {
  DriftingClouds,
  FloatingPetals,
  FooterInkHorizon,
  HeroEnsoEmblem,
  MountainDivider,
  ProjectIllustration,
} from './components/NatureArtwork';
import { ProjectModal } from './components/ProjectModal';
import { useReveal } from './hooks/useReveal';

function RevealBlock({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

type SectionId = 'home' | 'about' | 'projects' | 'contact';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);

      const ids: SectionId[] = ['home', 'about', 'projects', 'contact'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 240) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 16 });
  };

  const navLinkClass = (id: SectionId) =>
    activeSection === id
      ? 'border-b border-vermilion-500 pb-0.5 text-ink-900 transition-colors'
      : 'text-ink-700 transition-colors hover:text-ink-900';

  return (
    <div className="relative min-h-screen washi-bg text-ink-900 overflow-x-clip">
      {/* Subtle Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2px] bg-vermilion-500 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <DriftingClouds />
      <FloatingPetals />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Glass Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-ink-900/5 bg-paper-50/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="font-serif text-2xl font-semibold tracking-tight text-ink-900 transition-colors hover:text-vermilion-500"
          >
            HARSH<span className="text-vermilion-500">.</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 text-sm font-medium">
            <a href="#home" className={navLinkClass('home')}>
              Home
            </a>
            <a href="#about" className={navLinkClass('about')}>
              About
            </a>
            <a href="#projects" className={navLinkClass('projects')}>
              Projects
            </a>
            <a href="#contact" className={navLinkClass('contact')}>
              Contact
            </a>
            <div className="hidden h-4 w-px bg-ink-900/15 sm:block" aria-hidden="true" />
            <div className="hidden items-center gap-3 sm:flex">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on GitHub"
                className="text-ink-500 transition-colors hover:text-ink-900"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on LinkedIn"
                className="text-ink-500 transition-colors hover:text-ink-900"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {/* 1. Opening Hero Section */}
        <section
          id="home"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={() => setParallax({ x: 0, y: 0 })}
          className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pb-28 sm:pt-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span
                className="hero-stagger inline-block font-mono text-xs uppercase tracking-[0.22em] text-ink-500"
                style={{ animationDelay: '0ms' }}
              >
                CS &amp; AI · Open Source · WorldQuant
              </span>

              <h1
                className="hero-stagger mt-4 font-serif text-6xl font-semibold leading-[0.95] tracking-tight text-ink-900 sm:text-8xl"
                style={{ animationDelay: '100ms' }}
              >
                HARSH<span className="text-vermilion-500">.</span>
              </h1>

              <p
                className="hero-stagger mt-5 max-w-lg font-serif text-2xl italic leading-snug text-ink-700 sm:text-3xl"
                style={{ animationDelay: '200ms' }}
              >
                {PROFILE.tagline}
              </p>

              <div
                className="hero-stagger mt-8 flex flex-wrap items-center gap-6"
                style={{ animationDelay: '300ms' }}
              >
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 transition-all hover:-translate-y-0.5 hover:bg-vermilion-500"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 text-sm font-medium text-ink-700 transition-colors hover:border-vermilion-500 hover:text-ink-900"
                >
                  About Me
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-stagger lg:col-span-5" style={{ animationDelay: '180ms' }}>
              <HeroEnsoEmblem parallax={parallax} />
            </div>
          </div>
        </section>

        {/* 2. About Section (Below Hero) */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <RevealBlock className="grid gap-10 border-t border-ink-900/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h2 className="font-serif text-4xl font-semibold tracking-tight text-ink-900">
                About
              </h2>
              <div className="mt-3 h-0.5 w-10 bg-vermilion-500" />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-700">{PROFILE.about}</p>

              <div className="grid gap-4 pt-1 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                    Engineering &amp; Web
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink-900">
                    React · Next.js · TypeScript · Tailwind
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                    Systems &amp; Research
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink-900">
                    Python · SHA-256 · Git · WorldQuant BRAIN
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-ink-900/10 pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                Education
              </div>
              <div className="mt-2 font-semibold text-ink-900">B.Tech in CS &amp; AI</div>
              <div className="mt-0.5 text-sm text-ink-700">Newton School of Technology</div>
              <div className="mt-0.5 text-sm text-ink-500">{PROFILE.location}</div>
            </div>
          </RevealBlock>
        </section>

        <MountainDivider />

        {/* 3. Selected Projects */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <RevealBlock className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion-500">
              Selected Work
            </span>
            <h2 className="mt-2 font-serif text-5xl font-semibold tracking-tight text-ink-900 sm:text-6xl">
              Selected Projects<span className="text-vermilion-500">.</span>
            </h2>
            <p className="mt-3 font-serif text-xl italic text-ink-500">
              A few projects where I&apos;ve turned ideas into working systems.
            </p>
          </RevealBlock>

          <div className="mt-16 space-y-24">
            {PROJECTS.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <RevealBlock key={project.id}>
                  <article className="grid items-center gap-10 lg:grid-cols-12">
                    <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                      <ProjectIllustration
                        id={project.id}
                        onOpen={() => setSelectedProject(project)}
                      />
                    </div>

                    <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                      <div className="flex items-center gap-3 font-mono text-xs text-ink-500">
                        <span className="text-vermilion-500">{project.index}</span>
                        <span className="h-px w-6 bg-ink-900/20" aria-hidden="true" />
                        <span>{project.badge}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink-900">
                        {project.title}
                        <span className="text-vermilion-500">.</span>
                      </h3>

                      <p className="mt-2 font-serif text-xl italic text-ink-700">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-ink-700">
                        {project.summary}
                      </p>

                      <p className="mt-2 text-xs font-medium text-sage-600">{project.role}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-ink-900/10 bg-paper-100 px-3 py-1 font-mono text-xs text-ink-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-paper-50 transition-all hover:-translate-y-0.5 hover:bg-vermilion-500"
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/20 px-5 py-2.5 text-sm font-medium text-ink-900 transition-all hover:-translate-y-0.5 hover:border-ink-900"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="border-b border-ink-900/30 pb-0.5 text-sm font-medium text-ink-700 transition-colors hover:border-vermilion-500 hover:text-vermilion-600"
                        >
                          Architecture Details
                        </button>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </section>
      </main>

      {/* 4. Dark Ink Horizon Footer */}
      <FooterInkHorizon />
      <footer id="contact" className="relative z-10 bg-ink-950 pb-20 pt-10 text-paper-50">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <RevealBlock>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-paper-200/60">
              — Connect —
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-paper-50 sm:text-5xl">
              Let&apos;s build something intelligent<span className="text-vermilion-500">.</span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-paper-200 transition-colors hover:text-vermilion-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-paper-200 transition-colors hover:text-vermilion-500"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-paper-200 transition-colors hover:text-vermilion-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            </div>

            <p className="mt-12 font-mono text-xs text-paper-200/40">
              © 2026 {PROFILE.name} · Newton School of Technology, Bengaluru
            </p>
          </RevealBlock>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
