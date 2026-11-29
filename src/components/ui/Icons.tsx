/**
 * OMLAL game icon set — chunky, filled, toy-like SVGs drawn in-house.
 * Not generic website line icons: bold shapes, rounded corners, game-piece energy.
 */
import clsx from 'clsx';
import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

function Shape({
  size = 24,
  className,
  children,
  ...rest
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={clsx('shrink-0', className)}
      {...rest}
    >
      {children}
    </svg>
  );
}

const R = { rx: 3, ry: 3 } as const;

export const CopyIcon = (p: IconProps) => (
  <Shape {...p}>
    <rect x="8" y="8" width="12" height="13" {...R} opacity=".55" />
    <rect x="4" y="4" width="12" height="13" {...R} />
    <rect x="7" y="7" width="6" height="2" rx="1" fill="#fff" opacity=".85" />
  </Shape>
);

export const ShareIcon = (p: IconProps) => (
  <Shape {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.6 10.6 15.4 6.5M8.6 13.4l6.8 4.1" stroke="currentColor" strokeWidth="2" />
  </Shape>
);

export const CheckIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M9.2 17.5 3.8 12l2.1-2.1 3.3 3.4 8.9-8.9 2.1 2.1z" />
  </Shape>
);

export const XIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="m5.6 4.2 6.4 6.4 6.4-6.4 2.1 2.1-6.4 6.4 6.4 6.4-2.1 2.1-6.4-6.4-6.4 6.4-2.1-2.1 6.4-6.4-6.4-6.4z" />
  </Shape>
);

export const ClockIcon = (p: IconProps) => (
  <Shape {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="6.4" fill="#fff" opacity=".9" />
    <path d="M11 6.5h2v6l4 2.4-1.1 1.7L11 13.6z" />
  </Shape>
);

export const WifiOffIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M12 19h.01M8 15.5a6 6 0 0 1 8 0M4.8 12a11 11 0 0 1 14.4 0M2 8.8a16 16 0 0 1 20 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M3 3l18 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </Shape>
);

export const ChevronRightIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="m9 4 8 8-8 8-2.2-2.2L12.6 12 6.8 6.2z" />
  </Shape>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="m4 9 8 8 8-8-2.2-2.2L12 12.6 6.2 6.8z" />
  </Shape>
);

export const CrownIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M2.6 7.5 7.5 11 12 3.5 16.5 11l4.9-3.5-1.6 11H4.2z" />
    <rect x="4.2" y="19" width="15.6" height="2.6" rx="1.3" />
  </Shape>
);

export const UsersIcon = (p: IconProps) => (
  <Shape {...p}>
    <circle cx="9" cy="8" r="4" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0z" />
    <circle cx="18" cy="9" r="3" opacity=".75" />
    <path d="M15.5 20a5 5 0 0 1 6-4.8z" opacity=".75" />
  </Shape>
);

export const CardIcon = (p: IconProps) => (
  <Shape {...p}>
    <rect x="6" y="3" width="14" height="18" rx="3" opacity=".55" />
    <rect x="3" y="5" width="14" height="18" rx="3" />
    <path d="M6 9h8v2H6zm0 3h8v2H6zm0 3h5v2H6z" fill="#fff" />
  </Shape>
);

export const DeckIcon = CardIcon;

export const TrophyIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M7 3h10v6a5 5 0 0 1-10 0z" />
    <path d="M7 5H4.5A1.5 1.5 0 0 0 3 6.5C3 9 5 11 7.5 11zM17 5h2.5A1.5 1.5 0 0 1 21 6.5C21 9 19 11 16.5 11z" opacity=".8" />
    <path d="M11 13h2v4h-2zm-3 5h8v2.5H8z" />
  </Shape>
);

export const SparklesIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="m12 2 2.2 6 6 2.2-6 2.2L12 18l-2.2-5.6-6-2.2 6-2.2z" />
    <path d="m19 15 1 3 3 1-3 1-1 3-1-3-3-1 3-1z" opacity=".75" />
  </Shape>
);

export const InfoIcon = (p: IconProps) => (
  <Shape {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="7.5" r="1.6" fill="#fff" />
    <rect x="10.8" y="10.5" width="2.4" height="7" rx="1.2" fill="#fff" />
  </Shape>
);

export const HelpIcon = (p: IconProps) => (
  <Shape {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M9.2 9a3 3 0 0 1 5.8 1c0 2-2.9 2.4-2.9 4.2h-2c0-2.7 2.9-2.6 2.9-4a1 1 0 0 0-1.9-.4z" fill="#fff" />
    <circle cx="12" cy="17" r="1.4" fill="#fff" />
  </Shape>
);

export const RefreshIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M20 11a8 8 0 0 0-13.7-5.6L4 8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M4 3.5V8h4.5z" />
    <path d="M4 13a8 8 0 0 0 13.7 5.6L20 16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M20 20.5V16h-4.5z" />
  </Shape>
);

export const LogOutIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M14 3h4a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-4v-3h4V6h-4z" />
    <path d="m9 7 5 5-5 5-2.2-2.2L9.6 12 6.8 9.2z" />
    <rect x="2" y="10.8" width="9" height="2.4" rx="1.2" />
  </Shape>
);

export const PlusIcon = (p: IconProps) => (
  <Shape {...p}>
    <rect x="10" y="3" width="4" height="18" rx="2" />
    <rect x="3" y="10" width="18" height="4" rx="2" />
  </Shape>
);

