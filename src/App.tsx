import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { CAPABILITIES, PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import { ProjectModal } from './components/ProjectModal';
import { useReveal } from './hooks/useReveal';

type SectionId = 'home' | 'about' | 'projects' | 'contact';

function RevealBlock({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`page-enter transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-95'} ${className}`}>
      {children}
    </div>
  );
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => {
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const navItems: { label: string; id: SectionId }[] = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <div className="relative flex min-h-screen flex-col crimson-white-fade text-ink-900">
      <div aria-hidden="true" className="paper-grain pointer-events-none fixed inset-0 z-0" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-30 border-b border-crimson-600/10 bg-alabaster-50/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="pop-interactive rounded-md px-1 font-serif text-2xl font-semibold tracking-tight text-ink-900 hover:text-crimson-600"
          >
            Harsh<span className="text-crimson-600">.</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-3 text-sm font-medium sm:gap-5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`pop-interactive rounded-full px-3 py-1 ${
                    isActive
                      ? 'bg-crimson-600/10 text-crimson-700'
                      : 'text-ink-600 hover:bg-white/70 hover:text-ink-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1">
        {/* 1. HOME */}
        <section id="home" className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pb-24 sm:pt-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-crimson-600">
              B.Tech CS &amp; AI · Bengaluru
            </span>

            <h1 className="mt-5 font-serif text-6xl font-semibold leading-[0.95] tracking-tight text-ink-900 sm:text-8xl">
              Harsh Nahar<span className="text-crimson-600">.</span>
            </h1>

            <p className="mt-6 font-serif text-2xl italic leading-relaxed text-ink-600 sm:text-3xl">
              Designing reliable software systems, open-source tooling, and quantitative research—with clarity and restraint.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-600">
              I&apos;m an undergraduate at Newton School of Technology focused on building practical full-stack applications, tamper-evident security architectures, and exploring systematic alpha research with WorldQuant.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="pop-interactive inline-flex items-center gap-2 rounded-full bg-crimson-600 px-6 py-3 text-sm font-medium text-alabaster-50 hover:bg-crimson-700"
              >
                View Selected Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about"
                className="pop-interactive rounded-full border border-ink-900/15 bg-white/75 px-6 py-3 text-sm font-medium text-ink-900 hover:border-crimson-600 hover:text-crimson-600"
              >
                About Me
              </a>
            </div>
          </div>

          {/* Quick Project Jump List right on Home */}
          <div className="mt-16 border-t border-crimson-600/15 pt-8">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-400">
              Jump to Project
            </span>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {PROJECTS.map((project) => (
                <a
                  key={project.id}
                  href={`#project-${project.id}`}
                  className="pop-card group block rounded-xl border border-crimson-600/15 bg-white/70 p-4 backdrop-blur-sm hover:border-crimson-600/45"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-crimson-600">
                    <span>{project.index}</span>
                    <span className="transition-transform group-hover:translate-x-0.5">↓</span>
                  </div>
                  <div className="mt-1.5 font-serif text-xl font-semibold text-ink-900">
                    {project.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-600">{project.subtitle}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="border-t border-crimson-600/15 py-20 sm:py-24">
          <RevealBlock className="mx-auto max-w-5xl px-6">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-crimson-600">
              About
            </span>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              Background &amp; Focus<span className="text-crimson-600">.</span>
            </h2>

            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-ink-600 lg:col-span-7">
                <p>{PROFILE.about}</p>
                <p>
                  Across hackathons and independent systems work, I gravitate toward projects where correctness matters—whether that means forward-chaining SHA-256 audit logs in TRACELOCK, wiring structured browser tool-calls in WebMCP, or inspecting OS &amp; network internals in Python.
                </p>
              </div>

              <div className="border-t border-ink-900/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="font-mono text-xs uppercase tracking-wider text-ink-400">
                  Education
                </div>
                <div className="mt-2 font-semibold text-ink-900">B.Tech in CS &amp; AI</div>
                <div className="text-sm text-ink-600">{PROFILE.institution}</div>

                <div className="mt-6 font-mono text-xs uppercase tracking-wider text-ink-400">
                  Core Interests
                </div>
                <p className="mt-2 text-sm text-ink-600">
                  Full-Stack Engineering · Security &amp; Integrity · Open Source · WorldQuant BRAIN
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.label}
                  className="pop-interactive rounded-xl border border-crimson-600/10 bg-white/70 p-6 backdrop-blur-sm hover:border-crimson-600/35"
                >
                  <div className="font-mono text-xs text-crimson-600">{cap.label}</div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-ink-900">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{cap.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-ink-900/10 bg-alabaster-50 px-2.5 py-0.5 font-mono text-[11px] text-ink-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>
        </section>

        {/* 3. PROJECTS */}
        <section id="projects" className="border-t border-crimson-600/15 py-20 sm:py-24">
          <RevealBlock className="mx-auto max-w-5xl px-6">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-crimson-600">
              Selected Work
            </span>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              Projects<span className="text-crimson-600">.</span>
            </h2>
            <p className="mt-3 max-w-xl font-serif text-xl italic text-ink-600">
              A focused collection of shipped builds, hackathon platforms, and systems tooling.
            </p>

            <div className="mt-12 space-y-8">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  className="pop-card scroll-mt-24 rounded-2xl border border-crimson-600/15 bg-white/70 p-7 backdrop-blur-sm hover:border-crimson-600/45 sm:p-9"
                >
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-crimson-600">{project.index}</span>
                        <span className="text-ink-400">/</span>
                        <span className="text-ink-600">{project.badge}</span>
                      </div>

                      <h3 className="mt-2 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
                        {project.title}
                        <span className="text-crimson-600">.</span>
                      </h3>

                      <p className="mt-1 font-serif text-lg italic text-ink-600">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-ink-600 sm:text-base">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-ink-900/10 bg-alabaster-50 px-3 py-1 font-mono text-xs text-ink-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-3 md:flex-col md:items-end">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pop-interactive inline-flex items-center gap-1.5 rounded-full bg-crimson-600 px-5 py-2.5 text-sm font-medium text-alabaster-50 hover:bg-crimson-700"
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
                          className="pop-interactive inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-alabaster-50 px-5 py-2.5 text-sm font-medium text-ink-900 hover:border-crimson-600 hover:text-crimson-600"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          GitHub
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="pop-interactive rounded-full border border-ink-900/15 bg-white px-4 py-2 text-sm font-medium text-ink-700 hover:border-crimson-600 hover:text-crimson-600"
                      >
                        Architecture Details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </RevealBlock>
        </section>

        {/* 4. CONTACT */}
        <section id="contact" className="border-t border-crimson-600/15 py-20 sm:py-24">
          <RevealBlock className="mx-auto max-w-5xl px-6">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-crimson-600">
              Contact
            </span>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              Let&apos;s connect<span className="text-crimson-600">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600">
              Open to software engineering roles, open-source collaborations, hackathon builds, and quantitative research conversations.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="pop-card rounded-2xl border border-crimson-600/15 bg-white/70 p-7 backdrop-blur-sm hover:border-crimson-600/40">
                <div className="font-mono text-xs uppercase tracking-wider text-ink-400">
                  Direct Email
                </div>
                <div className="mt-2 font-serif text-2xl font-semibold text-ink-900">
                  {PROFILE.email}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="pop-interactive inline-flex items-center gap-2 rounded-full bg-crimson-600 px-5 py-2.5 text-sm font-medium text-alabaster-50 hover:bg-crimson-700"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="pop-interactive inline-flex items-center gap-2 rounded-full border border-ink-900/15 bg-alabaster-50 px-4 py-2.5 text-sm font-medium text-ink-900 hover:border-crimson-600"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy Address
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pop-card rounded-2xl border border-crimson-600/15 bg-white/70 p-7 backdrop-blur-sm hover:border-crimson-600/40">
                <div className="font-mono text-xs uppercase tracking-wider text-ink-400">
                  Profiles
                </div>
                <div className="mt-4 space-y-3">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pop-interactive flex items-center justify-between rounded-xl border border-ink-900/10 bg-alabaster-50 px-4 py-3 text-sm font-medium text-ink-900 hover:border-crimson-600 hover:text-crimson-600"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub (@harshnahar07hmn)
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pop-interactive flex items-center justify-between rounded-xl border border-ink-900/10 bg-alabaster-50 px-4 py-3 text-sm font-medium text-ink-900 hover:border-crimson-600 hover:text-crimson-600"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn (Harsh Nahar)
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-crimson-600/10 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-ink-400 sm:flex-row">
          <span className="font-mono">© 2026 {PROFILE.name} · Bengaluru</span>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pop-interactive rounded-full px-2.5 py-1 hover:text-crimson-600"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pop-interactive rounded-full px-2.5 py-1 hover:text-crimson-600"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="pop-interactive rounded-full px-2.5 py-1 hover:text-crimson-600"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
