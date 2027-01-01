import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';
import { scrollToSection } from '../hooks/useScrollAnimation';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-10">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled
            ? 'border border-[var(--border)] bg-[var(--bg-glass)] shadow-[var(--shadow-soft)] backdrop-blur-xl'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Left: Typographic Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-full px-2 focus-visible:outline-2"
          aria-label="Arjun M — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-semibold tracking-tight text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-105">
            AM
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-[var(--text-primary)] sm:inline-block">
            Arjun <span className="font-serif-editorial text-base italic text-[var(--text-secondary)]">M.</span>
          </span>
        </a>

        {/* Center: Floating Pill Navigation */}
        <ul
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1 backdrop-blur-md md:flex"
          role="list"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex min-h-9 items-center rounded-full px-4 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--pill-fg)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--pill-bg)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme Toggle + Resume Download */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <a
            href={`${import.meta.env.BASE_URL}Arjun_M_Resume.pdf`}
            download="Arjun_M_Resume.pdf"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-[var(--pill-bg)] px-4 py-2 text-[13px] font-medium text-[var(--pill-fg)] transition-all duration-300 hover:opacity-90 sm:inline-flex"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] backdrop-blur-md md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-7xl rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-float)] backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1.5" role="list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex min-h-11 items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--pill-bg)] text-[var(--pill-fg)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tech text-[11px] opacity-60">0{NAV_ITEMS.indexOf(item) + 1}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-[var(--border)] pt-4">
              <a
                href={`${import.meta.env.BASE_URL}Arjun_M_Resume.pdf`}
                download="Arjun_M_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--pill-fg)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
