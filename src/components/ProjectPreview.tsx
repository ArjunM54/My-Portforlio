import type { ProjectItem } from '../data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
  mode?: 'visual' | 'architecture';
}

/**
 * Renders either the project's actual captured screenshot / bespoke monochrome UI frame,
 * or a clean theme-adaptive system architecture pipeline diagram.
 */
export function ProjectPreview({ project, mode = 'visual' }: ProjectPreviewProps) {
  if (mode === 'architecture') {
    return (
      <div
        aria-label={`${project.title} system architecture diagram`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
      >
        <div className="editorial-grain absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
          <span className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
            ARCHITECTURE // {project.title.toUpperCase()}
          </span>
          <span className="shrink-0 rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
            {project.status}
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-1 gap-3 py-4 sm:grid-cols-2">
          {project.architectureFlow.map((step, index) => (
            <div
              key={step.label}
              className="relative rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                  STAGE 0{index + 1}
                </span>
                {index < project.architectureFlow.length - 1 && (
                  <span aria-hidden="true" className="font-mono-tech text-xs text-[var(--text-muted)]">
                    →
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">{step.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
          <span className="truncate">{project.technologies.slice(0, 3).join(' · ')}</span>
          <span className="shrink-0">{project.year}</span>
        </div>
      </div>
    );
  }

  // Real Screenshot Frame
  if (project.screenshotPath) {
    return (
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)]">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--border-strong)]" />
            <span className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
              {project.liveUrl
                ? project.liveUrl.replace(/^https?:\/\//, '').split('/')[0]
                : project.title}
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
            {project.id === 'semiconductor-ml' ? 'NOTEBOOK OUTPUT' : 'SCREENSHOT'}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-[var(--bg-subtle)]">
          <img
            src={`${import.meta.env.BASE_URL}${project.screenshotPath}`}
            alt={project.screenshotAlt || `${project.title} preview screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </div>
    );
  }

  // Dedicated Preview: Enterprise AI Assistant (In Development)
  if (project.previewKind === 'enterprise-rag') {
    return (
      <div
        aria-label={`${project.title} architecture interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
      >
        <div className="editorial-grain absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--border-strong)]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--border-strong)]" />
            <span className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
              enterprise-ai-assistant
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-ink)]">
            IN DEVELOPMENT
          </span>
        </div>

        <div className="relative z-10 my-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3 sm:col-span-4">
            <p className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
              Routes
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
              <li className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1.5 font-medium text-[var(--text-primary)]">
                /documents
              </li>
              <li className="px-2.5 py-1">/chat</li>
              <li className="px-2.5 py-1">/settings</li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3.5 sm:col-span-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] text-[var(--text-primary)]">
                POST /api/documents/upload
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                FastAPI + PGSQL
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {['.pdf', '.docx', '.xlsx', '.txt'].map((ext) => (
                <div
                  key={ext}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] py-2 text-center font-mono-tech text-[11px] text-[var(--text-secondary)]"
                >
                  {ext}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-dashed border-[var(--border-strong)] px-3 py-2 text-[11px] text-[var(--text-muted)]">
              <span>/api/chat/message</span>
              <span className="font-mono-tech text-[10px]">RAG generation queued</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
          <span>React 19 · Vite · SQLAlchemy</span>
          <span>UUID Document Store</span>
        </div>
      </div>
    );
  }

  // Dedicated Preview: SIH GUI – Land Governance (5-Officer RBAC & Express 5 API)
  if (project.previewKind === 'sih-land-gov') {
    return (
      <div
        aria-label={`${project.title} role-based access preview`}
        className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-left"
      >
        <div className="editorial-grain absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="truncate font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
            LandGov · Express 5 + JWT RBAC
          </span>
          <span className="shrink-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[9px] text-[var(--text-secondary)]">
            3 PORTALS · 5 OFFICERS
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-1.5">
          {[
            { role: 'Citizen', sub: 'My Land & Track' },
            { role: '5 Officers', sub: 'CAD · ROR · REG · LU · TAX' },
            { role: 'Admin', sub: 'RBAC & Audit Logs' },
          ].map((portal) => (
            <div
              key={portal.role}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-2"
            >
              <span className="block font-mono-tech text-[10px] font-medium text-[var(--text-primary)]">
                {portal.role}
              </span>
              <span className="mt-0.5 block truncate text-[9px] text-[var(--text-muted)]">
                {portal.sub}
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] text-[var(--text-muted)]">
          <span>authMiddleware → parcelAccessService</span>
          <span>30 Security Tests</span>
        </div>
      </div>
    );
  }

  return null;
}
