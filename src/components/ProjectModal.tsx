import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="project-dialog"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-amberaccent-400">
                {project.index} · {project.badge}
              </span>
              <h2
                id="project-modal-title"
                className="mt-1 font-serif text-3xl tracking-tight text-zinc-50 sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="rounded-lg border border-zinc-800 bg-obsidian-900 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-300">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Problem Statement
              </h3>
              <p className="mt-1.5">{project.problem}</p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                System Architecture
              </h3>
              <p className="mt-1.5">{project.architecture}</p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Key Highlights
              </h3>
              <ul className="mt-2 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amberaccent-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Tech Stack
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-800 pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-amberaccent-400 px-4 py-2.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-amberaccent-500"
              >
                Open Live Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-obsidian-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View Source on GitHub
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
