import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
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
        <div className="relative p-6 sm:p-9">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-2 select-none font-jp text-[7rem] leading-none text-ink-900/[0.045]"
          >
            墨
          </span>

          <div className="relative flex items-start justify-between gap-4 border-b border-ink-900/10 pb-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vermilion-600">
                {project.index} · {project.badge}
              </span>
              <h2
                id="project-modal-title"
                className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl"
              >
                {project.title}
                <span className="text-vermilion-500">.</span>
              </h2>
              <p className="mt-1 font-serif text-base italic text-ink-500">{project.subtitle}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
                {project.role}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="lift shrink-0 rounded-full border border-ink-900/15 bg-paper-100/80 p-2 text-ink-600 hover:border-vermilion-500/50 hover:text-vermilion-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative mt-6 space-y-6 text-sm leading-relaxed text-ink-700">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion-600">
                <span className="h-px w-4 bg-vermilion-500/60" aria-hidden="true" />
                Problem Statement
              </h3>
              <p className="mt-2 text-ink-700">{project.problem}</p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion-600">
                <span className="h-px w-4 bg-vermilion-500/60" aria-hidden="true" />
                System Architecture
              </h3>
              <p className="mt-2 text-ink-700">{project.architecture}</p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion-600">
                <span className="h-px w-4 bg-vermilion-500/60" aria-hidden="true" />
                Key Highlights
              </h3>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-ink-700">
                    <span className="mt-[7px] h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-vermilion-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion-600">
                <span className="h-px w-4 bg-vermilion-500/60" aria-hidden="true" />
                Tech Stack
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink-900/10 bg-paper-100/80 px-3 py-1 font-mono text-[11px] text-ink-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center gap-3 border-t border-ink-900/10 pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lift inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-paper-50 hover:bg-vermilion-600"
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
                className="lift inline-flex items-center gap-2 rounded-full border border-ink-900/20 bg-paper-100/60 px-5 py-2.5 text-sm font-medium text-ink-900 hover:border-vermilion-500/50 hover:text-vermilion-600"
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
