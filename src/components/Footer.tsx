import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import { scrollToSection, useReducedMotion } from '../hooks/useScrollAnimation';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] px-4 pt-16 pb-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Monogram & Tagline */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold tracking-tight text-[var(--text-primary)]">
                AM
              </span>
              <div>
                <p className="text-base font-medium tracking-tight text-[var(--text-primary)]">
                  Arjun{' '}
                  <span className="font-serif-editorial text-lg italic text-[var(--text-secondary)]">
                    M.
                  </span>
                </p>
                <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  Aspiring AI Engineer · Building with AI, ML &amp; Code
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Subtle Animated Closing Horizon Line */}
        <div className="relative my-10 h-[1px] w-full overflow-hidden bg-[var(--border)]" aria-hidden="true">
          {!reducedMotion && (
            <motion.div
              animate={{ x: ['-30%', '130%'] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-[var(--accent-strong)] to-transparent opacity-70"
            />
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Arjun M. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/ArjunM54"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/arjunm4017"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              LinkedIn
            </a>
            <a
              href="mailto:arjunm4017@gmail.com"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
