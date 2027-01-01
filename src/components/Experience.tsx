import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/experience';
import { useReducedMotion } from '../hooks/useScrollAnimation';
import { SectionBackdrop } from './SectionBackdrop';

const FILTERS: Array<'All' | TimelineEntry['type']> = [
  'All',
  'Education',
  'Internship',
  'Milestone',
  'Certification',
];

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<'All' | TimelineEntry['type']>('All');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-timeline-item]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const entries =
    filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((item) => item.type === filter);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-[var(--border)] px-4 py-24 sm:px-6 md:py-32 lg:px-10"
    >
      <SectionBackdrop variant="experience" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
              04 / Background
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.45rem)] leading-[1.04] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Education &amp; <br />
              <span className="font-serif-editorial text-[1.08em] font-normal italic">
                experience.
              </span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Academic foundation, CORIZO project internships, and technical milestones documented
              strictly from verified records.
            </p>

            {/* Filter Pills */}
            <div
              className="mt-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter timeline entries"
            >
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={`min-h-10 cursor-pointer rounded-full border px-3.5 text-xs font-medium transition-colors duration-200 ${
                    filter === item
                      ? 'border-[var(--pill-bg)] bg-[var(--pill-bg)] text-[var(--pill-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Minimal Editorial Timeline */}
        <div className="relative lg:col-span-8">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3 w-[1px] bg-[var(--border)] sm:left-4"
          />

          <ol className="space-y-8">
            {entries.map((entry) => (
              <li
                key={entry.id}
                data-timeline-item
                className="relative pl-10 sm:pl-12"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-2 left-[7px] h-3 w-3 rounded-full border sm:left-[11px] ${
                    entry.isPlaceholder
                      ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)]'
                      : 'border-[var(--accent-strong)] bg-[var(--bg-primary)]'
                  }`}
                />

                <div
                  className={`rounded-2xl border p-5 transition-colors duration-200 sm:p-6 ${
                    entry.isPlaceholder
                      ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/50'
                      : 'border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {entry.period}
                    </span>
                    <div className="flex items-center gap-2">
                      {entry.highlight && (
                        <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-ink)]">
                          {entry.highlight}
                        </span>
                      )}
                      <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)] uppercase">
                        {entry.type}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-lg font-medium tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {entry.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {entry.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
