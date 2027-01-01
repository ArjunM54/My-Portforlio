import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useScrollAnimation';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  download?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  cursorLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
  cursorLabel,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const motionProps = {
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring' as const, stiffness: 320, damping: 24, mass: 0.4 },
    whileTap: reducedMotion || disabled ? undefined : { scale: 0.97 },
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      data-cursor-label={cursorLabel}
    >
      {href ? (
        <motion.a
          href={href}
          download={download}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={className}
          {...motionProps}
        >
          {children}
        </motion.a>
      ) : (
        <motion.button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={className}
          {...motionProps}
        >
          {children}
        </motion.button>
      )}
    </div>
  );
}
