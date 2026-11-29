import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { avatarPalette, isAvatarId } from '@/lib/avatars';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

const SIZES: Record<AvatarSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72,
  xxl: 96,
};

export interface AvatarProps {
  id: string | null | undefined;
  name?: string;
  size?: AvatarSize;
  ring?: 'me' | 'reader' | 'inverse' | 'none';
  muted?: boolean;
  decorative?: boolean;
  className?: string;
}

function Glyph({ id, ink }: { id: string; ink: string }) {
  const common = {
    stroke: ink,
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (id) {
    case 'panda':
      return (
        <g {...common}>
          <circle cx="13.5" cy="13" r="6" fill={ink} />
          <circle cx="34.5" cy="13" r="6" fill={ink} />
          <ellipse cx="17" cy="25" rx="5.5" ry="6.5" fill={ink} />
          <ellipse cx="31" cy="25" rx="5.5" ry="6.5" fill={ink} />
          <circle cx="18" cy="25" r="1.6" fill="#fff" stroke="none" />
          <circle cx="30" cy="25" r="1.6" fill="#fff" stroke="none" />
          <ellipse cx="24" cy="33" rx="3.2" ry="2.2" fill={ink} />
        </g>
      );
    case 'fox':
      return (
        <g {...common}>
          <path d="M11 12 15 25l-6-2 2-11Z" fill={ink} />
          <path d="M37 12 33 25l6-2-2-11Z" fill={ink} />
          <path d="M14 24c0 8 4 13 10 13s10-5 10-13-4-9-10-9-10 1-10 9Z" fill="#fff" />
          <circle cx="20" cy="26" r="1.7" fill={ink} stroke="none" />
          <circle cx="28" cy="26" r="1.7" fill={ink} stroke="none" />
          <path d="M21 33h6l-3 3-3-3Z" fill={ink} />
        </g>
      );
    case 'cat':
      return (
        <g {...common}>
          <path d="m12 14 2 13 7-6-9-7ZM36 14l-2 13-7-6 9-7Z" fill={ink} />
          <circle cx="24" cy="27" r="11" fill="#fff" />
          <circle cx="20" cy="25" r="1.7" fill={ink} stroke="none" />
          <circle cx="28" cy="25" r="1.7" fill={ink} stroke="none" />
          <path d="M24 29v2M21 32h6" />
          <path d="M10 28h6M10 32h6M32 28h6M32 32h6" />
        </g>
      );
    case 'owl':
      return (
        <g {...common}>
          <path d="M12 15 9 8l8 4M36 15l3-7-8 4" fill={ink} />
          <circle cx="24" cy="27" r="13" fill="#fff" />
          <circle cx="18" cy="25" r="5.5" fill={ink} />
          <circle cx="30" cy="25" r="5.5" fill={ink} />
          <circle cx="18" cy="25" r="2" fill="#fff" stroke="none" />
          <circle cx="30" cy="25" r="2" fill="#fff" stroke="none" />
          <path d="M24 29l-3 4h6l-3-4Z" fill={ink} />
        </g>
      );
    case 'frog':
      return (
        <g {...common}>
          <circle cx="15" cy="15" r="6" fill="#fff" />
          <circle cx="33" cy="15" r="6" fill="#fff" />
          <circle cx="15" cy="15" r="2.4" fill={ink} stroke="none" />
          <circle cx="33" cy="15" r="2.4" fill={ink} stroke="none" />
          <path d="M12 25c0 8 5 13 12 13s12-5 12-13" fill="#fff" />
          <path d="M17 33c2 3 4 4 7 4s5-1 7-4" />
        </g>
      );
    case 'bear':
      return (
        <g {...common}>
          <circle cx="13" cy="15" r="6" fill={ink} />
          <circle cx="35" cy="15" r="6" fill={ink} />
          <circle cx="24" cy="27" r="13" fill="#fff" />
          <circle cx="19" cy="25" r="1.7" fill={ink} stroke="none" />
          <circle cx="29" cy="25" r="1.7" fill={ink} stroke="none" />
          <ellipse cx="24" cy="32" rx="5" ry="4" fill={ink} />
          <path d="M24 31v3" />
        </g>
      );
    case 'rabbit':
      return (
        <g {...common}>
          <ellipse cx="17" cy="11" rx="4.5" ry="9" fill="#fff" transform="rotate(-12 17 11)" />
          <ellipse cx="31" cy="11" rx="4.5" ry="9" fill="#fff" transform="rotate(12 31 11)" />
          <circle cx="24" cy="29" r="11" fill="#fff" />
          <circle cx="20" cy="27" r="1.6" fill={ink} stroke="none" />
          <circle cx="28" cy="27" r="1.6" fill={ink} stroke="none" />
          <path d="M24 31v2M22 35h4" />
        </g>
      );
    case 'koala':
      return (
        <g {...common}>
          <circle cx="11" cy="19" r="8" fill="#fff" />
          <circle cx="37" cy="19" r="8" fill="#fff" />
          <circle cx="24" cy="27" r="11" fill="#fff" />
          <circle cx="20" cy="25" r="1.6" fill={ink} stroke="none" />
          <circle cx="28" cy="25" r="1.6" fill={ink} stroke="none" />
          <ellipse cx="24" cy="31" rx="4" ry="5" fill={ink} />
        </g>
      );
    case 'tiger':
      return (
        <g {...common}>
          <circle cx="13" cy="14" r="6" fill={ink} />
          <circle cx="35" cy="14" r="6" fill={ink} />
          <circle cx="24" cy="27" r="13" fill="#fff" />
          <path d="M16 18l3 4M32 18l-3 4M15 27h5M28 27h5M17 34h4M27 34h4" />
          <circle cx="20" cy="25" r="1.6" fill={ink} stroke="none" />
          <circle cx="28" cy="25" r="1.6" fill={ink} stroke="none" />
          <path d="M22 31h4l-2 2-2-2Z" fill={ink} />
        </g>
      );
    case 'penguin':
      return (
        <g {...common}>
          <circle cx="24" cy="26" r="14" fill={ink} />
          <ellipse cx="24" cy="29" rx="9" ry="10" fill="#fff" />
          <circle cx="20" cy="21" r="1.7" fill="#fff" stroke="none" />
          <circle cx="28" cy="21" r="1.7" fill="#fff" stroke="none" />
          <path d="M24 24l-3 3h6l-3-3Z" fill="#fff" />
          <path d="M14 40l3-5M34 40l-3-5" />
        </g>
      );
    case 'sheep':
      return (
        <g {...common}>
          <circle cx="14" cy="18" r="6" fill="#fff" />
          <circle cx="34" cy="18" r="6" fill="#fff" />
          <circle cx="18" cy="11" r="5" fill="#fff" />
          <circle cx="30" cy="11" r="5" fill="#fff" />
          <circle cx="24" cy="26" r="10" fill="#fff" />
          <circle cx="20" cy="24" r="1.6" fill={ink} stroke="none" />
          <circle cx="28" cy="24" r="1.6" fill={ink} stroke="none" />
          <path d="M24 28v2M21 32h6" />
        </g>
      );
    case 'shark':
      return (
        <g {...common}>
          <path d="M8 28c4-9 10-14 16-14s12 5 16 14H8Z" fill="#fff" />
          <path d="M24 8l5 10h-10l5-10Z" fill={ink} />
          <circle cx="19" cy="24" r="1.7" fill={ink} stroke="none" />
          <circle cx="29" cy="24" r="1.7" fill={ink} stroke="none" />
          <path d="M13 31h22l-2 4-2-4-2 4-2-4-2 4-2-4-2 4-2-4-2 4-2-4Z" fill={ink} />
        </g>
      );
    default:
      return null;
  }
}

export function Avatar({
  id,
  name = '',
  size = 'md',
  ring = 'none',
  muted = false,
  decorative = false,
  className,
}: AvatarProps) {
  const px = SIZES[size];
  const palette = avatarPalette(id);
  const bg = `var(--color-avatar-${palette}-bg)`;
  const ink = `var(--color-avatar-${palette}-ink)`;
  const valid = isAvatarId(id ?? '');
  const initial = name.trim().charAt(0) || '?';

  const ringStyle: CSSProperties =
    ring === 'me'
      ? { boxShadow: '0 0 0 2px #fff, 0 0 0 4px var(--color-blue-500)' }
      : ring === 'reader'
        ? { boxShadow: '0 0 0 2px #fff, 0 0 0 4px var(--color-orange-500)' }
        : ring === 'inverse'
          ? { boxShadow: '0 0 0 2px rgba(255,255,255,0.9)' }
          : {};

  return (
    <span
      className={clsx('inline-flex shrink-0 items-center justify-center', className)}
      style={{ width: px, height: px, ...ringStyle }}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name || undefined}
      aria-hidden={decorative || undefined}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 48 48"
        className={clsx('block', muted && 'opacity-45')}
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="23" fill={bg} stroke={ink} strokeWidth="1.5" />
        {valid ? (
          <Glyph id={id as string} ink={ink} />
        ) : (
          <text
            x="24"
            y="25"
            textAnchor="middle"
            dominantBaseline="central"
            fill={ink}
            fontSize="20"
            fontWeight="700"
            fontFamily="Heebo, Rubik, sans-serif"
          >
            {initial}
          </text>
        )}
      </svg>
    </span>
  );
}
