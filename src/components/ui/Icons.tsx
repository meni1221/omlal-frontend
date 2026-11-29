/**
 * OMLAL icon set — game-style icons from the "Game Icons" collection, with a
 * few Font Awesome solid glyphs for universal actions. Consistent, chunky,
 * and recognisably from a board/party game rather than a website.
 */
import clsx from 'clsx';
import type { SVGProps } from 'react';
import type { IconType } from 'react-icons';
import {
  GiAlarmClock,
  GiBoltSpellCast,
  GiCardDraw,
  GiCardPick,
  GiCheckMark,
  GiCrossMark,
  GiDiceSixFacesSix,
  GiExitDoor,
  GiFireworkRocket,
  GiGamepadCross,
  GiHelp,
  GiHidden,
  GiHouse,
  GiImperialCrown,
  GiLaserWarning,
  GiLinkedRings,
  GiMedal,
  GiMeepleKing,
  GiMusicalNotes,
  GiPadlock,
  GiPartyPopper,
  GiPlainArrow,
  GiPlayButton,
  GiReturnArrow,
  GiRobotHelmet,
  GiScrollUnfurled,
  GiSettingsKnobs,
  GiShare,
  GiSpeaker,
  GiSpeakerOff,
  GiTargeted,
  GiTalk,
  GiTrashCan,
  GiTrophyCup,
  GiWifiRouter,
} from 'react-icons/gi';
import { FaPlus } from 'react-icons/fa6';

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

export const CopyIcon = make(GiScrollUnfurled);
export const ShareIcon = make(GiShare);
export const CheckIcon = make(GiCheckMark);
export const XIcon = make(GiCrossMark);
export const ClockIcon = make(GiAlarmClock);
export const WifiOffIcon = make(GiWifiRouter);
export const ChevronRightIcon = make(GiPlainArrow);
export const ChevronDownIcon = make(GiPlainArrow);
export const CrownIcon = make(GiImperialCrown);
export const UsersIcon = make(GiMeepleKing);
export const CardIcon = make(GiCardPick);
export const DeckIcon = make(GiCardDraw);
export const TrophyIcon = make(GiTrophyCup);
export const SparklesIcon = make(GiPartyPopper);
export const InfoIcon = make(GiTalk);
export const HelpIcon = make(GiHelp);
export const RefreshIcon = make(GiReturnArrow);
export const LogOutIcon = make(GiExitDoor);
export const PlusIcon = make(FaPlus);
export const LinkIcon = make(GiLinkedRings);
export const LockIcon = make(GiPadlock);
export const AlertIcon = make(GiLaserWarning);
export const EyeOffIcon = make(GiHidden);
export const PlayIcon = make(GiPlayButton);
export const TargetIcon = make(GiTargeted);
export const RobotIcon = make(GiRobotHelmet);
export const GaugeIcon = make(GiDiceSixFacesSix);
export const FireIcon = make(GiFireworkRocket);
export const MedalIcon = make(GiMedal);
export const BoltIcon = make(GiBoltSpellCast);
export const TrashIcon = make(GiTrashCan);
export const SettingsIcon = make(GiSettingsKnobs);
export const MusicIcon = make(GiMusicalNotes);
export const VolumeIcon = make(GiSpeaker);
export const MuteIcon = make(GiSpeakerOff);
export const GamepadIcon = make(GiGamepadCross);
export const HomeIcon = make(GiHouse);
