import { getLocale } from '@/i18n';

export interface MiseryBand {
  index: 1 | 2 | 3 | 4 | 5 | 6;
  label: string;
  color: string;
}

const COLORS = [
  'var(--color-misery-1)',
  'var(--color-misery-2)',
  'var(--color-misery-3)',
  'var(--color-misery-4)',
  'var(--color-misery-5)',
  'var(--color-misery-6)',
];

const LABELS: Record<'he' | 'en', string[]> = {
  he: ['בסדר', 'מעצבן', 'מבאס', 'גרוע', 'נורא', 'אסון'],
  en: ['fine', 'annoying', 'ugh', 'bad', 'awful', 'disaster'],
};

function bands(): MiseryBand[] {
  const locale = getLocale();
  return LABELS[locale].map((label, index) => ({
    index: (index + 1) as MiseryBand['index'],
    label,
    color: COLORS[index]!,
  }));
}

export function miseryBand(value: number): MiseryBand {
  const v = clamp(Math.round(value), 1, 100);
  const list = bands();
  if (v <= 20) return list[0];
  if (v <= 40) return list[1];
  if (v <= 60) return list[2];
  if (v <= 80) return list[3];
  if (v <= 95) return list[4];
  return list[5];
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
