import { en } from './en';
import { he as heDictionary, type HeStrings } from './he';

export type Locale = 'he' | 'en';

const STORAGE_KEY = 'omlal.locale';

function readLocale(): Locale {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'he';
  } catch {
    return 'he';
  }
}

let currentLocale: Locale = readLocale();

function applyDocumentLocale(locale: Locale): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'he' ? 'rtl' : 'ltr';
}

applyDocumentLocale(currentLocale);

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: Locale): void {
  currentLocale = locale === 'en' ? 'en' : 'he';
  try {
    window.localStorage.setItem(STORAGE_KEY, currentLocale);
  } catch {
    /* private mode — keep in memory */
  }
  applyDocumentLocale(currentLocale);
  window.dispatchEvent(new Event('omlal:locale'));
}

/**
 * Stable import surface. Components keep importing `{ he }`, but the proxy
 * resolves every top-level key against the active locale at render time.
 */
const dictionary = (): HeStrings =>
  currentLocale === 'en' ? (en as unknown as HeStrings) : heDictionary;

export const he: HeStrings = new Proxy(heDictionary, {
  get(_target, property) {
    return dictionary()[property as keyof HeStrings];
  },
}) as HeStrings;

export const strings = he;
