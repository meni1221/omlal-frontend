import { useEffect, useState } from 'react';
import { he } from '@/i18n';

const QUERY = '(orientation: portrait) and (max-width: 640px)';

/** Phones play in landscape only — portrait shows a rotate prompt. */
export function OrientationGate() {
  const [locked, setLocked] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setLocked(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  if (!locked) return null;

  return (
    <div className="orientation-gate" role="dialog" aria-modal="true">
      <div className="orientation-gate__icon" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
          <rect
            x="21"
            y="7"
            width="22"
            height="38"
            rx="4"
            fill="var(--color-cream)"
            stroke="var(--color-navy)"
            strokeWidth="3"
          />
          <path
            d="M13 49a22 22 0 0 0 38 0"
            stroke="var(--color-orange-400)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="m45 44 7 6-8 3"
            fill="var(--color-orange-400)"
            stroke="var(--color-navy)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="font-display text-[22px] font-black text-[var(--color-cream)]">
        {he.orientation.title}
      </h2>
      <p className="mt-2 max-w-[280px] text-center text-[14px] leading-6 text-white/80">
        {he.orientation.body}
      </p>
    </div>
  );
}
