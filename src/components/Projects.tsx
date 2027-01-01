import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { ADDITIONAL_REPOS, FEATURED_PROJECTS, type ProjectItem } from '../data/projects';
import { useReducedMotion } from '../hooks/useScrollAnimation';
import { ProjectModal } from './ProjectModal';
import { ProjectPreview } from './ProjectPreview';

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-project-row]').forEach((row) => {
        gsap.from(row, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-[var(--border)] px-4 py-24 sm:px-6 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
              03 / Portfolio
            </p>
            <h2 className="mt-4 text-[clamp(2.35rem,4.8vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Selected{' '}
              <span className="font-serif-editorial text-[1.08em] font-normal italic">
                works.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Every system below is verified directly against its GitHub repository—clearly
            separating shipped deployments from active builds.
          </p>
        </div>

        {/* Alternating Large Editorial Showcases */}
        <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
          {FEATURED_PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                data-project-row
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Project Preview Panel */}
                <div
                  className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  data-cursor-label="INSPECT"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect architecture details for ${project.title}`}
                    className="group block w-full cursor-pointer text-left transition-transform duration-500 hover:-translate-y-1"
                  >
                    <div className="w-full sm:aspect-[16/11]">
                      <ProjectPreview kind={project.previewKind} title={project.title} />
                    </div>
                  </button>
                </div>

                {/* Editorial Details Column */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {project.number}
                    </span>
                    <span className="text-[var(--border-strong)]" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                    <span
                      className={`ml-auto rounded-full px-3 py-0.5 font-mono-tech text-[10px] font-medium uppercase ${
                        project.status === 'In Development'
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border border-[var(--border-strong)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-serif-editorial text-xl italic text-[var(--text-secondary)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                    {project.summary}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 text-xs font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-90"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Project</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        <span>{project.liveLabel || 'Live Demo'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Repositories Minimal Index */}
        <div className="mt-24 border-t border-[var(--border)] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.18em] text-[var(--text-muted)] uppercase">
                Additional Repositories
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Selected experiments and hackathon prototypes from GitHub.
              </p>
            </div>
            <a
              href="https://github.com/ArjunM54?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
            >
              <span>View all on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {ADDITIONAL_REPOS.map((repo) => (
              <div
                key={repo.title}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    {repo.tag}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-[var(--text-primary)]">
                    {repo.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-[var(--border)] pt-3.5 text-xs font-medium">
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:underline"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Code</span>
                  </a>
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
