import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/skills';
import { useReducedMotion } from '../hooks/useScrollAnimation';
import { SectionBackdrop } from './SectionBackdrop';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSkillNote, setActiveSkillNote] = useState<string>(
    'Hover or focus any tool to inspect how I apply it across AI, ML, and full-stack projects.'
  );

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-skills-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.75,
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

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-t border-[var(--border)] px-4 py-24 sm:px-6 md:py-32 lg:px-10"
    >
      <SectionBackdrop variant="skills" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Editorial Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p
              data-skills-reveal
              className="font-mono-tech text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase"
            >
              02 / Skills &amp; Stack
            </p>
            <h2
              data-skills-reveal
              className="mt-4 text-[clamp(2.2rem,4vw,3.45rem)] leading-[1.04] font-medium tracking-[-0.03em] text-[var(--text-primary)]"
            >
              Tools I use to <br />
              <span className="font-serif-editorial text-[1.08em] font-normal italic">
                turn ideas into reality.
              </span>
            </h2>

            {/* Category Filter Pills */}
            <div data-skills-reveal className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter skill categories">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`min-h-10 cursor-pointer rounded-full border px-4 text-xs font-medium transition-colors duration-200 ${
                  selectedCategory === 'all'
                    ? 'border-[var(--pill-bg)] bg-[var(--pill-bg)] text-[var(--pill-fg)]'
                    : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                All Domains
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={selectedCategory === cat.id}
                  className={`min-h-10 cursor-pointer rounded-full border px-4 text-xs font-medium transition-colors duration-200 ${
                    selectedCategory === cat.id
                      ? 'border-[var(--pill-bg)] bg-[var(--pill-bg)] text-[var(--pill-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat.title.split(' & ')[0]}
                </button>
              ))}
            </div>

            {/* Live Inspector Note */}
            <div
              data-skills-reveal
              aria-live="polite"
              className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-4"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                Practical Context
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeSkillNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Capability Matrix */}
        <div className="flex flex-col divide-y divide-[var(--border)] border-t border-b border-[var(--border)] lg:col-span-8">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="py-7 first:pt-6 last:pb-6"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {category.index}
                  </span>
                  <h3 className="text-xl font-medium tracking-tight text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-[var(--text-secondary)] sm:max-w-xs sm:text-right">
                  {category.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <motion.button
                    key={`${category.id}-${skill.name}`}
                    type="button"
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    onMouseEnter={() => setActiveSkillNote(`${skill.name} — ${skill.context}`)}
                    onFocus={() => setActiveSkillNote(`${skill.name} — ${skill.context}`)}
                    onClick={() => setActiveSkillNote(`${skill.name} — ${skill.context}`)}
                    className="group relative inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-strong)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)] transition-colors duration-200 group-hover:bg-[var(--accent-strong)]"
                    />
                    <span>{skill.name}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
