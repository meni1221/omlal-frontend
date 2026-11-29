export interface MiseryBand {
  index: 1 | 2 | 3 | 4 | 5 | 6;
  label: string;
  color: string;
}

const BANDS: MiseryBand[] = [
  { index: 1, label: 'בסדר', color: 'var(--color-misery-1)' },
  { index: 2, label: 'מעצבן', color: 'var(--color-misery-2)' },
  { index: 3, label: 'מבאס', color: 'var(--color-misery-3)' },
  { index: 4, label: 'גרוע', color: 'var(--color-misery-4)' },
  { index: 5, label: 'נורא', color: 'var(--color-misery-5)' },
  { index: 6, label: 'אסון', color: 'var(--color-misery-6)' },
];

export function miseryBand(value: number): MiseryBand {
  const v = clamp(Math.round(value), 1, 100);
  if (v <= 20) return BANDS[0];
  if (v <= 40) return BANDS[1];
  if (v <= 60) return BANDS[2];
  if (v <= 80) return BANDS[3];
  if (v <= 95) return BANDS[4];
  return BANDS[5];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clampGuess(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return clamp(Math.round(value), 1, 100);
}

/** `mm:ss` for a non-negative millisecond duration. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function formatSeconds(ms: number): string {
  return String(Math.max(0, Math.ceil(ms / 1000)));
}

export function pluralCards(n: number): string {
  if (n === 1) return 'קלף אחד';
  return `${n} קלפים`;
}

export function joinNames(names: string[]): string {
  if (names.length === 0) return '';
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} ו${names[1]}`;
  return `${names.slice(0, -1).join(', ')} ו${names[names.length - 1]}`;
}

export function pluralPlayers(n: number): string {
  if (n === 1) return 'שחקן אחד';
  return `${n} שחקנים`;
}

/** Server-clock offset in ms (serverNow − localNow). */
export function serverOffset(serverTime: string | null | undefined): number {
  if (!serverTime) return 0;
  const parsed = Date.parse(serverTime);
  if (Number.isNaN(parsed)) return 0;
  return parsed - Date.now();
}

export function msLeft(deadlineAt: string | null | undefined, offset = 0): number | null {
  if (!deadlineAt) return null;
  const parsed = Date.parse(deadlineAt);
  if (Number.isNaN(parsed)) return null;
  return parsed - (Date.now() + offset);
}
