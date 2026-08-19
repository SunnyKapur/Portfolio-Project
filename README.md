# Portfolio

A personal portfolio site — React + TypeScript on the frontend, Node.js + Express on the backend — built with a feature-based, 4-layer architecture, Redux Toolkit, React Router data routing, and GSAP-driven animation.

> Live links: _frontend (Vercel) — TBD_ · _backend (Render) — TBD_

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite | Fast dev server, modern React, full type safety |
| Routing | React Router v7 (data routers) | Route-level `loader`s fetch data before render |
| State | Redux Toolkit | Predictable global state (theme, contact form, etc.) |
| Styling | Tailwind CSS v4 + CSS variables | Utility-first styling with a swappable design-token layer |
| Animation | GSAP + ScrollTrigger, Lenis, split-type | Scroll-driven reveals, smooth scroll, text-split effects |
| Backend | Node.js + Express + TypeScript | Small, typed API for the contact form |
| Email | Resend | Delivers contact-form messages to my inbox |
| Database | MongoDB (Mongoose) | Local Mongo instance in development; persists contact submissions |
| Validation | Zod | Shared-shape runtime validation on the API boundary |
| Deployment | Vercel (client) + Render (server) | Free-tier friendly, simple CI-less deploys |

## Architecture

The frontend follows a **Feature-Sliced Design**-style layout. Every feature/entity/widget folder is split into up to 4 layers:

```
ui/     → presentational components (no business logic)
model/  → state: Redux slice, hooks, local state logic
api/    → data access: HTTP calls, static data sources
lib/    → types, constants, pure helper functions
```

A feature only creates the layers it actually needs — not every feature uses all 4.

```
client/src/
  app/            # app-wide wiring: providers, router, store, global styles
  pages/          # route-level compositions, kept thin
  widgets/        # large composed UI blocks (header, footer, hero, ...)
  features/       # user actions (contact-form, theme-toggle, ...)
  entities/       # domain data (project, ...)
  shared/         # reusable, no business logic (ui kit, hooks, api client, config)
```

The backend mirrors the same idea with its own natural 4 layers per feature:

```
server/src/
  features/
    contact/
      contact.route.ts        # Express router
      contact.controller.ts   # request/response handling
      contact.service.ts      # business logic (Resend + Mongo)
      contact.validation.ts   # Zod schema
      contact.model.ts        # Mongoose schema/model
  config/                     # env loading, Resend client, DB connection
  middlewares/                # error handler, rate limiter
  app.ts
  server.ts
```

### Why no auth

The site has a single owner and no private, per-user data. Project content is a typed data file that gets edited and redeployed rather than managed through a live admin panel, so there's no login flow to build or secure. A no-code admin dashboard is a possible future addition — see Roadmap — and would be the point at which auth actually earns its complexity.

### API access from the client

The client never calls the backend by absolute URL. It always requests a relative `/api/...` path:
- **Dev**: Vite's dev server proxies `/api` → `http://localhost:4000` (see `client/vite.config.ts`).
- **Prod**: Vercel rewrites `/api/*` to the Render backend URL (see `client/vercel.json`), so the deployed client never hardcodes or exposes the backend host, and there's no CORS friction.

## Roadmap

