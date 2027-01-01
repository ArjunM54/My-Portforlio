import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 shadow-[var(--shadow-float)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {project.number} / {project.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase ${
                      project.status === 'In Development'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border border-[var(--border-strong)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-lg italic text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Screenshot (when available) */}
            {project.screenshotPath && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]">
                <img
                  src={`${import.meta.env.BASE_URL}${project.screenshotPath}`}
                  alt={project.screenshotAlt || project.title}
                  className="max-h-72 w-full object-cover object-top"
                />
              </div>
            )}

            {/* Problem & Solution */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                <h4 className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
                <h4 className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <h4 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                System Architecture Flow
              </h4>
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                {project.architectureFlow.map((step, i) => (
                  <div
                    key={step.label}
                    className="relative rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3"
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
                      <span>0{i + 1}</span>
                      {i < project.architectureFlow.length - 1 && (
                        <ArrowRight className="hidden h-3 w-3 sm:block" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[var(--text-primary)]">
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Implementation Details */}
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <h4 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Verified Implementation Highlights
              </h4>
              <ul className="mt-3 space-y-2">
                {project.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-strong)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{project.githubLabel || 'Inspect Repository'}</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                >
                  <span>{project.liveLabel || 'Live Demo'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
