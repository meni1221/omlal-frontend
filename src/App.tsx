import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { useSettingsStore } from '@/store/settingsStore';
import { music } from '@/lib/music';
import { sfx } from '@/lib/sfx';
import { getLocale } from '@/i18n';
import { GlobalSoundButton } from '@/components/layout/GlobalSoundButton';
import { OrientationGate } from '@/components/layout/OrientationGate';
import { Toaster } from '@/components/ui';
import { HomeScreen } from '@/screens/HomeScreen';
import { RoomScreen } from '@/screens/RoomScreen';

export default function App() {
  const loadConfig = useGameStore((s) => s.loadConfig);
  const wire = useGameStore((s) => s.wire);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const sfxEnabled = useSettingsStore((s) => s.sfxEnabled);
  const volume = useSettingsStore((s) => s.volume);
  const [locale, setLocaleState] = useState(getLocale());

  useEffect(() => {
    wire();
    void loadConfig();
  }, [loadConfig, wire]);

  useEffect(() => {
    music.setEnabled(musicEnabled, volume);
    sfx.setEnabled(sfxEnabled);
  }, [musicEnabled, sfxEnabled, volume]);

  useEffect(() => {
    if (!musicEnabled) return;
    const unlock = () => void music.unlock();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [musicEnabled]);

  useEffect(() => {
    const onLocale = () => setLocaleState(getLocale());
    window.addEventListener('omlal:locale', onLocale);
    return () => window.removeEventListener('omlal:locale', onLocale);
  }, []);

  return (
    <BrowserRouter>
      <OrientationGate />
      <GlobalSoundButton />
      <div key={locale} className="contents">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/join/:code" element={<HomeScreen />} />
          <Route path="/room/:code" element={<RoomScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Toaster />
    </BrowserRouter>
  );
}
