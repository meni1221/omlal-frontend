import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import clsx from 'clsx';

export interface ConfettiProps {
  active: boolean;
  pieces?: number;
  className?: string;
}

const COLORS = [
  'var(--color-blue-500)',
  'var(--color-orange-500)',
  'var(--color-orange-300)',
  'var(--color-navy)',
  '#ffffff',
];

function seeded(seed: number): () => number {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

interface Piece {
  left: number;
  delay: number;
  duration: number;
  drift: number;
  spin: number;
  color: string;
  shape: 'rect' | 'triangle' | 'half';
  size: number;
}

export function Confetti({ active, pieces = 64, className }: ConfettiProps) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(active);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    setVisible(true);
    if (reduceMotion) {
      const timer = window.setTimeout(() => setVisible(false), 400);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => setVisible(false), 2_600);
    return () => window.clearTimeout(timer);
  }, [active, reduceMotion]);

  const items = useMemo<Piece[]>(() => {
    const random = seeded(20_261_129);
    return Array.from({ length: pieces }).map(() => ({
      left: random() * 100,
      delay: random() * 0.6,
      duration: 1.8 + random() * 0.9,
      drift: (random() - 0.5) * 140,
      spin: 360 + random() * 540,
      color: COLORS[Math.floor(random() * COLORS.length)],
      shape: random() > 0.72 ? 'triangle' : random() > 0.45 ? 'half' : 'rect',
      size: 7 + random() * 6,
    }));
  }, [pieces]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={clsx('pointer-events-none fixed inset-0 overflow-hidden', className)}
      style={{ zIndex: 'var(--z-confetti)' }}
    >
      {items.map((piece, index) => {
        const style = {
          left: `${piece.left}%`,
          top: reduceMotion ? `${20 + (index % 8) * 8}%` : '-24px',
          width: piece.size,
          height: piece.shape === 'half' ? piece.size * 0.6 : piece.size * 1.5,
          background: piece.color,
          borderRadius: piece.shape === 'half' ? '999px 999px 0 0' : '2px',
          clipPath:
            piece.shape === 'triangle'
              ? 'polygon(50% 0%, 100% 100%, 0% 100%)'
              : undefined,
          animation: reduceMotion
            ? undefined
            : `omlal-confetti-fall ${piece.duration}s linear ${piece.delay}s forwards`,
          '--confetti-drift': `${piece.drift}px`,
          '--confetti-spin': `${piece.spin}deg`,
        } as CSSProperties;
        return <span key={index} className="omlal-confetti-piece absolute block" style={style} />;
      })}
    </div>
  );
}
