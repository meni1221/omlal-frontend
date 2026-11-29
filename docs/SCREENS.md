# OMLAL — SCREENS

Mobile-first, RTL, max width `--app-max-width` (460 px), centered on desktop with a soft
blue vignette behind the app shell. Every screen defines loading, empty, error and
disconnected states.

## 1. Home (`/`)

```
[ safe area ]
   logo.webp (full width, max 320px, drop-shadow)
   h1 "אומלל" (sr-only, the logo carries the brand)
   tagline "כמה אומלל המצב באמת?"
   [ Card ] name input + avatar picker (10 emoji, 5 per row)
   [ primary ] "פותחים חדר"        ← sun gradient, full width, 56px
   divider "או"
   [ secondary ] CodeInput (5 cells) + "מצטרפים לחדר"
   text button "איך משחקים?"
[ rules Sheet ]
```
- Name: 2–20 chars, trimmed; CTA disabled until valid, helper text under the input.
- Avatar: preselected random; selected has orange ring + scale pop.
- Join: uppercases input, strips spaces, validates `[A-Z0-9]{5}`; server errors as toast.
- Loading: CTA shows spinner and "פותחים חדר…". Error: toast + CTA re-enabled.
- Rules sheet: 4 steps (draw → guess 1–100 → closest wins cards → 10 cards wins).

## 2. Lobby (`/room/:code`, phase `lobby`)

```
 header: back (leave) · "החדר שלכם" · connection dot
 [ Card brand ] "קוד החדר" + K7M2Q (LTR, 40px, letter-spaced) + copy + share
 [ Card ] players grid (2 cols): avatar, name, host crown, "מחכים…"
 footer sticky: "מתחילים" (host) / "ממתינים למארח" (guest)
 helper: "צריך לפחות 2 שחקנים" / "מצוין, אפשר להתחיל"
```
- Copy uses `navigator.clipboard`, fallback = select text. Share uses `navigator.share`.
- Host: start button disabled < 2 players; shows player count.
- Guest: sees a pulsing "ממתינים למארח…" state, no start button.
- Disconnected player: dashed avatar + "מנותק" label.
- Empty (shouldn't happen): "החדר התרוקן" + back home.

## 3. Game (`/room/:code`, phases `guessing` / `reveal`)

```
 header: round pill "סיבוב 3" · RoundTimer · connection dot
 ScoreBoard (horizontal scroll, no scrollbar)
 [ ScenarioCard ]
   guessing: "מה דעתכם? גררו או הקישו על הסקאלה"
   [ MiseryScale 1–100 ] + value bubble
   [ primary ] "שולחים ניחוש" (disabled until value chosen / after submit)
   submitted: "ניחשת 62 · ממתינים ל-2 שחקנים"
   reveal: RevealOverlay covers the stage
   [ secondary ] "לסיבוב הבא" (after reveal, any player)
 footer: "מי שמנחש קרוב אוסף קלפים"
```
- Reader badge on the reader's chip; the scenario is read aloud by them (no special UI
  permission — everyone guesses).
- Own guess never visible to others; after submit the scale locks with a check mark.
- Reveal: 720 ms choreography, tap to skip; shows actual score, all guesses, awards.
- `game_over`: navigate to Results with the final state.
- Disconnected: top banner "החיבור נותק, מנסים להתחבר…" + retry; the board stays visible.
- Error: toast with the Hebrew message; the state is never mutated locally.

## 4. Results (`/room/:code`, phase `game_over`)

```
 Confetti (once)
 [ Card warm ] trophy + "יש לנו אומלל מנצח!" / "תיקו אומלל"
 winner avatars (stacked) + names
 [ Card ] final scoreboard (10 dots each)
 [ primary ] "משחק חדש" (host) / "ממתינים למארח" (guest)
 [ ghost ] "יציאה"
```

## 5. Responsive & platform

| Width | Behavior |
| --- | --- |
| 360 px | single column, 16 px gutters, scenario 19 px |
| 390–430 px | single column, 20 px gutters, scenario 21 px |
| ≥ 768 px | centered 460 px shell, decorative blue vignette + logo watermark |

- `100dvh` with `env(safe-area-inset-*)` padding; no fixed footers that cover content.
- iOS Safari: 16 px inputs, no hover-only affordances, `-webkit-tap-highlight` disabled.
- Android Chrome: theme-color `#1746C8`, no horizontal scroll, no layout shift on keyboard.
- Landscape phone: header collapses to a single row, scoreboard scrolls horizontally.
