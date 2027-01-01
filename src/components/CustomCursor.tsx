import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../hooks/useScrollAnimation';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 360, damping: 30, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 30, mass: 0.45 });

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(media.matches && window.innerWidth >= 1024);
    update();
    media.addEventListener('change', update);
    window.addEventListener('resize', update);

    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [data-cursor-label]');
      setHovering(Boolean(interactive));

      const labelHost = target?.closest('[data-cursor-label]') as HTMLElement | null;
      setLabel(labelHost?.dataset.cursorLabel || null);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, visible, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }}
    >
      {/* Smooth trailing editorial ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: label ? 74 : hovering ? 44 : 28,
          height: label ? 74 : hovering ? 44 : 28,
          backgroundColor: label ? 'var(--pill-bg)' : 'transparent',
          borderColor: hovering ? 'var(--accent-strong)' : 'var(--border-strong)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {label && (
          <span className="font-mono-tech text-[10px] font-medium tracking-[0.14em] text-[var(--pill-fg)] uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
