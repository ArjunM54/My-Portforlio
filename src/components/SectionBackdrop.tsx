import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useScrollAnimation';

export type BackdropVariant = 'about' | 'skills' | 'projects' | 'experience' | 'contact';

interface SectionBackdropProps {
  variant: BackdropVariant;
}

function SkillsParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 12 : 26;

    const readThemePalette = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      return {
        primary: dark ? 'rgba(220, 220, 230,' : 'rgba(90, 86, 130,',
        accent: dark ? 'rgba(184, 184, 196,' : 'rgba(158, 150, 236,',
      };
    };

    let palette = readThemePalette();

    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      radius: 1.1 + (idx % 3) * 0.75,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00018,
      alpha: 0.14 + (idx % 4) * 0.06,
      useAccent: idx % 3 === 0,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (advance: boolean) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.05) p.y = 1.05;
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
        }

        const px = p.x * w;
        const py = p.y * h;
        const colorPrefix = p.useAccent ? palette.accent : palette.primary;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${colorPrefix}${p.alpha})`;
        ctx.fill();
      }
    };

    resize();
    drawFrame(false);

    let rafId = 0;
    let inView = false;

    const tick = () => {
      if (!inView || reducedMotion) return;
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !inView) {
          inView = true;
          if (!reducedMotion) {
            rafId = requestAnimationFrame(tick);
          } else {
            drawFrame(false);
          }
        } else if (!visible && inView) {
          inView = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = readThemePalette();
      drawFrame(false);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const onResize = () => {
      resize();
      drawFrame(false);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}

export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === 'about') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Restrained ambient glow */}
        <div className="animate-ambient-shift absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[var(--accent)] opacity-15 blur-[110px]" />

        {/* Slow-moving abstract flowing contours */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="animate-contour-drift h-full w-full opacity-55"
        >
          <path
            d="M -80 540 C 260 410, 540 620, 910 470 C 1180 360, 1340 430, 1520 350"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <path
            d="M -80 590 C 280 460, 560 660, 930 515 C 1200 405, 1360 475, 1520 395"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <path
            d="M 120 -40 C 240 160, 110 310, 320 430 C 490 525, 640 490, 820 620"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'skills') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="animate-ambient-shift absolute top-1/3 right-0 h-[360px] w-[360px] rounded-full bg-[var(--accent)] opacity-12 blur-[120px]" />
        <SkillsParticleCanvas />
      </div>
    );
  }

  if (variant === 'projects') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Subtle geometric architectural lines & flowing contours behind the gallery */}
        <svg
          viewBox="0 0 1440 1200"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full opacity-50 sm:block"
        >
          <line
            x1="220"
            y1="0"
            x2="220"
            y2="1200"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <line
            x1="1220"
            y1="0"
            x2="1220"
            y2="1200"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <path
            d="M -60 280 Q 420 140 840 340 T 1500 220"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="12 10"
            className="animate-line-flow"
          />
          <path
            d="M -60 880 Q 460 720 920 940 T 1500 790"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="10 12"
            className="animate-line-flow"
          />
        </svg>
        <div className="animate-contour-drift absolute top-1/4 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-10 blur-[130px]" />
      </div>
    );
  }

  if (variant === 'experience') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Soft ambient lighting & slowly shifting gradient wash */}
        <div className="animate-ambient-shift absolute top-12 -right-24 h-[420px] w-[420px] rounded-full bg-[var(--accent)] opacity-14 blur-[120px]" />
        <div className="animate-contour-drift absolute bottom-8 -left-20 h-[320px] w-[320px] rounded-full bg-[var(--border-strong)] opacity-25 blur-[110px]" />
      </div>
    );
  }

  // Contact: elegant flowing light trails / subtle ambient waves
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="animate-ambient-shift absolute -bottom-24 left-1/3 h-[380px] w-[480px] rounded-full bg-[var(--accent)] opacity-16 blur-[120px]" />
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="animate-wave-sweep h-full w-full opacity-65"
      >
        <defs>
          <linearGradient id="contact-trail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--border)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent-strong)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--border)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -100 440 C 240 280, 560 540, 920 340 C 1150 215, 1340 310, 1540 220"
          stroke="url(#contact-trail-grad)"
          strokeWidth="1.4"
        />
        <path
          d="M -100 490 C 280 340, 620 560, 960 390 C 1180 280, 1360 365, 1540 285"
          stroke="var(--border-strong)"
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
