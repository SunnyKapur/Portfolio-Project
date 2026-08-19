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

**Done:**
- Project scaffold (independent `client/` + `server/` npm projects), Redux store, theme toggle
- React Router data routing (`/`, `/projects`, `/projects/:id`, `/about`, `/contact`, 404)
- Contact API: Express + Zod validation + Resend email + Mongo persistence, wired to a Redux-backed form
- Hero: split-type headline reveal (editorial mixed-style headline with an accent phrase), Lenis smooth scroll, circular avatar photo with mouse-tilt parallax + layered glow/orbit-ring backdrop, magnetic CTA, animated stat counters, flowing-line SVG backdrop
- Preloader with a percentage counter + progress bar, handing off into the Hero's entrance animation
- Header/Footer: scroll-aware header, magnetic nav links with a vertical hover-slide, animated mobile menu, footer CTA
- Custom cursor (desktop only, event-delegated so it keeps working across client-side route changes)
- Home page: dual-row skills marquee (opposite directions, frame-accumulator driven — no loop snap), featured-projects horizontal scroll-pin with a crossfading Ken Burns background, process section, testimonials, about teaser
- About page: intro + stats, experience timeline, categorized skills grid
- Projects page: desktop horizontal scroll-pin showcase with per-project background crossfade + progress dots; mobile/reduced-motion falls back to a stacked grid
- `shared/ui/CrossfadeBackground`: reusable Ken Burns crossfade, used by both the Projects showcase and Featured Projects
- Real project data: 6 live projects (GramSabha India, HariShanti Institute of Medical Sciences, Personal Twilio Dialer, BidNaam, Sher Tax, Highleap Media) in place of the placeholder "Project One/Two/Three"
- Light theme retuned for contrast; every internal link uses React Router's `Link` (an earlier pass had several as plain `<a href>`, causing full page reloads instead of client-side navigation)
- Fixed `Inter` (the font specified everywhere in the CSS) never actually being loaded — no `<link>`/`@font-face` existed for it, so the whole site was silently rendering in the OS's system font instead. Added a Google Fonts `<link>` in `index.html`.
- `shared/ui/InitialsAvatar`: replaces the profile-photo avatar everywhere (Hero, About teaser, About page) — gradient + grain + initials, with a soft light that spreads out from the cursor on hover. The GitHub avatar photo had a rough background-removal cutout (visible white halo) that no amount of cropping/filtering fully resolved, so it's been swapped for something the design fully controls; drop a real photo back in later if you get a cleaner headshot
- **Real content, from the actual resume**: name, role, tagline, email/phone, and social links now reflect Sunny Kumar (Full-Stack Developer, MERN); real work experience (HighLeap Media, Tulsiyan Jewellery); a real 20-skill set across Frontend/Backend/Database/DevOps; and 6 real projects with actual metrics pulled from the resume (GramSabha News CMS: Lighthouse 26→80, LCP 13s→3.8s; HariShanti: split-subdomain architecture + the specific production bugs fixed; Live Cricket platform: Socket.io at <100ms for 200+ concurrent users). Removed "Highleap Media" from the projects list — that's the employer's own site, not something built as a personal/freelance project, so listing it as "my project" would have been inaccurate.
- **Structure audit**: confirmed every dependency in both `client/package.json` and `server/package.json` is genuinely imported somewhere (nothing unused to prune). Promoted `MagneticButton` from `widgets/hero/ui` to `shared/ui` — it's used by Header, Footer, and Hero, three different widgets, the same reasoning already applied to `useMagnetic` earlier. Fixed `/projects/:id`: the route existed but nothing in the UI ever linked to it, and the page itself was missing the tags/live-link info the card already showed — project titles are now links, and the detail page shows the full picture. Project card descriptions are now `line-clamp`ed so the longer, resume-detail-rich text doesn't blow out card height inconsistently.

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

- **Client → Vercel**: import the repo, set the root directory to `client/`, framework preset Vite. `client/vercel.json` rewrites `/api/*` to the Render backend so the client can keep using relative API paths in production.
- **Server → Render**: new Web Service, root directory `server/`, build command `npm run build`, start command `npm run start`. Set the same env vars as `.env.example`, plus a production `MONGODB_URI` (e.g. MongoDB Atlas) and `CLIENT_ORIGIN` pointed at the deployed Vercel URL.
