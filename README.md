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
- Project scaffold (independent `client/` + `server/` npm projects), Redux store, React Router data routing (`/`, `/projects`, `/projects/:id`, `/about`, `/contact`, 404) — every internal link uses `Link`, never a plain `<a href>`
- Contact API: Express + Zod validation + Resend email + Mongo persistence, wired to a Redux-backed form
- Preloader (percentage counter + progress bar) handing off into the Hero's entrance animation; Hero itself: split-type headline reveal with an accent phrase, a real photo with mouse-tilt parallax, flowing-line SVG + photo backdrop, magnetic CTA, animated stat counters
- Header/Footer: scroll-aware header, magnetic nav links with a vertical hover-slide, animated mobile menu, footer CTA
- Home page: dual-row skills marquee (opposite directions, pure-CSS percentage-driven loop — see below), featured-projects horizontal scroll-pin with a crossfading Ken Burns background, process section, testimonials, about teaser
- About page: intro + stats, experience timeline, categorized skills grid (Frontend/Backend/Database/DevOps)
- Projects page: desktop horizontal scroll-pin showcase with per-project background crossfade + progress dots (mobile/reduced-motion falls back to a stacked grid); `/projects/:id` detail pages, linked from every project title; `shared/ui/CrossfadeBackground` (Ken Burns crossfade) shared between this and Featured Projects
- **Real content throughout**, sourced from the actual resume: identity (Sunny Kumar, Full-Stack Developer/MERN), work experience, a real 20-skill set, and 6 real projects with actual shipped metrics (GramSabha News CMS: Lighthouse 26→80, LCP 13s→3.8s; HariShanti: the specific production bugs fixed; Live Cricket platform: Socket.io at <100ms for 200+ concurrent users) — plus a real profile photo (`client/public/avatar.jpg`, resized 1.8MB→78KB) and a verified-resolving background photo per project
- `shared/ui/MagneticButton` (Header/Footer/Hero CTA) redesigned with a continuously flowing animated gradient, a hover glow, and a diagonal shine sweep on hover, instead of a flat, static-colored fill
- Cleanup pass: removed several empty/orphaned folders (`shared/types`, `src/assets`, `widgets/preloader/lib`, unused `public/uploads`) and the leftover generic Vite scaffold `client/README.md` — confirmed via a full grep-based pass that every remaining source file in both `client/` and `server/` is actually imported somewhere
- Structure audit pass: confirmed every dependency in both `package.json`s is genuinely used, promoted cross-widget pieces (`MagneticButton`, `useMagnetic`) into `shared/`, fixed the orphaned `/projects/:id` route, uniform-height project cards
- Moved the Home background (photo + overlays) from inside `HeroSection` up to `RootLayout`, anchored to the top of the *page* rather than the viewport — it now shows behind the floating header too (the header is a separate sibling element, not nested inside Hero, so Hero's own background couldn't reach behind it), while still ending after one screen height instead of following the scroll into later sections
- The Hero photo now has a light that spreads out from wherever the cursor is on hover (same cursor-tracked radial-gradient technique as the footer's mouse-reveal headline)
- Home background photo opacity raised (45%→70%) and given a genuinely moving `shared/ui/Starfield` layer on top — a lightweight, pure-CSS twinkling/drifting star field (no video file, no external asset — deliberately, since a real autoplay video adds real reliability/mobile-fallback complexity for a similar visual payoff to what CSS motion already gives)
- Preloader was completely flat/empty (just plain text on solid black) — now reuses `Starfield`, a soft gradient glow, and a large centered gradient-text name, with the counter/progress bar restyled to match
- Hero photo card: added a diagonal light-sweep on hover (alongside the existing cursor-tracked glow), plus a hover glow shadow and subtle zoom
- `MagneticButton` (Header/Footer/Hero CTA) moved off the animated multi-color gradient to a solid deep-violet fill (`--color-accent-deep` / `--color-accent-deep-hover`, new theme tokens) — kept the hover glow and shine-sweep, dropped the gradient-flow animation
- Fixed the Hero photo's hover glow: it was rendered on the same element as `overflow-hidden`, which clips an element's own `box-shadow` too — so the "outward glow" could only ever look like it was spreading inward. Split it onto a wrapper without `overflow-hidden`.
- Featured Projects cards: was relying on flex `align-items: stretch` matching the tallest sibling for uniform height, which produced very tall cards with a lot of dead space when one sibling had more content. Replaced with a fixed card height (`h-105`) and tighter clamps — cards are now uniform, more compact, and wider (`380px`→`440px` desktop, `300px`→`340px` mobile)
- `Starfield` reworked from simple in-place twinkling into a "warp" effect — stars now streak outward from the center and fade on a loop (destination computed once in JS per star, not relying on newer CSS trig functions, for broader browser support). Home background also got a much more pronounced continuous zoom (`animate-deep-dive`, scale 1→1.55) for a "diving into space" feel instead of the earlier subtle Ken Burns drift.
- Marquee rewritten to a pure-CSS `@keyframes` loop moving the track by *percentage* instead of a pixel distance computed once in JS, immune by construction to font-load races. Two structural bugs found and fixed afterward: (1) CSS `gap` on the track only inserts space *between* siblings, one fewer than there are items, so shifting by exactly half the track's width fell half a gap short of one copy's true stride — a small snap every single loop, regardless of measurement precision. Fixed by moving spacing onto each item (`mr-4`) instead of the container, so every copy is byte-for-byte identical. (2) With a fixed 2 copies, a short list on a wide screen has one copy narrower than the viewport, so the track ran out of content past the last copy's edge before the loop point — visible blank space. Fixed by measuring the viewport against one copy's width and rendering however many copies are actually needed (`--marquee-copies` custom property, keyframes generalized to `-100%/copies`). Pause-on-hover toggles a CSS custom property instead of a GSAP ticker.
- Audit pass: `Starfield` and the Home background's `animate-deep-dive` zoom weren't gated behind `prefers-reduced-motion` (only the Preloader was) — now both fall back to a static, dimmed frame; removed the orphaned `.animate-ken-burns` keyframe (dead since the Home background moved to the warp/deep-dive effect)
- Performance pass: `ProjectCard` images now use a `srcSet`/`sizes` (Unsplash's on-the-fly `w` resizing) instead of downloading the same 1920px-wide source used for full-bleed panel backgrounds into a ~340-440px card; Hero avatar (the LCP candidate) marked `fetchPriority="high"`, below-the-fold avatars marked `loading="lazy"`, `decoding="async"` added broadly; Home background image quality lowered (heavily obscured by overlays/opacity, so no visible cost); Preloader's fixed decorative delay trimmed (~2.1s → ~1.3s); Vite now splits React/GSAP/Redux into separate vendor chunks so a redeploy only invalidates the app-code chunk for repeat visitors
- Hero: added a curved `HeroCurve` divider capping the bottom of the section instead of a hard straight edge (surface-tone fill, thin gradient glint tracing the curve); photo hover-glow recolored from purple-tinted to a softer white
- Light/dark audit: several "cinematic" full-bleed sections — Preloader, the Home hero's space-photo backdrop, and both project-showcase panels (Home's Featured Projects strip and the `/projects` route) — read theme tokens like every other component, but they're built around a fixed dark photo/gradient scene. In light theme this meant white Starfield dots vanishing against a near-white background, and gradient overlays washing toward white instead of dark. These five spots now pin `data-theme="dark"` on their own root element, which re-scopes every CSS variable for that subtree without touching the surrounding page (Header, cards, forms) — those keep following the toggle normally. Two headings inside those subtrees (Hero's `h1`, a project panel's `h3`, plus HeroStats' stat numbers) only ever inherited `color` from `<body>` with no local variable reference of their own, so the override wouldn't have reached them without also adding an explicit text-color class — fixed alongside
- Footer's cursor-reveal heading (`MouseRevealHeading`) upgraded from a smooth gradient circle to a grainy/textured spotlight — the existing cursor-tracked mask is now intersected (`mask-composite: intersect`) with the same noise texture already used for the page's grain overlay, so only pixels both masks agree on stay visible
- Route changes weren't resetting scroll position — React Router doesn't do this by default, and Lenis keeps its own virtual scroll state independent of native scroll, so navigating to a new page (or back to Home) left you wherever the previous page had scrolled to. `useSmoothScroll` now resets both on every `pathname` change, gliding there with Lenis's normal easing rather than snapping instantly (reduced-motion still gets a plain instant jump, since there's no Lenis instance to animate with in that case)
- Real resume PDF added (`client/public/resume.pdf`) with a "Download resume" button on the About page (`MagneticButton` gained a `download` mode — a plain `<a download>` instead of a router `Link`, since Link would try to client-side-navigate to a real file instead of downloading it); real LinkedIn URL added, replacing the placeholder
- Refinement pass: Preloader's name and "Loading" label now get the same char-by-char reveal as the Hero headline (SplitType) instead of appearing instantly — the name's `text-gradient` had to become a solid `text-accent` first, since a background-clip:text gradient on the outer element can't clip through the per-character `<span>`s SplitType wraps the text in (the exact invisible-text bug the Hero headline hit earlier, caught before it shipped this time); a dead `siteConfig.avatarUrl` field (pointed at a GitHub avatar URL nothing actually rendered) now points at the real `/avatar.jpg` and is used everywhere instead of that path being hardcoded three times; every interactive element gets a consistent on-brand `:focus-visible` outline instead of each browser's own default (three form fields were also suppressing focus outlines entirely via `outline-none` with only a border-color change as feedback); added a "Skip to content" link for keyboard users; added Open Graph/Twitter Card meta tags and a `theme-color` meta tag (`og:url`/image absolute paths still need the real domain once deployed)
- **Site is now light-only** — the dark/light toggle (`ThemeToggle`, its Redux slice, `CustomCursor`) was removed entirely per direction; `:root` carries the light token set directly with no JS-driven `data-theme` switch. A curated set of sections stay deliberately dark regardless (Preloader, Home hero backdrop, Featured Projects, `/projects` showcase, `ConvergenceSection`, Process, Testimonials, About-teaser) via a local `data-theme="dark"` override — same mechanism as before, just no longer toggle-driven. Pinning a section dark only rescopes CSS variables for elements that reference them explicitly; two more bare-inherited-color spots turned up this pass (`ProcessSection`'s `h2`/`h3`, `TestimonialsSection`'s quote/name) and got explicit color classes, and `TestimonialsSection`/`AboutTeaser`/`ProcessSection` needed an explicit `bg-bg` too — `data-theme` alone rescopes variables, it doesn't paint anything, so a plain section with no background of its own just showed the page's (light) background bleeding through behind correctly-dark-colored text
- **New `ConvergenceSection` widget** on the Home page (between Featured Projects and Process): a real human-hand + robotic-hand photo pair (self-hosted in `client/public/images/`, sourced with the user's sign-off after flagging the original CDN links were another company's assets) scroll-driven into a "Creation of Adam" convergence — the hands slide together, a spark ignites and bursts right at the fingertips, and a connector line under 4 skill-category badges (Frontend/Backend/DevOps/AI & Tools) fills in sync. (Originally `pin: true`-based, holding the section fixed in the viewport for a scroll range — reworked later, see below, to scroll normally instead.) Landed after several real bugs: GSAP timeline children need explicit `duration`s or position offsets stop meaning what they look like they mean; without `pin: true` the "closing" motion competed with the page's own scroll and was only ever visible off-screen; sizing the two images by width (to stop them overlapping) gave them different heights since the source photos aren't the same aspect ratio, so the fingertips sat at visibly different heights until both were sized by height instead; the images' pure-`#000` background doesn't composite seamlessly against the page's actual near-black (`#08070d`) even at a pixel level — fixed by pre-processing the source JPEGs with a linear levels remap so their black point is exactly `--color-bg`, plus a soft mask-fade on each image's leading edge (a decoded photo's hard edge still doesn't composite perfectly against a flat CSS color even at matching nominal RGB)
- `ProjectCard` redesigned from a plain photo-with-caption into a full-bleed hover-reveal card: a glassy tag pill and an arrow badge sit over the image by default, the title stays visible, and (on devices with real hover only — touch always shows everything, there's no hover to reveal it with) the description/tags/links slide up over the photo on hover, with a persistent glow ring that intensifies on hover
- Removed the multi-color `--gradient-primary` (violet→cyan→pink) everywhere it appeared — buttons, Preloader, ambient glow blobs, the photo tint in `CrossfadeBackground` — in favor of the site's already-established solid deep-violet; added a sparingly-used `--color-highlight` (green) token for single-word emphasis in a few headings, distinct from the violet accent family
- Real bugs found and fixed via a full audit: `FeaturedProjects`' mobile card row had a `-mx-6` bleeding past the viewport with no matching `Container` padding to cancel it out (real horizontal overflow, not just a visual nit); the Home hero backdrop was capped at a flat `100vh` while Hero's actual rendered height reaches ~165vh on narrow phones, so content past that point (routinely including the stat counters) sat on the plain page background while still using dark-theme text colors — invisible text; a `mix-blend-mode` grain overlay was `fixed` across every page at all times, which is one of the more expensive things you can ask a browser to keep recompositing during scroll
- Mobile now gets the same dark cinematic backdrop + reveal animation as desktop on Featured Projects and the `/projects` list (previously desktop-only via `useMediaQuery`); mobile menu gained its own close (×) button — the header's hamburger-turned-X was getting hidden behind the menu overlay by a stacking-context mismatch (a child's own high `z-index` can't outrank a sibling once its parent has already established its own stacking context) — and the hamburger itself was redesigned from a plain 2-line icon into a bordered 3-bar button matching the rest of the site's icon-button language
- **`ConvergenceSection` reworked, superseding the `pin: true` version described above** — now scrolls normally (`scrub: 1`, no pin) so the heading above scrolls away on its own as the hands close, matching a reference site's behavior instead of holding the viewport fixed. Landed after chasing several distinct real bugs, each only visible once actually measured rather than eyeballed: (1) the touch-alignment math (still real pixel-scanned fingertip fractions, not tuned percentages) used a flat height percentage for the two images, which worked fine until the hands got big enough that each image's width passed roughly half the box's width — at that point the two images already overlapped *before* the animation even started and the "close the gap" math went negative, shoving both hands off the box's edges to be clipped by `overflow-hidden`; now sized by a JS-computed cap on rendered *width* (falls back to a height cap only when that's smaller); (2) the two source photos frame the pointing finger at a different height within their own frame — invisible while the hands were far apart, but once the horizontal gap was closed correctly the tips met at a visible angle instead of level, fixed with a second, vertical leveling correction alongside the horizontal one; (3) `mix-blend-mode: lighten` on the two hand images (needed so the later one in the DOM doesn't just paint over the other once they're close enough to overlap) was bleeding through the box's transparent gaps to the section's own ambient background glow several levels up and washing the hand out — fixed by adding `isolation: isolate` on the box so the blend only ever composites the two images against each other; (4) the spark/burst glow was `var(--color-highlight)` (green) — should have been `var(--color-accent)` (violet), matching both the reference and the rest of the site's dark-section accent, green being reserved for the one-word "code" heading emphasis and nowhere else; (5) the two tips were given a few px of deliberate *overlap* so the touch read as solid — combined with the blend mode, this fused the two fingertips into one glassy blob with nowhere for the spark to sit, fixed by using a small *gap* instead, matching the classic "light glowing in the space between" look
- Nav bug found via a full-site audit: "Projects" rendered as "Proiects" in the header — not a text typo (`site.ts` spells it correctly) but the hover-reveal wrapper's fixed `h-[1.1em] overflow-hidden` clipping the descender off the lowercase "j"; bumped to `h-[1.35em]`

**Left to do:**
- [ ] Deployment (Vercel + Render) — also needs `og:url`/`og:image` in `index.html` updated to the real domain once live
- [ ] Sync `entities/skill` and add an Education section against the latest resume (`Sunny_Kumar_Resume_FINAL2.pdf`) — several newer skills (Kubernetes, Netlify, Railway, Hostinger, Dart, Java, C++, TDD/BDD, GenAI, etc.) and education history aren't reflected on the site yet
- [ ] _(future, optional)_ Admin dashboard with auth for editing content without redeploying

**Workflow note:** changes are committed and pushed only when explicitly told to.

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
