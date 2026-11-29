import { he } from '@/i18n/he';

export const NAME_MIN = 2;
export const NAME_MAX = 20;
export const CODE_LENGTH = 5;

const VALID_CODE = /^[A-HJ-NP-Z2-9]{5}$/;
const AMBIGUOUS = /[0O1I]/;

export function collapseWhitespace(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function graphemeLength(value: string): number {
  return Array.from(value).length;
}

export function validateName(raw: string): string | null {
  const name = collapseWhitespace(raw);
  const length = graphemeLength(name);
  if (length < NAME_MIN || length > NAME_MAX) return he.home.invalidName;
  return null;
}

export function normalizeName(raw: string): string {
  return collapseWhitespace(raw);
}

/** Uppercase, strip spaces/dashes, keep only Latin letters and digits. */
export function normalizeCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[\s\-_]/g, '')
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, CODE_LENGTH);
}

export function hasAmbiguousChars(code: string): boolean {
  return AMBIGUOUS.test(code);
}

export function isCompleteCode(code: string): boolean {
  return VALID_CODE.test(normalizeCode(code));
}

export function validateCode(raw: string): string | null {
  const code = normalizeCode(raw);
  if (code.length !== CODE_LENGTH) return he.home.invalidCode;
  if (hasAmbiguousChars(code)) return he.home.ambiguous;
  if (!VALID_CODE.test(code)) return he.home.invalidCode;
  return null;
}
