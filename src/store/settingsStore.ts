import { create } from 'zustand';

export const SETTINGS_KEY = 'omlal.settings.v1';

export interface Settings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  volume: number; // 0..1
  botsCount: number; // 0..7, used by the "play with bot" button
}

const DEFAULTS: Settings = {
  musicEnabled: true,
  sfxEnabled: true,
  volume: 0.28,
  botsCount: 1,
};

function load(): Settings {
  try {
    if (typeof window === 'undefined') return DEFAULTS;
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULTS;
    const value = JSON.parse(raw) as Partial<Settings>;
    return {
      musicEnabled:
        typeof value.musicEnabled === 'boolean' ? value.musicEnabled : DEFAULTS.musicEnabled,
      sfxEnabled:
        typeof value.sfxEnabled === 'boolean' ? value.sfxEnabled : DEFAULTS.sfxEnabled,
      volume:
        typeof value.volume === 'number' && value.volume >= 0 && value.volume <= 1
          ? value.volume
          : DEFAULTS.volume,
      botsCount:
        typeof value.botsCount === 'number' && value.botsCount >= 0 && value.botsCount <= 7
          ? Math.round(value.botsCount)
          : DEFAULTS.botsCount,
    };
  } catch {
    return DEFAULTS;
  }
}

function persist(settings: Settings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    /* private mode / quota — in-memory value still works */
  }
}

interface SettingsStore extends Settings {
  setMusicEnabled: (enabled: boolean) => void;
  setSfxEnabled: (enabled: boolean) => void;
  setVolume: (volume: number) => void;
  setBotsCount: (count: number) => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  ...load(),
  setMusicEnabled: (musicEnabled) =>
    set((state) => {
      const next = { ...state, musicEnabled };
      persist(next);
      return { musicEnabled };
    }),
  setSfxEnabled: (sfxEnabled) =>
    set((state) => {
      const next = { ...state, sfxEnabled };
      persist(next);
      return { sfxEnabled };
    }),
  setVolume: (volume) =>
    set((state) => {
      const next = { ...state, volume: Math.max(0, Math.min(1, volume)) };
      persist(next);
      return { volume: next.volume };
    }),
  setBotsCount: (botsCount) =>
    set((state) => {
      const next = { ...state, botsCount: Math.max(0, Math.min(7, Math.round(botsCount))) };
      persist(next);
      return { botsCount: next.botsCount };
    }),
}));
