# OMLAL — DESIGN SYSTEM

Visual language for **אומלל**: a premium, playful Hebrew party game. Everything here is
derived from the official logo (blue burst, orange hoodie, cream lettering, navy outline)
and implemented as CSS custom properties in `src/styles/tokens.css`.

## 1. Brand foundation

| Role | Token | Hex |
| --- | --- | --- |
| Primary action / brand | `--color-blue-700` | `#1746C8` |
| Bright blue / links | `--color-blue-500` | `#2463EB` |
| Sky highlight | `--color-blue-400` | `#4C8DFF` |
| Warm accent / CTA | `--color-orange-500` | `#F58220` |
| Orange glow | `--color-orange-400` | `#FF8A24` |
| Soft orange | `--color-orange-300` | `#FFAD4D` |
| App background | `--color-bg` | `#F3F6FC` |
| Ink / outlines | `--color-navy` | `#14213D` |
| Logo lettering | `--color-cream` | `#FBF0E4` |
| Surface | `--color-white` | `#FFFFFF` |
| Success | `--color-success` | `#1FA971` |
| Danger | `--color-danger` | `#E5484D` |

**Usage ratio:** 60 % background/white, 25 % blue, 15 % orange. Orange is reserved for the
single primary action of a screen and for reward moments. Never place orange text on blue.

**Gradients:** `--gradient-brand` for hero/headers, `--gradient-sun` for the primary CTA,
`--gradient-night` for the reveal stage, `--gradient-paper` for cards.

## 2. Typography

- Display: **Heebo** 700–900, tight leading (`--leading-tight`), used for logo lockups,
  screen titles, the misery number, and score values.
- Body: **Rubik** 400–600, comfortable leading, used for scenarios, labels, helper text.
- Scale: `--text-xs` 12 → `--text-hero` `clamp(2.5rem, 11vw, 3.75rem)`.
- Hebrew rules: no letter-spacing, no all-caps, no faux-bold, numerals stay LTR.
- Scenario text: 20–22 px, 4 lines max on 390 px, never below 16 px.

## 3. Space, shape, elevation

- 4 pt base: `--space-1…16`. Screen gutter 20 px, section gap 24 px, card padding 24 px.
- Radii: chips `--radius-pill`, inputs `--radius-md`, cards `--radius-card` (24 px),
  hero cards `--radius-xl` (28 px). Cards are never sharp.
- Elevation: `--shadow-sm` for chips, `--shadow-card` for surfaces,
  `--shadow-pop` for primary CTA, `--shadow-orange` for reward moments.
- Cards get a 1 px `--color-border` hairline plus a soft shadow; blue cards invert to white text.

## 4. Motion

| Token | Value | Use |
| --- | --- | --- |
| `--duration-fast` | 140 ms | press, hover, toggles |
| `--duration-base` | 240 ms | screen transitions, toasts |
| `--duration-slow` | 420 ms | card entrance |
| `--duration-reveal` | 720 ms | score reveal choreography |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | default |
| `--ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | reward pop |

Rules: press = scale 0.97; entrance = 12–24 px rise + fade; reward = spring pop with a single
confetti burst; every animation has a `prefers-reduced-motion` fallback (already global in
`index.css`). Never animate more than two properties at once.

## 5. Iconography & illustration

- 24 px rounded-stroke line icons, 2 px stroke, navy on light and white on blue.
- Emoji avatars (10 presets: panda, fox, cat, frog, penguin, lion, koala, owl, shark, dino)
  inside a 44 px cream/blue disc with a navy ring.
- Illustrations: flat vector with navy outline and orange accents, matching the logo's
  cartoon energy. No stock photos, no third-party characters, no imitation of existing games.

## 6. Accessibility

- Contrast ≥ 4.5:1 for text, ≥ 3:1 for UI. Orange `#F58220` on white is decorative only.
- Touch targets ≥ 44×44 px, 8 px minimum gap between adjacent targets.
- Visible focus: 3 px `--color-orange-400` ring with 2 px offset.
- Misery scale is operable with arrows, Home/End, and PageUp/PageDown.
- Never rely on color alone: success/failure always pairs an icon + Hebrew label.
- Respect `100dvh`, safe-area insets, and iOS 16 px minimum input font size.

## 7. RTL rules

- Root is `dir="rtl"`; all layouts use logical properties (`margin-inline`, `inset-inline`).
- The misery scale runs right→left: 1 on the right edge, 100 on the left.
- Directional icons (arrows, chevrons) are mirrored; clocks and numbers are not.
- Phone numbers, room codes, and scores render LTR with `dir="ltr"` wrappers.
- Copy is Hebrew; avoid transliterated English. Latin brand names stay as-is.

## 8. Component checklist (implementation)

- [ ] `Button` primary/secondary/ghost/danger, sizes sm/md/lg, loading + disabled.
- [ ] `Card` surface with optional blue/orange variants.
- [ ] `ScenarioCard` flip-in, category ribbon, card index, lock state.
- [ ] `MiseryScale` RTL 1–100, tap + drag + keyboard, live bubble.
- [ ] `RevealOverlay` actual marker, guess markers, distance lines, award feedback.
- [ ] `ScoreBoard` 10-dot progress per player.
- [ ] `RoundTimer` ring driven by `deadlineAt`.
- [ ] `Confetti` CSS-only, reduced-motion safe.
- [ ] `CodeInput` 5 cells, auto-advance, paste support, LTR.
- [ ] `Sheet` bottom sheet with drag handle and backdrop.
- [ ] `Toast` Hebrew messages, auto-dismiss, accessible live region.
- [ ] Every screen: loading, empty, error, disconnected states.
