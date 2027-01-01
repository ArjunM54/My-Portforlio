import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import { useReducedMotion } from '../hooks/useScrollAnimation';
import { SectionBackdrop } from './SectionBackdrop';

const INTEREST_AREAS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Generative AI',
  'LLM Applications',
  'RAG & Vector Search',
  'AI Automation',
];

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
      <SectionBackdrop variant="about" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Label, Editorial Title & Profile Photograph */}
        <div className="flex flex-col justify-start gap-8 lg:col-span-5">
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
            <p className="mt-4 font-mono-tech text-xs tracking-wide text-[var(--text-secondary)]">
              Aspiring AI Engineer | Building with AI, ML &amp; Code.
            </p>
          </div>

          {/* Editorial 4:5 Profile Photograph */}
          <figure data-about-reveal className="max-w-[295px]">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-subtle)] shadow-[var(--shadow-soft)] transition-colors duration-300 hover:border-[var(--border-strong)]">
              <img
                src={`${import.meta.env.BASE_URL}images/arjun-profile.jpg`}
                alt="Portrait of Arjun M, Aspiring AI Engineer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Subtle theme-compatible bottom scrim for crisp caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                <div>
                  <span className="block font-serif-editorial text-xl italic leading-none">
                    Arjun M
                  </span>
                  <span className="mt-1 block font-mono-tech text-[10px] tracking-wider text-white/80 uppercase">
                    Coimbatore, India
                  </span>
                </div>
                <span className="rounded-full border border-white/25 bg-black/40 px-2.5 py-0.5 font-mono-tech text-[10px] text-white backdrop-blur-sm">
                  CSE &apos;28
                </span>
              </div>
            </div>
          </figure>
        </div>

        {/* Right Column: Editorial Narrative & Verified Facts */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-7">
          <div data-about-reveal>
            <p className="text-xl leading-[1.5] font-normal tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl md:text-[1.68rem]">
              I&apos;m <span className="font-medium">Arjun M</span>, a B.E. Computer Science
              Engineering student at Hindusthan College of Engineering and Technology focused on
              turning <span className="font-serif-editorial text-[1.08em] italic">Artificial Intelligence</span>,{' '}
              <span className="font-serif-editorial text-[1.08em] italic">Machine Learning</span>, and
              clean software engineering into practical systems.
            </p>

            {/* Core Focus Tags */}
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Primary technical interests">
              {INTEREST_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div
            data-about-reveal
            className="grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
          >
            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                AI, GenAI &amp; RAG Systems
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                I build LLM applications grounded in Retrieval-Augmented Generation (RAG) and
                vector search—combining Sentence Transformers embeddings, FAISS indexing, OCR
                pipelines, and Gemini API or local Ollama inference.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                ML Pipelines &amp; AI Automation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                From reducing 590 noisy manufacturing sensor features to 60 predictors to automating
                employee leave workflows with n8n, Telegram, and LLMs, I focus on reliable,
                inspectable end-to-end execution.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Academic Background
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                Pursuing B.E. in Computer Science Engineering (2024 – 2028) with a{' '}
                <span className="font-medium text-[var(--text-primary)]">CGPA of 8.58</span>,
                backed by three project-based CORIZO internships in Data Science, AI, and Web
                Development.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                Career Direction
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                Seeking AI Engineering and Software Development internships or entry-level roles
                where I can build practical intelligent applications, learn from production teams,
                and ship dependable code.
              </p>
            </div>
          </div>

          {/* Verified Snapshot Strip */}
          <div
            data-about-reveal
            className="grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:grid-cols-4"
          >
            <div className="flex flex-col justify-between">
              <span className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                CGPA
              </span>
              <p className="mt-1.5 text-lg font-medium text-[var(--text-primary)]">8.58</p>
            </div>
            <div className="flex flex-col justify-between">
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                Graduation
              </span>
              <p className="mt-1.5 text-lg font-medium text-[var(--text-primary)]">2028</p>
            </div>
            <div className="flex flex-col justify-between">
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
