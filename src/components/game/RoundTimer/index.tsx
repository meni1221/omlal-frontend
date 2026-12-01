import { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import { formatClock, serverOffset } from '@/lib/format';
import { sfx } from '@/lib/sfx';

export interface RoundTimerProps {
  deadlineAt: string | null;
  serverTime?: string;
  active?: boolean;
  totalMs?: number;
  size?: 'sm' | 'md' | 'lg';
  onExpire?: () => void;
  className?: string;
}

const SIZES = { sm: 36, md: 44, lg: 64 } as const;

export function RoundTimer({
  deadlineAt,
  serverTime,
  active = true,
  totalMs = 45_000,
  size = 'md',
  onExpire,
  className,
}: RoundTimerProps) {
  const [tick, setTick] = useState(() => Date.now());
  const [announcement, setAnnouncement] = useState('');
  const firedRef = useRef<string | null>(null);
  const thresholdsRef = useRef<Set<number>>(new Set());
  const tickedRef = useRef<Set<number>>(new Set());
  const offset = useMemo(() => serverOffset(serverTime), [serverTime]);

  useEffect(() => {
    setTick(Date.now());
    thresholdsRef.current = new Set();
    tickedRef.current = new Set();
  }, [deadlineAt]);

  useEffect(() => {
    if (!active || !deadlineAt) return;
    const id = window.setInterval(() => setTick(Date.now()), 250);
    const onVisible = () => {
      if (document.visibilityState === 'visible') setTick(Date.now());
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [active, deadlineAt]);

  const parsedDeadline = deadlineAt ? Date.parse(deadlineAt) : Number.NaN;
  const remaining =
    Number.isNaN(parsedDeadline) || !active
      ? null
      : Math.max(0, parsedDeadline - (tick + offset));

  useEffect(() => {
    if (remaining === null) return;
    const seconds = Math.ceil(remaining / 1000);
    for (const threshold of [30, 10, 0]) {
      if (seconds <= threshold && !thresholdsRef.current.has(threshold)) {
        thresholdsRef.current.add(threshold);
        setAnnouncement(
          threshold === 0
            ? he.game.timeUp
            : threshold === 10
              ? 'נשארו 10 שניות'
              : 'נשארו 30 שניות',
        );
      }
    }
    if (seconds > 0 && seconds <= 10 && !tickedRef.current.has(seconds)) {
      tickedRef.current.add(seconds);
      sfx.tick(seconds <= 3);
    }
    if (remaining === 0 && firedRef.current !== deadlineAt) {
      firedRef.current = deadlineAt;
      onExpire?.();
    }
  }, [remaining, deadlineAt, onExpire]);

  const state =
    remaining === null
      ? 'paused'
      : remaining === 0
        ? 'expired'
        : remaining <= 10_000
          ? 'critical'
          : remaining <= 15_000
            ? 'warning'
            : 'normal';

  const px = SIZES[size];
  const stroke = size === 'sm' ? 3.5 : 4;
  const radius = (px - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const fraction = remaining === null ? 0 : Math.min(1, Math.max(0, remaining / totalMs));
  const ringColor =
    state === 'critical' || state === 'expired'
      ? 'var(--color-danger-500)'
      : state === 'warning'
        ? 'var(--color-orange-500)'
        : 'var(--color-blue-700)';

  return (
    <div className={clsx('relative inline-flex items-center justify-center', className)}>
      <svg
        width={px}
        height={px}
        viewBox={`0 0 ${px} ${px}`}
        className={clsx(state === 'critical' && 'timer-pulse')}
        aria-hidden="true"
      >
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke="var(--color-surface-sunken)"
          strokeWidth={stroke}
        />
        <circle
          cx={px / 2}
          cy={px / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - fraction)}
          transform={`rotate(-90 ${px / 2} ${px / 2})`}
          style={{ transition: 'stroke-dashoffset 250ms linear' }}
        />
      </svg>
      <span
        role="timer"
        aria-live="off"
        aria-label={he.a11y.timer}
        className={clsx(
          'absolute font-numeric font-bold tabular-nums',
          size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-[11px]' : 'text-[14px]',
          state === 'critical' || state === 'expired'
            ? 'text-[var(--color-danger-700)]'
            : state === 'warning'
              ? 'text-[var(--color-warning-700)]'
              : 'text-[var(--color-navy)]',
        )}
      >
        {remaining === null ? '—' : formatClock(remaining)}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
