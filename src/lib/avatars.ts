export interface AvatarPreset {
  id: string;
  label: string;
  palette: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
}

/** Canonical preset catalog. Unknown ids fall back to an initial disc. */
export const AVATARS: AvatarPreset[] = [
  { id: 'panda', label: 'פנדה', palette: 8 },
  { id: 'fox', label: 'שועל', palette: 2 },
  { id: 'cat', label: 'חתול', palette: 7 },
  { id: 'owl', label: 'ינשוף', palette: 4 },
  { id: 'frog', label: 'צפרדע', palette: 3 },
  { id: 'bear', label: 'דוב', palette: 2 },
  { id: 'rabbit', label: 'ארנב', palette: 5 },
  { id: 'koala', label: 'קואלה', palette: 8 },
  { id: 'tiger', label: 'טיגריס', palette: 2 },
  { id: 'penguin', label: 'פינגווין', palette: 6 },
  { id: 'sheep', label: 'כבשה', palette: 1 },
  { id: 'shark', label: 'כריש', palette: 6 },
];

export const AVATAR_IDS = AVATARS.map((a) => a.id);

export function avatarById(id: string | null | undefined): AvatarPreset | null {
  if (!id) return null;
  return AVATARS.find((a) => a.id === id) ?? null;
}

export function isAvatarId(id: string): boolean {
  return AVATAR_IDS.includes(id);
}

export function randomAvatar(): string {
  return AVATAR_IDS[Math.floor(Math.random() * AVATAR_IDS.length)];
}

export function avatarLabel(id: string | null | undefined): string {
  return avatarById(id)?.label ?? 'דמות';
}

export function avatarPalette(id: string | null | undefined): AvatarPreset['palette'] {
  return avatarById(id)?.palette ?? 8;
}

/** Deterministic stable hash, used for card tilt variety. */
export function stableHash(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}