**Done:**
- Project scaffold (independent `client/` + `server/` npm projects), Redux store, theme toggle (dark/light, retuned for contrast), React Router data routing (`/`, `/projects`, `/projects/:id`, `/about`, `/contact`, 404) — every internal link uses `Link`, never a plain `<a href>`
- Contact API: Express + Zod validation + Resend email + Mongo persistence, wired to a Redux-backed form
- Preloader (percentage counter + progress bar) handing off into the Hero's entrance animation; Hero itself: split-type headline reveal with an accent phrase, a real photo with mouse-tilt parallax, flowing-line SVG + photo backdrop, magnetic CTA, animated stat counters
- Header/Footer: scroll-aware header, magnetic nav links with a vertical hover-slide, animated mobile menu, footer CTA; custom cursor (desktop only, event-delegated so it survives client-side route changes)
- Home page: dual-row skills marquee (opposite directions, frame-accumulator driven — no loop snap, and now waits for web fonts to finish loading before measuring its loop distance), featured-projects horizontal scroll-pin with a crossfading Ken Burns background, process section, testimonials, about teaser
- About page: intro + stats, experience timeline, categorized skills grid (Frontend/Backend/Database/DevOps)
- Projects page: desktop horizontal scroll-pin showcase with per-project background crossfade + progress dots (mobile/reduced-motion falls back to a stacked grid); `/projects/:id` detail pages, linked from every project title; `shared/ui/CrossfadeBackground` (Ken Burns crossfade) shared between this and Featured Projects
- **Real content throughout**, sourced from the actual resume: identity (Sunny Kumar, Full-Stack Developer/MERN), work experience, a real 20-skill set, and 6 real projects with actual shipped metrics (GramSabha News CMS: Lighthouse 26→80, LCP 13s→3.8s; HariShanti: the specific production bugs fixed; Live Cricket platform: Socket.io at <100ms for 200+ concurrent users) — plus a real profile photo (`client/public/avatar.jpg`, resized 1.8MB→78KB) and a verified-resolving background photo per project
- Hero's background photo now actually animates (slow Ken Burns zoom, `animate-ken-burns`) instead of sitting static; `shared/ui/MagneticButton` (Header/Footer/Hero CTA) redesigned with a continuously flowing animated gradient, a hover glow, and a diagonal shine sweep on hover, instead of a flat, static-colored fill
- Cleanup pass: removed several empty/orphaned folders (`shared/types`, `src/assets`, `widgets/preloader/lib`, unused `public/uploads`) and the leftover generic Vite scaffold `client/README.md` — confirmed via a full grep-based pass that every remaining source file in both `client/` and `server/` is actually imported somewhere
- Structure audit pass: confirmed every dependency in both `package.json`s is genuinely used, promoted cross-widget pieces (`MagneticButton`, `useMagnetic`) into `shared/`, fixed the orphaned `/projects/:id` route, uniform-height project cards
- Moved the Home background (photo + overlays) from inside `HeroSection` up to `RootLayout`, anchored to the top of the *page* rather than the viewport — it now shows behind the floating header too (the header is a separate sibling element, not nested inside Hero, so Hero's own background couldn't reach behind it), while still ending after one screen height instead of following the scroll into later sections
- The Hero photo now has a light that spreads out from wherever the cursor is on hover (same cursor-tracked radial-gradient technique as the footer's mouse-reveal headline)
- Home background photo opacity raised (45%→70%) and given a genuinely moving `shared/ui/Starfield` layer on top — a lightweight, pure-CSS twinkling/drifting star field (no video file, no external asset — deliberately, since a real autoplay video adds real reliability/mobile-fallback complexity for a similar visual payoff to what CSS motion already gives)
- Preloader was completely flat/empty (just plain text on solid black) — now reuses `Starfield`, a soft gradient glow, and a large centered gradient-text name, with the counter/progress bar restyled to match
- Hero photo card: added a diagonal light-sweep on hover (alongside the existing cursor-tracked glow), plus a hover glow shadow and subtle zoom
- `MagneticButton` (Header/Footer/Hero CTA) moved off the animated multi-color gradient to a solid deep-violet fill (`--color-accent-deep` / `--color-accent-deep-hover`, new theme tokens) — kept the hover glow and shine-sweep, dropped the gradient-flow animation

**Left to do:**
- [ ] Final color palette / visual direction
- [ ] Real LinkedIn URL (currently still a placeholder — resume only had the link text, not the URL)
- [ ] Deployment (Vercel + Render)
- [ ] _(future, optional)_ Admin dashboard with auth for editing content without redeploying

**Workflow note:** changes are committed locally after each working batch but only pushed to GitHub when explicitly told to push.

## Getting started

### Prerequisites
- Node.js 20+
- A local MongoDB instance running (default: `mongodb://127.0.0.1:27017/portfolio`)
- A [Resend](https://resend.com) API key + verified sender

### Install

```bash
npm run install:all
```

`client/` and `server/` are independent npm projects (their own `package.json`, `node_modules`, and lockfile) — this just runs `npm install` in each, plus the root's own tiny devDependency (`concurrently`, used only to run both dev servers together). Root itself carries no app dependencies.

### Environment variables

Copy `server/.env.example` to `server/.env` and fill in:

```
PORT=4000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=portfolio@yourdomain.com
CONTACT_TO_EMAIL=you@example.com
```

### Run in development

```bash
npm run dev
```

Runs the client (`http://localhost:5173`) and server (`http://localhost:4000`) together via `concurrently`.

### Build

```bash
npm run build
```

Type-checks and builds both `client/` and `server/`.

## Deployment

Deploy the **server first** (you need its live URL before the client's rewrite config is correct), then the **client**. Both read from this same GitHub repo (`SunnyKapur/Portfolio-Project`), so push your latest commits before starting.

### 1. Get a production database — MongoDB Atlas

The local `mongodb://127.0.0.1:27017/...` connection only works on your own machine; Render can't reach it.

1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free **M0** cluster.
2. **Database Access** → add a database user (username + password — save these, you'll need them in the connection string).
3. **Network Access** → add IP address `0.0.0.0/0` (allow from anywhere). Render's outbound IPs aren't static on the free plan, so this is the practical option — Atlas still requires the correct username/password to connect, so this isn't the same as leaving the database itself open.
4. **Connect** → "Drivers" → copy the connection string. It looks like:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority`
   Replace `<user>`/`<password>` with what you created, and make sure the database name (`portfolio`) is in the path.

### 2. Get a verified sender — Resend

Resend won't send email `from` an address on a domain you haven't verified (so you can't put your Gmail address in `CONTACT_FROM_EMAIL`).

- **Quick path (testing only):** use `onboarding@resend.dev` as `CONTACT_FROM_EMAIL`. Resend only lets this deliver to *your own* Resend account email in this mode — fine for confirming the pipeline works, not for real visitors.
- **Real path:** in the Resend dashboard, add and verify a domain you own (DNS records they give you, added at your registrar). Once verified, `CONTACT_FROM_EMAIL` can be `hello@yourdomain.com` (or similar) and mail delivers to anyone.

### 3. Deploy the server → Render

1. [render.com](https://render.com) → New → Web Service → connect the `SunnyKapur/Portfolio-Project` GitHub repo.
2. **Root Directory:** `server`
3. **Build Command:** `npm install && npm run build`
4. **Start Command:** `npm run start`
5. **Environment variables** (Render's dashboard, not committed anywhere):
   ```
   NODE_ENV=production
   CLIENT_ORIGIN=https://<your-project>.vercel.app   (placeholder for now — you don't have this URL yet; come back and update it after step 4)
   MONGODB_URI=<the Atlas connection string from step 1>
   RESEND_API_KEY=<your real Resend API key>
   CONTACT_FROM_EMAIL=<from step 2>
   CONTACT_TO_EMAIL=kumarsunnykumar678@gmail.com
   ```
   (`PORT` doesn't need to be set — Render injects its own and `server.ts` already reads `process.env.PORT`.)
6. Deploy. Once live, copy the service's URL (`https://your-service.onrender.com`) — you need it in the next step.
7. Sanity check: visit `https://your-service.onrender.com/api/health` — should return `{"status":"ok"}`.

### 4. Point the client at it, then deploy → Vercel

1. Open `client/vercel.json` and replace the placeholder destination with your real Render URL from step 3:
   ```json
   { "rewrites": [{ "source": "/api/:path*", "destination": "https://your-service.onrender.com/api/:path*" }] }
   ```
   Commit and push this change.
2. [vercel.com](https://vercel.com) → Add New → Project → import the same GitHub repo.
3. **Root Directory:** `client` (Vercel auto-detects the Vite preset)
4. Deploy. No environment variables needed on the client — it only ever calls the relative `/api/...` path, which `vercel.json`'s rewrite forwards to Render.
5. Copy the resulting Vercel URL (`https://your-project.vercel.app`).

### 5. Close the loop

Go back to Render → your service's environment variables → update `CLIENT_ORIGIN` to the real Vercel URL from step 4, and redeploy the server (Render redeploys automatically on env var changes, or trigger it manually). This matters because the server's CORS config only allows requests from `CLIENT_ORIGIN` — until this is set correctly, the deployed client's contact form will fail with a CORS error even though everything else works.

### 6. Verify end-to-end

- Open the Vercel URL, click through Home/Projects/About.
- Submit the contact form for real — confirm you receive the email, and check the MongoDB Atlas cluster (Collections → `portfolio` → `contactmessages`) to confirm the submission was saved.
- If the contact form fails, check the Render service logs first (`Logs` tab) — most issues at this stage are a missing/mistyped env var.
