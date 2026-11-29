/**
 * OMLAL game icon set — chunky, sticker-like glyphs with thick navy outlines,
 * saturated fills and a hard drop edge. Original artwork, inspired by the
 * cartoon UI genre (not copied from any specific game).
 */
import clsx from 'clsx';
import type { ReactNode, SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

function Chunky({
  size = 24,
  className,
  children,
  ...rest
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={clsx('game-icon shrink-0', className)}
      {...rest}
    >
      <g
        transform="translate(0 1.3)"
        opacity="0.32"
        fill="#14213D"
        stroke="#14213D"
        strokeWidth="3.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {children}
      </g>
      <g
        fill="currentColor"
        stroke="#14213D"
        strokeWidth="2.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {children}
      </g>
      <path
        d="M6.5 6.5h7"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

const make = (node: ReactNode) => (p: IconProps) => <Chunky {...p}>{node}</Chunky>;

export const CopyIcon = make(
  <>
    <rect x="8" y="7" width="12" height="13" rx="3" />
    <rect x="4" y="4" width="12" height="12" rx="3" fill="#fff" />
  </>,
);
export const ShareIcon = make(
  <>
    <circle cx="18" cy="5" r="3" fill="#FFAD4D" />
    <circle cx="6" cy="12" r="3" fill="#FFAD4D" />
    <circle cx="18" cy="19" r="3" fill="#FFAD4D" />
    <path d="M8.5 10.5 15.5 6.8M8.5 13.5l7 3.7" fill="none" />
  </>,
);
export const CheckIcon = make(<path d="M4 13l5 5L21 5" />);
export const XIcon = make(<path d="M5 5l14 14M19 5 5 19" fill="none" />);
export const ClockIcon = make(
  <>
    <circle cx="12" cy="12" r="9" fill="#FFAD4D" />
    <path d="M12 6.5v6l4 2.5" fill="none" />
  </>,
);
export const WifiOffIcon = make(
  <>
    <path d="M3 9a15 15 0 0 1 18 0M6 12.5a10 10 0 0 1 12 0" fill="none" />
    <circle cx="12" cy="18" r="1.8" />
    <path d="M3 3l18 18" fill="none" />
  </>,
);
export const ChevronRightIcon = make(<path d="m8 4 9 8-9 8z" />);
export const ChevronDownIcon = make(<path d="m4 8 8 9 8-9z" />);
export const CrownIcon = make(
  <>
    <path d="M2.5 7.5 7 11l5-7 5 7 4.5-3.5-1.7 11H4.2z" fill="#FFAD4D" />
    <path d="M4.5 19.5h15" fill="none" />
  </>,
);
export const UsersIcon = make(
  <>
    <circle cx="9" cy="8" r="4" />
    <path d="M2 20a7 7 0 0 1 14 0z" />
    <circle cx="18" cy="9" r="3" fill="#FFAD4D" />
    <path d="M15.5 20a5 5 0 0 1 6.5-4.8z" fill="#FFAD4D" />
  </>,
);
export const CardIcon = make(
  <>
    <rect x="5" y="3" width="14" height="18" rx="3" />
    <path d="M8 8h8M8 12h8M8 16h5" fill="none" stroke="#fff" strokeWidth="1.8" />
  </>,
);
export const DeckIcon = make(
  <>
    <rect x="3" y="5" width="14" height="16" rx="3" opacity=".7" />
    <rect x="7" y="3" width="14" height="16" rx="3" />
    <path d="M10 8h8M10 12h8" fill="none" stroke="#fff" strokeWidth="1.8" />
  </>,
);
export const TrophyIcon = make(
  <>
    <path d="M7 3h10v6a5 5 0 0 1-10 0z" fill="#FFAD4D" />
    <path d="M7 5H4.5V9c0 2 1.5 3 3 3M17 5h2.5V9c0 2-1.5 3-3 3" fill="none" />
    <path d="M11 14h2v4h-2zM8 19h8" />
  </>,
);
export const SparklesIcon = make(
  <>
    <path d="m12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="#FFAD4D" />
    <path d="m19 16 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
  </>,
);
export const InfoIcon = make(
  <>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="7.5" r="1.6" fill="#fff" />
    <rect x="10.8" y="10.5" width="2.4" height="7" rx="1.2" fill="#fff" />
  </>,
);
export const HelpIcon = make(
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M9 9a3 3 0 0 1 6 0c0 2-3 2.3-3 4.2" fill="none" stroke="#fff" strokeWidth="2.4" />
    <circle cx="12" cy="17" r="1.5" fill="#fff" />
  </>,
);
export const RefreshIcon = make(
  <>
    <path d="M20 11a8 8 0 0 0-14-5" fill="none" />
    <path d="M4 3v5h5z" />
    <path d="M4 13a8 8 0 0 0 14 5" fill="none" />
    <path d="M20 21v-5h-5z" />
  </>,
);
export const LogOutIcon = make(
  <>
    <path d="M14 3h4a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-4" />
    <path d="M3 12h11M10 8l4 4-4 4" fill="none" />
  </>,
);
export const PlusIcon = make(
  <>
    <rect x="10" y="3" width="4" height="18" rx="2" />
    <rect x="3" y="10" width="18" height="4" rx="2" />
  </>,
);
export const LinkIcon = make(
  <>
    <path d="M9.5 14.5a4 4 0 0 1 0-5.7l2.8-2.8a4 4 0 0 1 5.7 5.7l-1.4 1.4-2-2 1.3-1.3a1.6 1.6 0 0 0-2.3-2.3l-2.8 2.8a1.6 1.6 0 0 0 0 2.3z" />
    <path d="M14.5 9.5a4 4 0 0 1 0 5.7l-2.8 2.8a4 4 0 0 1-5.7-5.7l1.4-1.4 2 2-1.3 1.3a1.6 1.6 0 0 0 2.3 2.3l2.8-2.8a1.6 1.6 0 0 0 0-2.3z" />
  </>,
);
export const LockIcon = make(
  <>
    <path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" />
    <rect x="4" y="10" width="16" height="11" rx="4" fill="#FFAD4D" />
    <circle cx="12" cy="15" r="1.8" fill="#fff" />
  </>,
);
export const AlertIcon = make(
  <>
    <path d="M12 2.5 22 21H2z" fill="#FFAD4D" />
    <rect x="10.8" y="9" width="2.4" height="6.5" rx="1.2" fill="#fff" />
    <circle cx="12" cy="18.5" r="1.3" fill="#fff" />
  </>,
);
export const EyeOffIcon = make(
  <>
    <path d="M12 5c5 0 9 4.5 9.5 7-1 2.5-4.4 6-9.5 6-4.7 0-8.4-3.2-9.5-6C3 9.6 7 5 12 5z" />
    <circle cx="12" cy="12" r="3" fill="#fff" />
    <path d="M3 3l18 18" fill="none" />
  </>,
);
export const PlayIcon = make(<path d="M6.5 3.5v17l14-8.5z" fill="#FFAD4D" />);
export const PauseIcon = make(
  <>
    <rect x="5" y="4" width="5" height="16" rx="2" fill="#FFAD4D" />
    <rect x="14" y="4" width="5" height="16" rx="2" fill="#FFAD4D" />
  </>,
);
export const TargetIcon = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.4" fill="#fff" />
    <circle cx="12" cy="12" r="2.4" fill="#FFAD4D" />
  </>,
);
export const RobotIcon = make(
  <>
    <rect x="7" y="3" width="2.6" height="4" rx="1.3" />
    <circle cx="12" cy="3.5" r="2" fill="#FFAD4D" />
    <rect x="14.4" y="3" width="2.6" height="4" rx="1.3" />
    <rect x="3.5" y="7" width="17" height="14" rx="5" />
    <circle cx="9" cy="13" r="1.8" fill="#fff" />
    <circle cx="15" cy="13" r="1.8" fill="#fff" />
    <path d="M9.5 17h5" fill="none" stroke="#fff" strokeWidth="2" />
  </>,
);
export const GaugeIcon = make(
  <>
    <rect x="3" y="4" width="18" height="16" rx="4" />
    <circle cx="8" cy="9" r="1.6" fill="#FFAD4D" />
    <circle cx="12" cy="9" r="1.6" fill="#fff" />
    <circle cx="16" cy="9" r="1.6" fill="#FFAD4D" />
    <circle cx="8" cy="15" r="1.6" fill="#fff" />
    <circle cx="12" cy="15" r="1.6" fill="#FFAD4D" />
    <circle cx="16" cy="15" r="1.6" fill="#fff" />
  </>,
);
export const FireIcon = make(
  <>
    <path d="M12 2s1 4-2 7c-2 2-3 3.5-3 6a5 5 0 0 0 10 0c0-2.5-1.5-4-2.5-6-1 2-2 2.5-2.5 1-.5-2 1.5-5 0-8z" fill="#FFAD4D" />
  </>,
);
export const MedalIcon = make(
  <>
    <path d="M8 2h3l2 5-3 2zM16 2h-3l-2 5 3 2z" />
    <circle cx="12" cy="15" r="7" fill="#FFAD4D" />
    <path d="m12 10 1.4 3 3.2.4-2.3 2.2.5 3.2L12 17.2l-2.8 1.6.5-3.2-2.3-2.2 3.2-.4z" fill="#fff" />
  </>,
);
export const BoltIcon = make(<path d="M13.5 2 5 13h5.5L9 22l10-12h-5.5z" fill="#FFAD4D" />);
export const TrashIcon = make(
  <>
    <path d="M4 6h16l-1 15H5z" />
    <path d="M9 3h6l1 3H8z" />
    <path d="M9 10h2v7H9zm4 0h2v7h-2z" fill="#fff" />
  </>,
);
export const SettingsIcon = make(
  <>
    <circle cx="12" cy="12" r="4.2" fill="#fff" />
    <circle cx="12" cy="12" r="9" fill="none" strokeWidth="3.5" strokeDasharray="5 3.5" />
  </>,
);
export const MusicIcon = make(
  <>
    <path d="M20 3v12.5a3.5 3.5 0 1 1-2-3.2V7L8 9.5V19a3.5 3.5 0 1 1-2-3.2V7.5z" />
  </>,
);
export const VolumeIcon = make(
  <>
    <path d="M3 9h4l5-4v14l-5-4H3z" />
    <path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="#fff" strokeWidth="2" />
  </>,
);
export const MuteIcon = make(
  <>
    <path d="M3 9h4l5-4v14l-5-4H3z" />
    <path d="m16 9 5 6m0-6-5 6" fill="none" stroke="#fff" strokeWidth="2.2" />
  </>,
);
export const GamepadIcon = make(
  <>
    <path d="M7 6h10a5 5 0 0 1 5 5.4l-.7 6A3 3 0 0 1 18.3 20c-1.4 0-2.3-.8-3.3-2H9.1c-1 1.2-1.9 2-3.3 2a3 3 0 0 1-3-2.6l-.7-6A5 5 0 0 1 7 6z" />
    <path d="M7.5 10h4v2H9.5v2h-2zm7 0h2v2h2v2h-2v2h-2v-2h-2v-2h2z" fill="#fff" />
  </>,
);
export const HomeIcon = make(
  <>
    <path d="M3 11 12 3l9 8v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <path d="M9 22v-7h6v7" fill="#fff" />
  </>,
);
