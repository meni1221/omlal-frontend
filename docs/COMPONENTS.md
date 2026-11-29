# OMLAL — COMPONENTS

Anatomy, states and behavior for every shared component. Tokens live in
`src/styles/tokens.css`; screen composition lives in `SCREENS.md`.

## UI kit (`src/components/ui`)

### Button
- Anatomy: optional leading icon, label (Heebo 700, 17 px), optional trailing icon.
- Variants: `primary` (sun gradient, navy text, `--shadow-pop`), `secondary` (white, navy
  border), `ghost` (transparent, blue text), `danger` (danger fill).
- Sizes: sm 40 px, md 48 px, lg 56 px; full-width on mobile primary actions.
- States: rest, pressed (scale .97), disabled (40 % opacity, no shadow), loading (spinner +
  label "רק רגע…"), focus-visible ring.
- Radius: `--radius-pill`. Never truncate the label; wrap to two lines max.

### Card
- White surface, 1 px border, `--radius-card`, `--shadow-card`, 24 px padding.
- Variants: `default`, `brand` (blue gradient, white text), `warm` (cream), `flat`.

### Input / CodeInput
- 52 px height, `--radius-md`, cream inner surface, navy 2 px border on focus.
- CodeInput: 5 cells of 52×60, centered LTR digits/letters, auto-advance, backspace steps
  back, paste fills all, invalid shake (reduced-motion safe).

### Avatar / PlayerChip
- Avatar disc 44 px (28 px compact) with emoji, cream background, navy ring.
- PlayerChip: avatar + name + optional host crown + optional card count; states: default,
  reader (orange ring), disconnected (dashed ring, 60 % opacity), me (blue tint).

### Badge
- Pill, 24 px height, 12 px bold label; tones: blue, orange, success, danger, neutral.

### Sheet
- Bottom sheet, max-height 85dvh, 28 px top radii, drag handle, backdrop blur 4 px.
- Enter 240 ms slide-up; dismiss on backdrop tap or Escape.

### Toast
- Top-center, navy surface, white text, 12 px radius, auto-dismiss 3.5 s, `role="status"`.
- One toast at a time; a new toast replaces the previous.

### Loader
- Three bouncing dots in brand blue; label optional. Used for >300 ms waits.

### EmptyState
- Illustration slot + title + one-line Hebrew hint + optional action.

## Game kit (`src/components/game`)

### ScenarioCard
- 320–390 px wide, aspect ~4:5, cream paper gradient, navy 2 px border, 24 px radius.
- Top ribbon: category (blue pill) + round number (LTR). Body: scenario text, 20–22 px,
  centered, max 5 lines. Footer: "קלף אומלל" wordmark + small logo mark.
- States: `hidden` (back face with logo), `revealed` (flip 420 ms), `locked` (dimmed),
  `won` (orange glow). Entrance: rise 24 px + rotate −2° → 0.

### MiseryScale
- Horizontal track 20 px tall, `--color-bg-deep`, rounded pill, filled gradient
  orange→blue as the thumb moves.
- RTL: 1 at the right edge, 100 at the left. Tick labels 1 / 25 / 50 / 75 / 100, 11 px.
- Thumb: 40 px white disc, navy ring, value bubble above (Heebo 800, 18 px).
- Inputs: tap anywhere, drag (pointer events), keyboard (←/→ ±1, Shift ±10, Home/End).
- States: idle, dragging (thumb 1.15×), submitted (locked, blue fill), disabled.

### CardPlacement
- Drop zone overlay on the scale; card follows the pointer at 0.92 scale with 12° tilt.
- Snap to nearest integer on release; keyboard fallback = focus scale and use arrows.

### RevealOverlay
- Night gradient stage, card flips to front, then the actual misery marker drops onto the
  scale (720 ms), then guess markers fade in with distance lines.
- Award feedback: perfect → "מדויק! +2 קלפים" (orange), close → "קרוב! +1 קלף" (blue),
  miss → "רחוק מדי" (neutral), timeout → "לא ניחשת בזמן".
- Reader bonus shows a crown badge with "+1 על קלף קשה".
- Stagger 90 ms per player; skip on tap; reduced motion shows the final frame.

### ScoreBoard / PlayerProgress
- Row per player: avatar, name, 10 dots (filled = cards won), numeric count LTR.
- Current reader highlighted with an orange dot; leader gets a small crown.

### RoundTimer
- 44 px ring, stroke 5 px, blue → orange → danger under 10 s; digits centered LTR.
- Purely derived from `deadlineAt` and `serverTime`; never owns a timer.

### Confetti
- 24 CSS-only pieces, brand colors, 1.6 s fall, one burst on victory, disabled for
  `prefers-reduced-motion`.
