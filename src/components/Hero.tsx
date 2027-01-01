import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Cpu, Download, Layers, Sparkles } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';
import { scrollToSection, useReducedMotion } from '../hooks/useScrollAnimation';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  theme: Theme;
}

export function Hero({ theme }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-badge]', {
        y: 14,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          '[data-hero-line]',
          {
            y: 34,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
          },
          '-=0.3'
        )
        .from(
          '[data-hero-copy]',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
          },
          '-=0.35'
        )
        .from(
          '[data-hero-cta]',
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
          },
          '-=0.35'
        )
        .from(
          '[data-hero-card]',
          {
            y: 20,
            opacity: 0,
            scale: 0.97,
            duration: 0.55,
            stagger: 0.07,
          },
          '-=0.35'
        );

      gsap.to('[data-hero-parallax="slow"]', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-hero-parallax="fast"]', {
        y: -58,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pt-28 pb-10 sm:px-6 md:pt-32 lg:px-10"
    >
      <HeroCanvas theme={theme} />

      {/* Architectural SVG hairlines connecting floating panels (desktop) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 780"
        fill="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-45 lg:block"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 195 510 Q 430 620 720 565"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M 1245 480 Q 980 615 720 565"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      </svg>

      {/* Rotating circular micro-seal (Reference 1 nod) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-10 hidden h-24 w-24 items-center justify-center lg:flex"
      >
        <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full text-[var(--text-muted)]">
          <defs>
            <path
              id="hero-circle-text"
              d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text className="fill-current font-mono-tech text-[9.2px] tracking-[0.22em] uppercase">
            <textPath href="#hero-circle-text">
              AI ENGINEER • BUILDING WITH CODE •
            </textPath>
          </text>
        </svg>
        <Sparkles className="absolute h-4 w-4 text-[var(--text-primary)] opacity-75" />
      </div>

      {/* Main Editorial Centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center text-center">
        {/* Availability Status Pill */}
        <div
          data-hero-badge
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 shadow-sm backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--accent-strong)]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
          </span>
          <span className="text-xs font-medium tracking-wide text-[var(--text-secondary)]">
            Available for Internship Opportunities
          </span>
        </div>

        {/* Oversized Two-Line Editorial Headline */}
        <h1 className="max-w-5xl text-[clamp(2.5rem,5.4vw,5.25rem)] leading-[1.01] font-medium tracking-[-0.035em] text-[var(--text-primary)]">
          <span data-hero-line className="block">
            Building{' '}
            <span className="font-serif-editorial text-[1.08em] font-normal italic">
              Intelligent
            </span>
          </span>
          <span data-hero-line className="block">
            Experiences{' '}
            <span className="font-serif-editorial text-[1.08em] font-normal italic">
              Through
            </span>{' '}
            Code.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p
          data-hero-copy
          className="mt-7 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          I&apos;m a Computer Science Engineering student passionate about Artificial Intelligence,
          Machine Learning, and building meaningful software experiences.
        </p>

        {/* Primary Action CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <div data-hero-cta>
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              cursorLabel="EXPLORE"
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[var(--pill-bg)] px-7 py-3 text-sm font-medium text-[var(--pill-fg)] shadow-[var(--shadow-soft)] transition-opacity duration-200 hover:opacity-90"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>

          <div data-hero-cta>
            <MagneticButton
              href={`${import.meta.env.BASE_URL}Arjun_M_Resume.pdf`}
              download="Arjun_M_Resume.pdf"
              cursorLabel="PDF"
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-7 py-3 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--text-primary)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>
        </div>

        {/* Floating Information Panels */}
        <div className="relative mt-12 grid w-full max-w-6xl grid-cols-1 gap-3.5 sm:grid-cols-3 lg:pointer-events-none lg:mt-16 lg:block lg:h-44">
          <div
            data-hero-card
            data-hero-parallax="slow"
            className="animate-float-slow rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-left shadow-[var(--shadow-float)] backdrop-blur-xl lg:pointer-events-auto lg:absolute lg:top-2 lg:left-4 lg:w-64"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                RAG Architecture
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
              Semantic Vector Retrieval
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              FAISS indexing, Sentence Transformers &amp; Gemini API
            </p>
          </div>

          <div
            data-hero-card
            data-hero-parallax="fast"
            className="animate-float-gentle rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-left shadow-[var(--shadow-float)] backdrop-blur-xl lg:pointer-events-auto lg:absolute lg:top-14 lg:left-1/2 lg:w-64 lg:-translate-x-1/2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
                CGPA 8.58
              </span>
              <span className="rounded-full border border-[var(--border)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
                B.E. CSE &apos;28
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[var(--text-primary)]">
              Aspiring AI Engineer
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Practical GenAI, ML &amp; Full-Stack systems
            </p>
          </div>

          <div
            data-hero-card
            data-hero-parallax="slow"
            className="animate-float-slow rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-left shadow-[var(--shadow-float)] backdrop-blur-xl lg:pointer-events-auto lg:absolute lg:top-0 lg:right-4 lg:w-64"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                ML Pipeline
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
              Feature Selection Engine
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              590 sensor signals distilled to 60 key predictors
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-md items-center justify-center gap-4 text-xs text-[var(--text-muted)]">
        <span className="hidden font-mono-tech tracking-wider uppercase sm:inline">
          Scroll down
        </span>
        <div className="h-[1px] flex-1 bg-[var(--border)]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to About section"
          className="relative flex h-9 w-6 cursor-pointer items-start justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1.5 backdrop-blur-sm transition-colors hover:border-[var(--text-primary)]"
        >
          <span className="animate-scroll-pulse block h-2 w-1 rounded-full bg-[var(--text-primary)]" />
        </button>
        <div className="h-[1px] flex-1 bg-[var(--border)]" aria-hidden="true" />
        <span className="hidden font-mono-tech tracking-wider uppercase sm:inline">
          to see work
        </span>
      </div>
    </section>
  );
}
