import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { CAPABILITIES, PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import { ProjectVisual } from './components/ProjectVisual';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-obsidian-950 text-zinc-100 obsidian-grid">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/70 bg-obsidian-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="font-serif text-2xl tracking-tight text-zinc-50 transition-colors hover:text-amberaccent-400"
          >
            HARSH<span className="text-amberaccent-400">.</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
            <a href="#projects" className="text-zinc-300 transition-colors hover:text-zinc-50">
              Projects
            </a>
            <a href="#skills" className="hidden text-zinc-300 transition-colors hover:text-zinc-50 sm:inline">
              Capabilities
            </a>
            <a href="#about" className="text-zinc-300 transition-colors hover:text-zinc-50">
              About
            </a>
            <a href="#contact" className="text-zinc-300 transition-colors hover:text-zinc-50">
              Contact
            </a>
            <div className="hidden h-4 w-px bg-zinc-800 sm:block" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on GitHub"
                className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800/70 hover:text-zinc-100"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harsh Nahar on LinkedIn"
                className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800/70 hover:text-zinc-100"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 reveal-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-obsidian-900/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 ambient-pulse" />
                <span>B.TECH CS &amp; AI · NEWTON SCHOOL OF TECHNOLOGY</span>
              </div>

              <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-zinc-50 sm:text-7xl">
                Harsh Nahar<span className="text-amberaccent-400">.</span>
              </h1>

              <p className="mt-5 max-w-xl font-serif text-2xl italic leading-snug text-zinc-300 sm:text-3xl">
                {PROFILE.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-amberaccent-400 px-6 py-3 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-amberaccent-500"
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
            <div className="lg:col-span-5 reveal-up">
              <div className="rounded-2xl border border-zinc-800 bg-obsidian-900/90 p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                    <Terminal className="h-4 w-4 text-amberaccent-400" aria-hidden="true" />
                    <span>ENGINEER PROFILE // BENGALURU</span>
                  </div>
                  <span className="font-mono text-xs text-emerald-400">AVAILABLE</span>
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

        {/* Selected Projects */}
        <section id="projects" className="border-t border-zinc-800/80 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
                Selected Work
              </span>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-zinc-50 sm:text-5xl">
                Featured Projects<span className="text-amberaccent-400">.</span>
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Systems, hackathon builds, and engineering foundations shipped with verifiable demos and clean architecture.
              </p>
            </div>

            <div className="mt-16 space-y-20">
              {PROJECTS.map((project, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <article
                    key={project.id}
                    className="grid items-center gap-10 lg:grid-cols-12"
                  >
                    <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                      <ProjectVisual id={project.id} />
                    </div>

                    <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-amberaccent-400">{project.index}</span>
                        <span className="h-px w-6 bg-zinc-700" aria-hidden="true" />
                        <span className="text-zinc-400">{project.badge}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-3xl tracking-tight text-zinc-50 sm:text-4xl">
                        {project.title}
                        <span className="text-amberaccent-400">.</span>
                      </h3>

                      <p className="mt-1 text-sm font-medium text-cyanaccent-400">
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

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-obsidian-900 px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-amberaccent-400 hover:text-amberaccent-400"
                        >
                          Architecture &amp; Details
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-amberaccent-400 px-4 py-2 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-amberaccent-500"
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
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-50"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Capabilities & Tech Stack */}
        <section id="skills" className="border-t border-zinc-800/80 bg-obsidian-900/40 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
              Capabilities
            </span>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-zinc-50 sm:text-5xl">
              Technical Stack<span className="text-amberaccent-400">.</span>
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.label}
                  className="rounded-2xl border border-zinc-800 bg-obsidian-950/90 p-6 transition-colors hover:border-zinc-700"
                >
                  <div className="font-mono text-xs text-amberaccent-400">{cap.label}</div>
                  <h3 className="mt-2 font-serif text-2xl text-zinc-50">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cap.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cap.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-zinc-800 bg-obsidian-900 px-2 py-1 font-mono text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="border-t border-zinc-800/80 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
                  Background
                </span>
                <h2 className="mt-2 font-serif text-4xl tracking-tight text-zinc-50">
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
            </div>
          </div>
        </section>
      </main>

      {/* Contact / Footer */}
      <footer id="contact" className="border-t border-zinc-800 bg-obsidian-950 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
            — Connect —
          </span>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-zinc-50 sm:text-5xl">
            Let&apos;s build something rigorous<span className="text-amberaccent-400">.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
            Open to engineering collaborations, open-source projects, and quantitative research discussions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-amberaccent-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          <p className="mt-12 font-mono text-xs text-zinc-600">
            © 2026 {PROFILE.name} · Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
