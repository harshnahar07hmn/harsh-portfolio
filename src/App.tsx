import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import { ArcReactorHero } from './components/StarkHudArtwork';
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

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="relative min-h-screen stark-ambient-bg text-slate-100 overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Clean Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-stark-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#about"
            className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-slate-50 transition-colors hover:text-arc-400"
          >
            <span className="h-2 w-2 rounded-full bg-arc-400 arc-pulse" />
            <span>
              Harsh<span className="text-crimson-500">.</span>
            </span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="text-slate-200 transition-colors hover:text-arc-400">
              About
            </a>
            <a href="#projects" className="text-slate-400 transition-colors hover:text-slate-100">
              Projects
            </a>
            <a href="#contact" className="text-slate-400 transition-colors hover:text-slate-100">
              Contact
            </a>
            <div className="hidden h-4 w-px bg-slate-800 sm:block" aria-hidden="true" />
            <div className="hidden items-center gap-3 sm:flex">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on GitHub"
                className="text-slate-400 transition-colors hover:text-arc-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on LinkedIn"
                className="text-slate-400 transition-colors hover:text-arc-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {/* 1. Opening About & Identity View */}
        <section id="about" className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:pb-24 sm:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-arc-400">
                About Me · Bengaluru
              </span>

              <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-slate-50 sm:text-7xl">
                Harsh Nahar<span className="text-crimson-500">.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.about}
              </p>

              <p className="mt-4 font-mono text-xs text-slate-400">
                React · Next.js · TypeScript · Python · SHA-256 · WorldQuant BRAIN
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-500"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-arc-400 hover:text-arc-300"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArcReactorHero />
            </div>
          </div>
        </section>

        {/* 2. Selected Projects (Clean, Spacious Cards) */}
        <section id="projects" className="border-t border-slate-800/70 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <RevealBlock>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-arc-400">
                Selected Work
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Projects<span className="text-crimson-500">.</span>
              </h2>
            </RevealBlock>

            <div className="mt-10 space-y-6">
              {PROJECTS.map((project) => (
                <RevealBlock key={project.id}>
                  <article className="group rounded-2xl border border-slate-800/90 bg-stark-900/75 p-6 transition-all duration-300 hover:border-arc-400/40 sm:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <span className="text-titanium-400">{project.index}</span>
                          <span className="text-slate-600">/</span>
                          <span className="text-arc-400">{project.badge}</span>
                        </div>

                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-slate-400">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-800 bg-stark-950 px-2.5 py-1 font-mono text-xs text-slate-300"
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
                            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-crimson-500"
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
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-stark-950 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-arc-400 hover:text-arc-300"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-sm font-medium text-slate-400 underline-offset-4 transition-colors hover:text-arc-300 hover:underline"
                        >
                          Architecture Details
                        </button>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 3. Minimal Contact Footer */}
      <footer id="contact" className="border-t border-slate-800/70 py-16">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <RevealBlock>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Let&apos;s connect<span className="text-crimson-500">.</span>
            </h2>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-arc-400 px-5 py-2.5 text-sm font-semibold text-stark-950 transition-colors hover:bg-arc-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-arc-400 hover:text-arc-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-arc-400 hover:text-arc-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            <p className="mt-10 font-mono text-xs text-slate-500">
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
