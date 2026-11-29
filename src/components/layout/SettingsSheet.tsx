import clsx from 'clsx';
import { he } from '@/i18n';
import { useSettingsStore } from '@/store/settingsStore';
import { music } from '@/lib/music';
import { getLocale, setLocale, type Locale } from '@/i18n';
import { Button, Card, Sheet } from '@/components/ui';
import {
  BoltIcon,
  MuteIcon,
  MusicIcon,
  PlusIcon,
  RobotIcon,
  VolumeIcon,
} from '@/components/ui/Icons';

export interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsSheet({ open, onClose }: SettingsSheetProps) {
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const sfxEnabled = useSettingsStore((s) => s.sfxEnabled);
  const volume = useSettingsStore((s) => s.volume);
  const botsCount = useSettingsStore((s) => s.botsCount);
  const setMusicEnabled = useSettingsStore((s) => s.setMusicEnabled);
  const setSfxEnabled = useSettingsStore((s) => s.setSfxEnabled);
  const setVolume = useSettingsStore((s) => s.setVolume);
  const setBotsCount = useSettingsStore((s) => s.setBotsCount);

  return (
    <Sheet open={open} onClose={onClose} title={he.settings.title} variant="bottom">
      <div className="flex flex-col gap-3 pb-6">
        <Card variant="plain" padding="default">
          <p className="text-[15px] font-bold text-[var(--color-navy)]">
            {he.settings.language}
          </p>
          <p className="mb-3 text-[12px] leading-snug text-[var(--color-text-secondary)]">
            {he.settings.languageHint}
          </p>
          <div className="flex gap-2">
            {(['he', 'en'] as Locale[]).map((locale) => (
              <Button
                key={locale}
                size="sm"
                variant={getLocale() === locale ? 'primary' : 'secondary'}
                className="flex-1"
                onClick={() => setLocale(locale)}
              >
                {locale === 'he' ? 'עברית' : 'English'}
              </Button>
            ))}
          </div>
        </Card>

        <Card variant="plain" padding="default">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <MusicIcon
                size={20}
                className={clsx(
                  musicEnabled ? 'text-[var(--color-blue-700)]' : 'text-[var(--color-text-secondary)]',
                )}
              />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[var(--color-navy)]">
                  {he.settings.music}
                </p>
                <p className="text-[12px] leading-snug text-[var(--color-text-secondary)]">
                  {he.settings.musicHint}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant={musicEnabled ? 'primary' : 'secondary'}
              leadingIcon={musicEnabled ? <MusicIcon size={15} /> : <MuteIcon size={15} />}
              onClick={() => {
                const next = !musicEnabled;
                setMusicEnabled(next);
                if (next) void music.unlock();
              }}
            >
              {musicEnabled ? he.settings.musicOn : he.settings.musicOff}
            </Button>
          </div>

          <label className="mt-4 block">
            <span className="flex items-center justify-between text-[13px] font-semibold text-[var(--color-navy)]">
              {he.settings.volume}
              <span dir="ltr" className="font-numeric text-[var(--color-blue-700)]">
                {Math.round(volume * 100)}%
              </span>
            </span>
            <span className="flex items-center gap-2">
              <VolumeIcon size={16} className="text-[var(--color-text-secondary)]" />
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(volume * 100)}
                aria-label={he.settings.volume}
                disabled={!musicEnabled}
                onChange={(event) => setVolume(Number(event.target.value) / 100)}
                className="h-11 flex-1 accent-[var(--color-blue-700)] disabled:opacity-40"
              />
            </span>
          </label>
        </Card>

        <Card variant="plain" padding="default">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <BoltIcon
                size={20}
                className={clsx(
                  sfxEnabled ? 'text-[var(--color-orange-500)]' : 'text-[var(--color-text-secondary)]',
                )}
              />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[var(--color-navy)]">
                  {he.settings.sfx}
                </p>
                <p className="text-[12px] leading-snug text-[var(--color-text-secondary)]">
                  {he.settings.sfxHint}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant={sfxEnabled ? 'primary' : 'secondary'}
              onClick={() => setSfxEnabled(!sfxEnabled)}
            >
              {sfxEnabled ? he.settings.sfxOn : he.settings.sfxOff}
            </Button>
          </div>
        </Card>

        <Card variant="plain" padding="default">
          <div className="flex items-start gap-2">
            <RobotIcon size={20} className="mt-0.5 text-[var(--color-blue-700)]" />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-[var(--color-navy)]">
                {he.settings.bots}
              </p>
              <p className="text-[12px] leading-snug text-[var(--color-text-secondary)]">
                {he.settings.botsHint}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label={he.common.less}
              disabled={botsCount === 0}
              onClick={() => setBotsCount(botsCount - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[24px] font-bold leading-none text-[var(--color-blue-700)] transition active:scale-95 disabled:opacity-40"
            >
              −
            </button>
            <span dir="ltr" className="min-w-[2ch] text-center font-numeric text-[28px] font-black text-[var(--color-blue-700)]">
              {botsCount}
            </span>
            <button
              type="button"
              aria-label={he.common.more}
              disabled={botsCount >= 7}
              onClick={() => setBotsCount(botsCount + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[24px] font-bold leading-none text-[var(--color-blue-700)] transition active:scale-95 disabled:opacity-40"
            >
              <PlusIcon size={20} />
            </button>
          </div>
        </Card>

        <Button size="lg" onClick={onClose}>
          {he.settings.done}
        </Button>
      </div>
    </Sheet>
  );
}
