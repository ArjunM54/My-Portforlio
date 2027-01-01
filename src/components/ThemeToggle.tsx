import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import type { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="relative grid h-11 w-[76px] cursor-pointer grid-cols-2 items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1 backdrop-blur-md transition-colors duration-300 hover:border-[var(--border-strong)]"
    >
      <span className="sr-only">{isDark ? 'Dark mode active' : 'Light mode active'}</span>

      {/* Sliding active pill aligned strictly to the 2-column grid */}
      <motion.span
        aria-hidden="true"
        animate={{ x: isDark ? 33 : 0 }}
        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
        className="pointer-events-none absolute top-1 left-1 h-[34px] w-[33px] rounded-full bg-[var(--pill-bg)] shadow-sm"
      />

      <span
        aria-hidden="true"
        className={`relative z-10 flex h-full items-center justify-center transition-colors duration-200 ${
          !isDark ? 'text-[var(--pill-fg)]' : 'text-[var(--text-muted)]'
        }`}
      >
        <Sun className="h-3.5 w-3.5" />
      </span>

      <span
        aria-hidden="true"
        className={`relative z-10 flex h-full items-center justify-center transition-colors duration-200 ${
          isDark ? 'text-[var(--pill-fg)]' : 'text-[var(--text-muted)]'
        }`}
      >
        <Moon className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
