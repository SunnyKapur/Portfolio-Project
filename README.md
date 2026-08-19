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
| 3D | Three.js + React Three Fiber + drei | Interactive distorted-blob hero visual, desktop-only (code-split, never loaded on mobile) |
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

- [x] Project scaffold (independent `client/` + `server/` npm projects)
- [x] Redux store + theme toggle (dark/light, persisted)
- [x] React Router data routing (`/`, `/projects`, `/projects/:id`, `/about`, `/contact`, 404)
- [x] Contact API: Express + Zod validation + Resend email + Mongo persistence
- [x] Hero section: GSAP split-type reveal, Lenis smooth scroll, Three.js distorted-blob 3D visual, magnetic CTA, animated stat counters
- [x] Preloader (percentage counter, syncs into the Hero's entrance animation)
- [x] Custom cursor (desktop only)
- [x] Header / Footer widgets: scroll-aware hide/reveal header, magnetic nav underline, animated mobile menu, footer CTA + magnetic social links
- [x] Contact form UI: Redux-backed, field + general error states, success/reset handling
- [x] Floating pill nav header (magnetic links, "Let's talk" CTA)
- [x] Home page fleshed out: GSAP marquee of skills, featured-projects preview, about teaser (all scroll-revealed)
- [x] About page: intro + avatar + stats, experience timeline, categorized skills grid
- [x] Projects showcase: desktop GSAP horizontal scroll-pin with per-project background crossfade + progress-dot rail; mobile falls back to a stacked grid
- [x] Mouse-reveal spotlight text effect (footer CTA headline)
- [x] Preloader progress bar
- [x] Home page's Featured Projects also uses the horizontal scroll-pin pattern (compact cards) with a full-bleed crossfading + Ken Burns background, sharing `shared/ui/CrossfadeBackground` with the Projects page
- [x] `Project.image` support: showcase/featured backgrounds use the real image when set, gradient fallback otherwise
- [x] Sample projects now carry real placeholder photos (Unsplash) instead of flat gradients; `ProjectCard` shows a thumbnail; backgrounds get a brand-color-blend + legibility gradient over the photo; Featured Projects section is now full-viewport height on desktop so the background actually reads
- [x] Home page grown out further: `ProcessSection` (full-bleed background photo + numbered "how I work" steps) and `TestimonialsSection` added between Featured Projects and the About teaser
- [x] Fixed Hero content overlapping the floating header (was relying on a fragile `calc(100vh-65px)` height match; now uses generous fixed top padding instead) and fixed the 3D blob's geometry detail being absurdly high (12 → 6 subdivisions), which was both a performance issue and the reason it looked like a flat smooth ball; added environment reflections + rim lighting for a glassier, more premium look
- [x] Light theme retuned (richer contrast, warmer surface tones, a `--shadow-soft` token for depth on light backgrounds)
- [x] Marquee redesigned: two rows scrolling opposite directions, styled as bordered chips instead of plain giant text (fixes a low-contrast readability issue in light mode)
- [x] More breathing room between project cards across Featured Projects and the mobile project list
- [x] Fixed a real reliability bug: the 3D scene used `<Environment preset="city">`, which fetches its lighting data from a remote CDN outside any inner Suspense boundary — a failed/slow fetch could crash the whole Canvas (and cascade into breaking other on-page effects). Replaced with a procedural, fully local `<Environment>` built from `<Lightformer>`s — same glossy reflections, zero network dependency
- [x] Fixed the dual-row marquee's loop snap: distance was computed as `scrollWidth / 2`, which is off by half a gap-unit whenever items have a CSS `gap` between them; now measures the exact DOM offset between the two content copies and uses GSAP's modulo-wrap `modifiers` technique for a truly seamless loop instead of a hard reset
- [x] Hero stat counters now trigger reliably even when already inside the initial viewport (loosened the ScrollTrigger threshold from `top 85%` to `top bottom`)
- [x] 3D blob no longer looks like a faceted low-poly gem: the "facets" were 3 flat, high-metalness Lightformer reflections showing as hard-edged color patches — lowered metalness/raised roughness so lighting blends smoothly, and widened/softened the Lightformers
- [x] Process section background swapped for a more dramatic/premium photo; `CrossfadeBackground`'s brand-color tint dialed back from 70% to 30% so real photos keep their own mood instead of being flattened toward the brand palette

- [x] Replaced the Hero's 3D blob with a circular photo (real avatar) with a subtle mouse-tilt parallax — more reliably "premium" than continued WebGL material tuning, and removed ~350KB of gzipped Three.js/R3F/drei from the bundle entirely since nothing else used it
- [x] Nav links now do a two-line vertical slide/color-swap on hover instead of a plain color transition

**Workflow note:** from this point on, changes are committed locally after each working batch but only pushed to GitHub when explicitly told to push.
- [ ] Experience timeline
- [ ] Testimonials
- [ ] Final color palette / visual direction
- [ ] Deployment (Vercel + Render)
- [ ] _(future, optional)_ Admin dashboard with auth for editing content without redeploying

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

- **Client → Vercel**: import the repo, set the root directory to `client/`, framework preset Vite. `client/vercel.json` rewrites `/api/*` to the Render backend so the client can keep using relative API paths in production.
- **Server → Render**: new Web Service, root directory `server/`, build command `npm run build`, start command `npm run start`. Set the same env vars as `.env.example`, plus a production `MONGODB_URI` (e.g. MongoDB Atlas) and `CLIENT_ORIGIN` pointed at the deployed Vercel URL.
