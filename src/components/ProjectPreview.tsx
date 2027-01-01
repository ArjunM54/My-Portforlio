import type { ProjectItem } from '../data/projects';

interface ProjectPreviewProps {
  kind: ProjectItem['previewKind'];
  title: string;
}

/**
 * Bespoke monochrome device-inspired architectural UI previews (Reference 2 inspired)
 * reflecting verified repository modules and adapting seamlessly to both themes.
 */
export function ProjectPreview({ kind, title }: ProjectPreviewProps) {
  if (kind === 'enterprise-rag') {
    return (
      <div
        aria-label={`${title} architecture interface preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
      >
        <div className="editorial-grain absolute inset-0 opacity-40" aria-hidden="true" />
        {/* Window Top Chrome */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--border-strong)]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--border-strong)]" />
            <span className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
              enterprise-ai-assistant
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-ink)]">
            ACTIVE BUILD
          </span>
        </div>

        {/* App Layout Preview */}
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

  if (kind === 'gima-ai') {
    return (
      <div
        aria-label={`${title} RAG pipeline preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
      >
        <div className="editorial-grain absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
          <span className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
            gimaai.streamlit.app
          </span>
          <span className="shrink-0 rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-primary)]">
            LIVE RAG PIPELINE
          </span>
        </div>

        <div className="relative z-10 my-5 space-y-3">
          {/* Pipeline Flow */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { step: '01', label: 'Extract', sub: 'PyMuPDF + EasyOCR' },
              { step: '02', label: 'Index', sub: 'FAISS Vectors' },
              { step: '03', label: 'Stream', sub: 'Gemini API' },
            ].map((node) => (
              <div
                key={node.step}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3"
              >
                <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                  {node.step}
                </span>
                <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">{node.label}</p>
                <p className="mt-0.5 text-[10px] text-[var(--text-secondary)]">{node.sub}</p>
              </div>
            ))}
          </div>

          {/* Grounded Response Card */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                Retrieved Context + Citations
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                Voice + TTS Ready
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {['Chunk 1', 'Chunk 3', 'OCR Layer', 'Mic Input'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
          <span>Sentence Transformers · FAISS</span>
          <span>PDF · Image · Voice</span>
        </div>
      </div>
    );
  }

  // Semiconductor ML preview
  return (
    <div
      aria-label={`${title} ML feature reduction preview`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
    >
      <div className="editorial-grain absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
        <span className="truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
          Capstone2_Semiconductor_FullPipeline.ipynb
        </span>
        <span className="shrink-0 rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-primary)]">
          ML PIPELINE
        </span>
      </div>

      <div className="relative z-10 my-5 space-y-3">
        {/* Dimensionality Funnel */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-4">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)] uppercase">
                Feature Reduction
              </span>
              <p className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                590 <span className="font-serif-editorial italic text-[var(--text-muted)]">to</span>{' '}
                60
              </p>
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
              signal-data.csv
            </span>
          </div>

          <div className="mt-3 space-y-1.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div className="h-full w-full rounded-full bg-[var(--border-strong)]" />
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div className="h-full w-[14%] rounded-full bg-[var(--text-primary)]" />
            </div>
          </div>
        </div>

        {/* Classifiers Benchmarked */}
        <div className="grid grid-cols-3 gap-2">
          {['Random Forest', 'SVM', 'Naive Bayes'].map((model) => (
            <div
              key={model}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-2.5 py-2.5 text-center"
            >
              <span className="block font-mono-tech text-[10px] text-[var(--text-muted)]">
                Classifier
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[var(--text-primary)]">
                {model}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
        <span>Scikit-learn · Imbalanced-learn</span>
        <span>Variance + Correlation + RF</span>
      </div>
    </div>
  );
}