export const LinkIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M9.5 14.5a4 4 0 0 1 0-5.7l2.8-2.8a4 4 0 0 1 5.7 5.7l-1.4 1.4-2-2 1.3-1.3a1.6 1.6 0 0 0-2.3-2.3l-2.8 2.8a1.6 1.6 0 0 0 0 2.3z" />
    <path d="M14.5 9.5a4 4 0 0 1 0 5.7l-2.8 2.8a4 4 0 0 1-5.7-5.7l1.4-1.4 2 2-1.3 1.3a1.6 1.6 0 0 0 2.3 2.3l2.8-2.8a1.6 1.6 0 0 0 0-2.3z" />
  </Shape>
);

export const LockIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="2.4" fill="none" />
    <rect x="4.5" y="10" width="15" height="11" rx="3.5" />
    <circle cx="12" cy="15" r="1.8" fill="#fff" />
  </Shape>
);

export const AlertIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M12 2.5 22.5 21h-21z" />
    <rect x="10.8" y="9" width="2.4" height="6.5" rx="1.2" fill="#fff" />
    <circle cx="12" cy="18" r="1.3" fill="#fff" />
  </Shape>
);

export const EyeOffIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M12 5c5 0 9 4.5 9.5 7-1 2.6-4.4 6-9.5 6-4.7 0-8.4-3.2-9.5-6C3 9.6 7 5 12 5z" />
    <circle cx="12" cy="12" r="3.2" fill="#fff" />
    <path d="M3 3l18 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </Shape>
);

export const PlayIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M6.5 3.8v16.4L20 12z" />
  </Shape>
);

export const TargetIcon = (p: IconProps) => (
  <Shape {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.6" fill="#fff" />
    <circle cx="12" cy="12" r="2.4" />
  </Shape>
);

export const RobotIcon = (p: IconProps) => (
  <Shape {...p}>
    <rect x="7" y="3" width="2.6" height="4" rx="1.3" />
    <circle cx="12" cy="3.5" r="2" />
    <rect x="14.4" y="3" width="2.6" height="4" rx="1.3" />
    <rect x="3.5" y="7" width="17" height="14" rx="4.5" />
    <circle cx="9" cy="13" r="1.8" fill="#fff" />
    <circle cx="15" cy="13" r="1.8" fill="#fff" />
    <path d="M9.5 17h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </Shape>
);

export const GaugeIcon = (p: IconProps) => (
  <Shape {...p}>
    <rect x="3" y="4" width="18" height="16" rx="4" />
    <circle cx="8" cy="9" r="1.6" fill="#1746C8" />
    <circle cx="12" cy="9" r="1.6" fill="#F58220" />
    <circle cx="16" cy="9" r="1.6" fill="#1746C8" />
    <circle cx="8" cy="15" r="1.6" fill="#F58220" />
    <circle cx="12" cy="15" r="1.6" fill="#1746C8" />
  </Shape>
);

export const FireIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M12 2s1 4-2 7c-2 2-3 3.5-3 6a5 5 0 0 0 10 0c0-2.5-1.5-4-2.5-6-1 2-2 2.5-2.5 1-.5-2 1.5-5 0-8z" />
  </Shape>
);

export const MedalIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M8 2h3l2 5-3 2zM16 2h-3l-2 5 3 2z" opacity=".8" />
    <circle cx="12" cy="15" r="7" />
    <path d="m12 10 1.4 2.9 3.2.5-2.3 2.2.5 3.2L12 17.2l-2.8 1.6.5-3.2-2.3-2.2 3.2-.5z" fill="#fff" />
  </Shape>
);

export const BoltIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M13.5 2 5 13h5.5L9 22l10-12h-5.5z" />
  </Shape>
);

export const TrashIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M4 6h16l-1 15H5z" />
    <path d="M9 3h6l1 3H8z" />
    <path d="M9 10h2v7H9zm4 0h2v7h-2z" fill="#fff" />
  </Shape>
);

export const SettingsIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M10 2h4l.8 2.6 2.2 1 2.4-1.2 2 2-1.2 2.4 1 2.2 2.8.8v4l-2.8.8-1 2.2 1.2 2.4-2 2-2.4-1.2-2.2 1-.8 2.8h-4l-.8-2.8-2.2-1-2.4 1.2-2-2 1.2-2.4-1-2.2L2 13.9v-4l2.8-.8 1-2.2L4.6 4.5l2-2 2.4 1.2 2.2-1z" />
    <circle cx="12" cy="11.9" r="3.2" fill="#fff" />
  </Shape>
);

export const MusicIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M20 3v12.5a3.5 3.5 0 1 1-2-3.2V7l-8 2v9.5a3.5 3.5 0 1 1-2-3.2V7.5z" />
  </Shape>
);

export const VolumeIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M3 9h4l5-4v14l-5-4H3z" />
    <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
  </Shape>
);

export const MuteIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M3 9h4l5-4v14l-5-4H3z" />
    <path d="m16 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </Shape>
);

export const GamepadIcon = (p: IconProps) => (
  <Shape {...p}>
    <path d="M7 6h10a5 5 0 0 1 5 5.4l-.7 6A3 3 0 0 1 18.3 20c-1.4 0-2.3-.8-3.3-2H9.1c-1 1.2-1.9 2-3.3 2a3 3 0 0 1-3-2.6l-.7-6A5 5 0 0 1 7 6z" />
    <path d="M7.5 10h4v2H9.5v2h-2zm7 0h2v2h2v2h-2v2h-2v-2h-2v-2h2z" fill="#fff" />
  </Shape>
);
