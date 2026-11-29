/**
 * OMLAL icon set — Font Awesome 6 solid glyphs, game-like and high contrast.
 * Icons are the primary visual language; decorative bitmap art is kept minimal.
 */
import clsx from 'clsx';
import type { SVGProps } from 'react';
import type { IconType } from 'react-icons';
import {
  FaBolt,
  FaBullseye,
  FaCheck,
  FaChevronDown,
  FaChevronRight,
  FaCircleInfo,
  FaClock,
  FaGear,
  FaMusic,
  FaVolumeHigh,
  FaVolumeXmark,
  FaCopy,
  FaCrown,
  FaDice,
  FaEyeSlash,
  FaFire,
  FaLayerGroup,
  FaLink,
  FaLock,
  FaMedal,
  FaPlay,
  FaPlus,
  FaRightFromBracket,
  FaRobot,
  FaRotateRight,
  FaShare,
  FaStar,
  FaTriangleExclamation,
  FaTrash,
  FaTrophy,
  FaUsers,
  FaWifi,
  FaXmark,
} from 'react-icons/fa6';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

function make(Icon: IconType) {
  return function OmlalIcon({ size = 24, className, ...rest }: IconProps) {
    return (
      <Icon
        size={size}
        className={clsx('shrink-0', className)}
        aria-hidden="true"
        focusable="false"
        {...rest}
      />
    );
  };
}

export const CopyIcon = make(FaCopy);
export const ShareIcon = make(FaShare);
export const CheckIcon = make(FaCheck);
export const XIcon = make(FaXmark);
export const ClockIcon = make(FaClock);
export const WifiOffIcon = make(FaWifi);
export const ChevronRightIcon = make(FaChevronRight);
export const ChevronDownIcon = make(FaChevronDown);
export const CrownIcon = make(FaCrown);
export const UsersIcon = make(FaUsers);
export const CardIcon = make(FaLayerGroup);
export const TrophyIcon = make(FaTrophy);
export const SparklesIcon = make(FaStar);
export const InfoIcon = make(FaCircleInfo);
export const RefreshIcon = make(FaRotateRight);
export const LogOutIcon = make(FaRightFromBracket);
export const PlusIcon = make(FaPlus);
export const LinkIcon = make(FaLink);
export const LockIcon = make(FaLock);
export const AlertIcon = make(FaTriangleExclamation);
export const EyeOffIcon = make(FaEyeSlash);
export const PlayIcon = make(FaPlay);

/* Game-specific icons — used prominently on the table, cards and controls. */
export const DeckIcon = make(FaLayerGroup);
export const TargetIcon = make(FaBullseye);
export const RobotIcon = make(FaRobot);
export const GaugeIcon = make(FaDice);
export const FireIcon = make(FaFire);
export const MedalIcon = make(FaMedal);
export const BoltIcon = make(FaBolt);
export const TrashIcon = make(FaTrash);
export const SettingsIcon = make(FaGear);
export const MusicIcon = make(FaMusic);
export const VolumeIcon = make(FaVolumeHigh);
export const MuteIcon = make(FaVolumeXmark);
