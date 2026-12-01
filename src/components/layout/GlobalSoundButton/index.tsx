import { useLocation } from 'react-router-dom';
import { he } from '@/i18n';
import { music } from '@/lib/music';
import { useSettingsStore } from '@/store/settingsStore';
import { AssetIcon } from '@/components/ui';

/** Always-available music toggle, above the action dock on every screen. */
export function GlobalSoundButton() {
  const inGame = useLocation().pathname.startsWith('/room/');
  const enabled = useSettingsStore((s) => s.musicEnabled);
  const setMusicEnabled = useSettingsStore((s) => s.setMusicEnabled);

  return (
    <button
      type="button"
      aria-label={enabled ? he.settings.musicOn : he.settings.musicOff}
      onClick={() => {
        const next = !enabled;
        setMusicEnabled(next);
        if (next) void music.unlock();
      }}
      className="global-sound-button fixed flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/95 text-[var(--color-blue-700)] shadow-[var(--shadow-md)] transition active:scale-95"
      style={{
        zIndex: 'var(--z-dock)',
        insetInlineStart: '10px',
        bottom: inGame
          ? 'calc(88px + env(safe-area-inset-bottom, 0px))'
          : 'calc(12px + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <AssetIcon name={enabled ? 'Music' : 'Mute'} size={22} tone={enabled ? 'blue' : 'orange'} />
    </button>
  );
}
