import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, GraduationCap, MapPin, User } from 'lucide-react';
import { useReducedMotion } from '../hooks/useScrollAnimation';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[var(--border)] px-4 py-24 sm:px-6 md:py-32 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Label, Editorial Title & Profile Portrait Placeholder */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div data-about-reveal>
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
              01 / About
            </p>
            <h2 className="mt-4 text-[clamp(2.25rem,4.4vw,3.85rem)] leading-[1.03] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              A little about <br />
              <span className="font-serif-editorial text-[1.08em] font-normal italic">
                who I am.
              </span>
            </h2>
          </div>

          {/* Intentional Editorial Profile Photograph Placeholder */}
          <figure data-about-reveal className="max-w-[270px]">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 shadow-[var(--shadow-soft)]">
              <div className="editorial-grain absolute inset-0 opacity-70" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                    Portrait
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
                </div>

                <div className="my-auto flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm transition-transform duration-500 group-hover:scale-105">
                    <User className="h-8 w-8 stroke-[1.4]" aria-hidden="true" />
                  </div>
                  <span className="mt-4 font-serif-editorial text-2xl italic text-[var(--text-primary)]">
                    Arjun M
                  </span>
                  <span className="mt-1 font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Profile Photo Placeholder
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-secondary)]">
                  <span>Coimbatore, IN</span>
                  <span className="font-mono-tech">CSE &apos;28</span>
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-xs text-[var(--text-muted)]">
              Add your portrait in <code className="font-mono-tech text-[11px]">src/assets/images/</code> when ready.
            </figcaption>
          </figure>
        </div>

        {/* Right Column: Editorial Narrative & Verified Facts */}
        <div className="flex flex-col justify-between gap-12 lg:col-span-7">
          <p
            data-about-reveal
            className="text-xl leading-[1.5] font-normal tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl md:text-[1.7rem]"
          >
            I&apos;m <span className="font-medium">Arjun M</span>, a B.E. Computer Science
            Engineering student at Hindusthan College of Engineering and Technology focused on
            turning Generative AI, Machine Learning, and clean full-stack architecture into
            dependable software.
          </p>

          <div
            data-about-reveal
            className="grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
          >
            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Technical Interests
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                I enjoy building Retrieval-Augmented Generation (RAG) workflows, vector search
                systems with FAISS and embeddings, local LLM tooling via Ollama, and supervised
                machine learning pipelines on noisy real-world datasets.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Problem-Solving Approach
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                I start with the underlying data and workflow bottleneck—breaking problems into
                modular ingestion, preprocessing, model evaluation, and readable API/UI layers so
                every piece can be inspected and improved independently.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Education
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                Pursuing B.E. in Computer Science Engineering (2024 – 2028) with a current{' '}
                <span className="font-medium text-[var(--text-primary)]">CGPA of 8.58</span>,
                complemented by three project-based CORIZO internships across Data Science, AI, and
                Web Development.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Career Goal
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                Seeking AI Engineering and Software Development internships where I can contribute
                practical LLM/ML applications, collaborate with experienced engineers, and grow in
                production software craft.
              </p>
            </div>
          </div>

          {/* Verified Snapshot Strip */}
          <div
            data-about-reveal
            className="grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:grid-cols-4"
          >
            <div>
              <span className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                CGPA
              </span>
              <p className="mt-1.5 text-lg font-medium text-[var(--text-primary)]">8.58</p>
            </div>
            <div>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                Graduation
              </span>
              <p className="mt-1.5 text-lg font-medium text-[var(--text-primary)]">2028</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location
              </span>
              <p className="mt-1.5 text-lg font-medium text-[var(--text-primary)]">Coimbatore</p>
            </div>
            <div className="flex flex-col justify-between">
              <span className="block font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                Open Source
              </span>
              <a
                href="https://github.com/ArjunM54"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex w-fit items-center gap-1 text-lg font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
