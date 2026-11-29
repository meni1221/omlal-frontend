# אומלל — Frontend

React + TypeScript + Vite + Tailwind + React Router + zustand + Socket.IO client.
Hebrew RTL, mobile-first party game UI. This is an independent Git repository.

## Run

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
```

The backend must be running on `:4000` (see `../omlal-backend/README.md`).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | typecheck + production bundle into `dist/` |
| `npm run preview` | serve the production bundle on `:4173` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | vitest + React Testing Library |
| `npm run gen:api` | sync backend OpenAPI + regenerate `src/api/schema.d.ts` |

## Contract

`src/api/schema.d.ts` is generated from `../omlal-backend/docs/openapi.yaml`.
Never hand-edit it and never hand-write API response shapes. Re-run `npm run gen:api`
whenever the backend contract changes. `src/api/client.ts` is the only module that
calls `fetch`; `src/api/socket.ts` is the only module that owns a socket.

## Structure

```
src/
  api/         typed client, socket wrapper, generated schema, view helpers
  components/  ui kit, game kit (cards/scale/reveal/timer), layout
  screens/     Home, Lobby, Game, Results, Room router
  store/       zustand game store (session in sessionStorage, per tab) + toasts
  i18n/he.ts   every user-facing Hebrew string
  styles/      design tokens (from the official logo palette)
docs/          design system, component and screen specs
openapi/       synced contract snapshot
public/logo.webp  official game logo
```

## Sessions & multiplayer

Each browser tab keeps its own session in `sessionStorage` (`omlal.session.v1`), so
two tabs of the same browser can be two different players. On refresh/reconnect the
tab re-subscribes with its guest token.

## Bots

Home offers a 0–7 bot stepper; the host can also add/remove bots in the lobby. Bots are
server-controlled seats — the client only renders `isBot` players and never sees their
hidden guesses before reveal.

## Deployment

Static SPA. Build with `npm run build`, serve `dist/` from any static host (Netlify,
Vercel, nginx, S3+CloudFront). Configure a catch-all rewrite to `index.html` so
`/room/:code` works on refresh. Set `VITE_API_URL` and `VITE_SOCKET_URL` to the backend
origin at build time. Enable HTTPS in production and set the backend `CORS_ORIGINS`
to the deployed origin.
