import { beforeEach, describe, expect, it } from 'vitest';
import { SETTINGS_KEY, useSettingsStore } from './settingsStore';

beforeEach(() => {
  window.localStorage.clear();
  useSettingsStore.setState({
    musicEnabled: true,
    sfxEnabled: true,
    volume: 0.28,
    botsCount: 1,
  });
});

describe('settings store', () => {
  it('persists music, volume and bot count to localStorage', () => {
    const store = useSettingsStore.getState();
    store.setMusicEnabled(false);
    store.setSfxEnabled(false);
    store.setVolume(0.6);
    store.setBotsCount(3);
    const saved = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? '{}');
    expect(saved).toMatchObject({
      musicEnabled: false,
      sfxEnabled: false,
      volume: 0.6,
      botsCount: 3,
    });
  });

  it('clamps out-of-range values', () => {
    const store = useSettingsStore.getState();
    store.setVolume(2);
    store.setBotsCount(99);
    expect(useSettingsStore.getState().volume).toBe(1);
    expect(useSettingsStore.getState().botsCount).toBe(7);
    store.setVolume(-1);
    store.setBotsCount(-3);
    expect(useSettingsStore.getState().volume).toBe(0);
    expect(useSettingsStore.getState().botsCount).toBe(0);
  });
});
