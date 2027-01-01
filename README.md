# Portfolio

Sunny Kapur’s full-stack developer portfolio. It showcases selected web projects, experience with MERN and Flutter, and technical skills. Visitors can download a résumé or send a message through the contact form.

[Live portfolio](https://www.sunnykapur.online/) · [About and skills](https://www.sunnykapur.online/about) · [Download résumé](https://www.sunnykapur.online/resume.pdf) · [API health check](https://www.sunnykapur.online/api/health)

**Portfolio update · 1 January 2027**

The [latest release](https://github.com/SunnyKapur/Portfolio-Project/commit/972d4718fb63a4148cc4c897f5b727f772756c6c) adds interactive light between the fingertips on Home, arrow controls for the swipeable project row and background processing for GramSabha’s paper burn.

Open **Index** in the [Projects showcase](https://www.sunnykapur.online/projects) to jump directly to any of the six projects. [GramSabha](https://www.sunnykapur.online/projects/gramsabha-news-cms) and [Live Cricket](https://www.sunnykapur.online/projects/live-cricket-score) include performance figures alongside the engineering work. These figures describe those projects. See the [release checks](#release-checks-on-1-january-2027) for portfolio testing.

**Activation pending** — [Signed visitor identification](#contact-rate-limiting-behind-vercel) passed local tests. Deploying the code without the shared secret keeps the existing socket-based rate limit in place.

A live contact form test reached Gmail on 19 December 2026. The matching Atlas document has not been independently verified.

## What’s implemented

| Route | Page |
| --- | --- |
| `/` | Particle hero, skills marquee, featured projects, GramSabha performance story, interactive stars, hand animation, work process and About teaser |
| `/projects` | Scroll and swipe showcase with a keyboard-accessible project index. Short screens and reduced motion use a card list. |
| `/projects/:id` | Animated banner, position in the project list, technology tags, available metrics, technical notes, external links and a Next project preview |
| `/about` | Profile, experience timeline, skills with project examples, and résumé download |
| `/contact` | Contact links, Copy email with a manual fallback, and a form with validation and delivery feedback |
| Unmatched paths | A 404 page with a link back to Home |

- The Home header, project cards, About layout, and contact form adapt to desktop and mobile. Project card descriptions, tags, and actions remain visible without hover.
- On Home, scrolling down brings the human and robotic fingertips together with a 16 px gap. Scrolling back through the same section separates them. Reduced motion shows the static composition.
- First visits to Home open directly on the hero. The site uses a light base palette with dark styling scoped to individual sections.
- Refreshing any page plays a 1.4-second [reload animation](client/src/widgets/preloader/ui/ReloadIntro.tsx). The handwritten S draws above the name as a violet horizon rises. The counter and progress bar share one GSAP tween from `000` to `100`. First visits, in-app navigation and reduced-motion sessions skip the animation.
- Home and About show **2+ years of experience**. The downloadable résumé uses the name **Sunny Kapur** and the same experience figure.
- The handwritten S monogram appears in the header, browser tab and Apple touch icon. Home and About use the same workspace portrait, with cropped thumbnails in the About teaser and footer. The hero portrait tilts, zooms and catches light on hover when motion is enabled.
- About includes an [experience timeline](https://www.sunnykapur.online/about#experience) and [nine skill categories](https://www.sunnykapur.online/about#skills). The first three cards link to project examples. The other six use [inline SVG illustrations](client/src/widgets/skills-grid/ui/SkillArt.tsx). About has its own contact invitation. Contact goes directly from the form to the footer links.
- Next.js, GSAP and Framer Motion appear in the Home marquee, About skills and résumé. The portfolio itself runs on React and Vite.
- Education appears only in the résumé. The PDF header has independent GitHub, Portfolio and LinkedIn links. Portfolio opens the canonical HTTPS site.
- The two-page résumé lists GramSabha, HariShanti and [Personal Twilio Dialer](https://twillio-caller-application.vercel.app/). The dialer replaces Live Cricket only in the PDF. Live Cricket remains in the portfolio.
- The [About page](https://www.sunnykapur.online/about), mobile menu, footer and local studio download the PDF as `Sunny-Kapur-Resume-2026-12-31.pdf`. Replace `client/public/resume.pdf` for the next revision. Update the URL version and filename in [site settings](client/src/shared/config/site.ts) and the PDF display filename in [Vercel headers](client/vercel.json). The server filename takes precedence over the download attribute. Keep the public path `/resume.pdf` stable for existing links.
- Home and Projects share the same order — GramSabha, HariShanti, Personal Twilio Dialer, Live Cricket Score & Commentary, BidArena and Sher Tax. Twilio has a live demo. Cricket and Sher Tax have detail pages only.
- BidArena retains the repository name and route ID `bidnaam`. Its [detail page](https://www.sunnykapur.online/projects/bidnaam) explains concurrent bid processing. The dashboard, profile, watchlist and replay views use mock data.
- [Personal Twilio Dialer](https://www.sunnykapur.online/projects/personal-twilio-dialer) explains browser calling with WebRTC and the Twilio Voice SDK. International destinations depend on the account’s dialing permissions.

## Repository structure

```text
portfolio/
├── client/
│   ├── public/              # Résumé, portrait, icons, project covers and backgrounds
│   └── src/
│       ├── app/             # Router, root layout, Redux store, and theme
│       ├── pages/           # Route components and data loaders
│       ├── widgets/         # Hero, projects showcase, navigation, and other sections
│       ├── features/        # Contact form UI, async state, and API call
│       ├── entities/        # Typed portfolio content
│       └── shared/          # Reusable UI, hooks, configuration, and helpers
└── server/
    └── src/
        ├── app.ts           # Express middleware and API routes
        ├── server.ts        # Connects to MongoDB before starting the API
        ├── config/          # Environment, MongoDB, and Resend configuration
        ├── features/contact/ # Route, controller, Zod schema, service, and Mongoose model
        └── middlewares/     # Contact rate limiter and error responses
```

The client uses React 19, TypeScript, Vite, React Router, Tailwind CSS v4, and GSAP. Redux Toolkit tracks contact submission state. The API uses Express, TypeScript, Zod, Mongoose, and Resend.

To edit portfolio content, start with [projects](client/src/entities/project/api/projects.data.ts), [skills](client/src/entities/skill/api/skills.data.ts), [experience](client/src/entities/experience/api/experience.data.ts), or [profile and navigation settings](client/src/shared/config/site.ts). The [résumé PDF](client/public/resume.pdf) is served from the client’s public directory.

The [Home marquee](client/src/pages/home/HomeSections.tsx) uses a selection of names from the skills catalog. The [About grid](client/src/widgets/skills-grid/ui/SkillsGrid.tsx) shows the full catalog. When changing skills, check both views and the separately maintained PDF.

### Client performance

- The build prerenders the Home hero, Projects, About and Contact. The remaining Home sections load separately after the browser gets a frame to paint the hero. Redux and the contact store load with the contact page.
- Home and About preload the AVIF portrait with a JPEG fallback. The site serves Bricolage Grotesque for headings and DM Sans for body text locally, uses responsive WebP versions of the [Earth backdrop](https://images.unsplash.com/photo-1451187580459-43490279c0fa) and pauses ambient effects offscreen.
- Project cards and hand images start loading near the viewport. Each of the six [illustrative covers](client/public/images/projects) has three local WebP sizes. When replacing a cover, keep `<id>-480.webp`, `<id>-960.webp` and `<id>.webp` (1774 px) in sync with [the image helper](client/src/entities/project/lib/projectImage.ts). Check the card, full-screen showcase and wide detail banner crops.
- Home uses GSAP ScrollTrigger for the pinned Featured Projects row. On Projects, CSS pins the stage and a passive scroll listener schedules a frame to update the cover position. React changes slides only when the nearest project changes. GSAP animates the transition. The [hand animation](client/src/widgets/convergence/ui/ConvergenceSection.tsx) measures image geometry on resize and uses one scroll calculation for both fingertips. Move the pointer near the arc to bend it, or tap to replay the sparks. The light stops drawing offscreen.
- Visible showcases fetch the current backdrop and its immediate neighbours. The header updates only when its visible state changes.
- The contact form uses the browser’s `fetch` API and clears its fields on a successful response. Field-level validation errors preserve the draft.

## Motion and responsive layouts

Hover **full-stack** on Home, **Kapur** on About or **touch.** on Contact. [ParticleWord](client/src/widgets/hero/ui/ParticleWord.tsx) samples the letter shapes and scatters them from the pointer. The dust keeps moving while the pointer rests. Move away to reassemble the letters, or tap for an automatic return. The original heading stays in the document and reduced motion keeps it visible. The development-only Studio uses the same effect on both names.

Home keeps the original tilt, 5% zoom and moving highlight. Both portraits have borderless edges. About clips the image and lighting together, with 2 px of extra photo on each side to prevent gaps during tilt.

In [Shape the stars](client/src/pages/home/ParticlePlay.tsx), scroll or select **Knot**, **Galaxy** or **Globe** with a mouse, touch or keyboard. Stars carry their momentum through shape changes, leave short trails during fast movement and respond to the pointer. The selected button stays highlighted until the next scroll boundary. With reduced motion, the buttons switch between static shapes.

On [About](client/src/pages/about/AboutPage.tsx), two [SVG light waves](client/src/pages/about/PortraitWaves.tsx) move behind the original workspace portrait. The frame tilts with the mouse and shifts on scroll in browsers supporting CSS view timelines. Reduced motion keeps the portrait and waves still. Scrolling or moving the pointer lights up the skills grid. Contact keeps the form independent of the animated background.

[Project covers](client/src/shared/motion/MaterialCover.tsx) play as they enter the viewport and replay on mouse hover. The same [effect mapping](client/src/shared/motion/coverEffects.ts) applies to Home cards, the Projects showcase and detail banners. Direct visits to Projects show the first panel immediately. Subsequent slides wait for their [GSAP entrance](client/src/widgets/projects-showcase/lib/projectTransition.ts) before playing the cover effect. Leaving cancels playback and clears the replay timer so a quick return works.

| Project | Slide entrance | Cover effect | Duration |
| --- | --- | --- | ---: |
| GramSabha News CMS | Paper roll | Paper burn with rising ash | 2.24 s |
| HariShanti | Lens opening | Ink spreading along an uneven edge | 1.37 s |
| Personal Twilio Dialer | Waveform bars | Portal zoom with accelerating stars | 1.28 s |
| Live Cricket | Diagonal sweep | Expanding ripples with fading reflections | 1.49 s |
| BidArena | Card slide | Cracks spreading from the impact point | 1.19 s |
| Sher Tax | Centre unfold | Silk wave with a second fold | 1.42 s |

At 320 × 600 CSS pixels or larger, scroll vertically or swipe horizontally on [Projects](http://localhost:5173/projects). The arrows, progress markers and left/right keys inside the showcase also navigate projects. Open **Index** for direct links and press Escape to return to the trigger. Shorter or narrower viewports use cards. Reduced motion switches to cards and disables cover playback.

Home pins the featured row only when the viewport is at least 768 px wide and 680 px tall and motion is enabled. Other layouts use a horizontally scrollable row with swipe, previous and next buttons, and arrow keys when the row has focus. Card effects wait for scrolling to settle before building their animation frames. The Home and About statistics adapt to the width of their column. The waves below the HighLeap figures are decorative.

For a responsive release check, open every sitemap route at phone, landscape, tablet and desktop sizes. Check the Home marquee, mobile menu, About skills grid, project controls and Contact fields for clipping. Test navigation with reduced motion enabled. Keep contact checks read-only.

## Run locally

Use Node.js 22.12 or newer and npm. To run the API, you also need a reachable MongoDB instance and valid Resend credentials with a configured sender.

```bash
npm run install:all
```

For UI-only work, run `npm run dev:client`. To run the full stack, copy [`server/.env.example`](server/.env.example) to `server/.env` and fill in the MongoDB and email settings.

The [local studio preview](http://localhost:5173/studio.html) is a separate Vite development entry. Compare it with the [regular local homepage](http://localhost:5173/). The production build excludes `studio.html`. The preview shares the portrait, project covers, skills, experience and contact links with the main app.

To review motion, hover the name, hover the portrait, scroll through Work on a tall desktop or swipe the cover on mobile. Filter and drag skills, hover the About portrait, expand an experience entry and try the three cover demos. At the bottom, hover the walking crowd to slow it down. The system reduced-motion preference disables the animated demos and scroll-driven project switching.

```dotenv
PORT=4000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=portfolio@yourdomain.com
CONTACT_TO_EMAIL=you@example.com
```

```bash
npm run dev
```

By default the client runs at `http://localhost:5173` and the API runs at `http://localhost:4000`. The browser calls relative `/api/...` paths. Vite proxies those requests locally. In production, Vercel forwards them to Render.

### MongoDB Atlas and Compass

- The local API was verified against Atlas. `GET /api/health` returned `{"status":"ok"}`, and the `portfolio.contactmessages` collection exists.
- To use Atlas locally, set `MONGODB_URI` in the Git-ignored `server/.env` to your private Atlas connection string with `portfolio` as the database. If the local DNS resolver cannot resolve a `mongodb+srv://` URI from Node.js, use the standard `mongodb://` URI supplied by Atlas.
- The Compass connection to the Atlas cluster is working. In Compass, open **Portfolio cluster → portfolio → contactmessages** and refresh to see newly saved submissions.

### Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev:server` | Start only the Express API in watch mode |
| `npm run build` | Type-check and build both apps |
| `npm run build:client` | Build the Vite client |
| `npm run build:server` | Compile the server to `server/dist` |
| `npm run lint` | Lint the client |
| `npm run preview --prefix client` | Preview the production client after building it |
| `npm audit --prefix server --include=dev --offline=false` | Check server dependencies against the online npm registry |
| `npm test --prefix server` | Build the API and run local security tests with database and email calls mocked |

## Contact API

- `GET /api/health` returns `{"status":"ok"}` when the server is running.
- `POST /api/contact` accepts uncompressed JSON up to 10 KiB with exactly `name`, `email` and `message`. The name must fit on one line. Messages may span multiple lines.
- Set `CLIENT_ORIGIN` to the exact frontend origin, including the port in development. Contact requests with a different browser origin receive HTTP 403. Non-browser clients can omit the origin, so this check alone cannot stop spam.
- The in-memory limiter counts five attempts per ten minutes, including invalid bodies. Each process has its own counters, which reset on restart. The live release uses the address Express sees, so unrelated visitors behind a proxy may share a quota.
- A valid submission is saved to MongoDB before Resend sends the notification. If Resend reports a delivery error, the API returns `502` and the saved message remains in MongoDB.

## Production deployment

### Security controls

#### Contact rate limiting behind Vercel

**Local verification · 21 December 2026**
Two simulated visitors behind one proxy originally shared a counter. With the fix, visitor A’s sixth attempt returned HTTP 429 while visitor B still had four attempts after their first request. Lint, both builds and all three server tests passed. A separate local check confirmed that Express accepted the actual middleware output. No live contact form was submitted.

Once configured, [Vercel middleware](client/middleware.ts) signs the visitor IP and a timestamp before the existing API rewrite. [Express](server/src/middlewares/rateLimiter.ts) checks the signature and a two-minute freshness window before counting attempts per IPv4 address or IPv6 /56. Keep Express proxy trust disabled. Without the secret, the server continues to use the socket address.

**Rollout after owner approval**

1. Generate a new random 32-byte secret encoded as hex in a secure password manager. Keep it out of source control, logs, chat and all `VITE_` variables.
2. Set `CONTACT_PROXY_SECRET` in Vercel Production and deploy the middleware before enabling enforcement on Render. Leave it unset for local Vite development.
3. Configure the same value on the Render API and redeploy. Missing or invalid proofs now return HTTP 403. Keep `/api/health` public.
4. Verify with **GET** requests only. The public `/api/contact` should return 405 with `Allow: POST, OPTIONS`, while direct Render access should return 403. Neither request submits a message or consumes an attempt. If the public route returns 403, check that the middleware deployed and the values match. For rollback, unset the Render variable first.

Run `npm test --prefix server` for [local proxy tests](server/test/proxy.test.mjs). They check separate visitors, IPv6 grouping, expired proofs and direct requests.

#### Browser and server protections

The [Vercel configuration](client/vercel.json) restricts scripts and API connections to the site’s own origin, blocks framing, and limits camera, microphone, location, payment and USB access. Keep the image allowlist aligned with project photography. The API uses Helmet, request timeouts and generic error responses.

On 21 December 2026, online npm audits reported zero known vulnerabilities in the root, client and server lockfiles after dependency updates. Run `npm audit --offline=false` in each directory to recheck. The [local API tests](server/test/security.test.mjs) cover validation, origin handling, body limits, rate limiting and the order of database and email operations.

### Hosting

| Component | Configuration and verification |
| --- | --- |
| Domain and HTTPS | BigRock manages registration. Vercel DNS is active through `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. [sunnykapur.online](https://sunnykapur.online/) redirects to the HTTPS `www` homepage, which returned HTTP 200. |
| Frontend | Vercel builds the Vite app from `client` on `main` and serves `dist`. [`client/vercel.json`](client/vercel.json) forwards `/api/:path*` to the Render backend. |
| Backend | Render runs the Node.js web service in Singapore. Both the [direct API](https://sunnykapur-backend.onrender.com/api/health) and the [Vercel proxy](https://www.sunnykapur.online/api/health) returned HTTP 200 with `{"status":"ok"}`. |
| Database | Render logs confirmed that Express connected to MongoDB Atlas before accepting requests. Contact messages are stored in `portfolio.contactmessages`. |
| Email | Resend verified `sunnykapur.online` for sending in Tokyo. Vercel DNS hosts the DKIM TXT record at `resend._domainkey` and the sending CNAME records at `rsend` and `send`. The configured sender is `contact@sunnykapur.online`. |

The [Vite SEO plugin](client/seo-plugin.ts) builds a separate HTML head for each public route, plus `sitemap.xml` and `robots.txt`. New projects inherit a sitemap entry and preview from their ID, title and summary. For other new pages, update the [React router](client/src/app/router/index.tsx), [page metadata](client/src/shared/config/seo.ts) and [Vercel rewrites](client/vercel.json). Keep the API rewrite first.

The build [renders HTML](client/src/prerender.tsx) for Home, Projects, About and Contact. The [Vite plugin](client/seo-plugin.ts) includes the matching page styles and module hints. [Client startup](client/src/main.tsx) waits for the matching lazy route before hydrating the existing HTML. Detail pages still render on the client. Keep browser-only effects and random values out of the initial render. When replacing the portrait, update both `client/public/avatar.avif` and the JPEG fallback `client/public/avatar.jpg` used in social previews.

Opening the mobile menu starts loading the three page modules unless the browser reports Data Saver. Projects uses a 960 px cover on phones. CSS selects the card list for short screens and reduced motion before React takes over. Keep its media query aligned with [ProjectsPage](client/src/pages/projects/ProjectsPage.tsx). Contact accepts a draft while scripts load and enables Send after hydration.

### Release checks on 1 January 2027

**Page loading and motion update**

- Local production HTML passed 120 Chromium layout checks across all ten sitemap routes, including short screens and reduced motion. Interaction checks at 320, 390, 768 and 1440 px covered the project index, slide controls, keyboard focus, résumé downloads, About anchors and clipboard fallback.
- At 390 × 844, 768 × 1024 and 1440 × 900, Chromium checked text scatter and return, the featured row, hand movement and light, portal progress, star controls, playback on all six project slides, About waves, Contact motion and the reload counter and bar. The counter reached 100 and reduced motion skipped the intro.
- With scripts delayed, the three inner pages displayed content, About retained its scroll position and Contact preserved a draft. GramSabha passed entry, cancellation, quick return and hover replay with the worker and the main-thread fallback. No contact message was submitted.

The following figures are first contentful paint in seconds from one local Chromium run per page and viewport. Each visit used a fresh context, gzip, 100 ms latency, 500 KB/s download and 2× CPU slowdown. The external Unsplash backdrop was blocked. These measurements describe the local build. They do not predict speed on a physical device.

| Simulated viewport | Home | Projects | About | Contact |
| --- | ---: | ---: | ---: | ---: |
| Phone 390 × 844 | 1.91 | 1.13 | 1.74 | 1.40 |
| Tablet 768 × 1024 | 2.02 | 1.12 | 1.97 | 1.28 |
| Desktop 1440 × 900 | 1.06 | 1.31 | 1.32 | 1.36 |

Initial layout shift stayed at or below 0.002. Fast scripted scrolling still produced long frames. The 90th percentile frame gap on mobile Projects was 150 ms on the first pass and 50 ms on repeat. Desktop About measured 200 ms and 83 ms respectively. Tablet Home and About reached 133 ms on repeat. Recheck on physical devices in Chrome and Brave before drawing conclusions about smoothness.

**Production verification · `972d471`**

| Check | Result |
| --- | --- |
| Deployment | All ten sitemap routes matched the local JS and CSS entry points, canonical URLs and expected headers. All 56 checked files matched the build, including the sitemap, robots file, portraits, fonts, résumé and 18 project covers. |
| Live browser | At 390 and 1440 px, Chromium verified the About results, nine skill cards, six project index links and the résumé download. The PDF bytes and dated filename matched. The GramSabha worker played on entry and replayed on hover. |
| API routing | The public health and contact endpoints briefly returned 502. On retry, both Render and Vercel returned 200 for `GET /api/health`, and public `GET /api/contact` returned the expected 405. The cause remains unconfirmed. No message was submitted. |

**Local audit**

- In individual desktop Chromium traces, the Projects cover startup task took 394 ms before the worker change and 110 ms afterward. The 390 and 1440 px samples recorded no layout shifts on the ten routes. Cold Home loads still showed long tasks. These observations depend on the test machine and are not field measurements.

- The scrolling audit covered the six featured cards, the hand scene, the performance story and the three star shapes. GramSabha's paper burn now runs in a [worker](client/src/shared/motion/burn.worker.ts) on supported browsers. Local Chromium verified initial playback, cleanup and hover replay with and without the worker. The star field initializes near the viewport.
- The root, client and server dependency audits reported zero known vulnerabilities.

- The motion update passed 120 local Chromium layout checks. The first timed run flagged possible overlap on Projects at 390 and 768 px. A repeat check after the slide entrance measured 32 and 48 px of clearance respectively between the text and controls.
- Motion checks covered sustained hover and reassembly on all five particle words, touch and reduced motion, all three star shapes and all six project cover effects. Moving across the About portrait at 125% device scale kept at least 2 CSS pixels of photo beyond the crop on each edge. Home retained its original tilt, zoom and shine.
- Client lint, the client and server builds and all four server tests passed locally. No live contact message was sent.
- Chromium checked the ten sitemap routes at 320 × 600, 360 × 800, 375 × 667, 390 × 844, 768 × 1024, 844 × 390, 960 × 600, 1024 × 768, 1280 × 720 and 1440 × 900. Repeating all routes with reduced motion at 390 × 844 and 1440 × 900 brought the total to 120 checks. These were simulated viewports.
- The review caught a tablet statistics label overflowing its column and a scroll callback overriding a manual star selection. The statistics now use container queries. Choosing a star shape records the current scroll position before the next visibility callback.
- Interaction checks covered the mobile menu, résumé download, About anchors, project index and slide controls. Copy email was tested with a simulated clipboard for both success and denied access.

### Release checks on 31 December 2026

The résumé check confirmed two pages, the original first page and Education text, six existing hyperlinks and the new Twilio link. Local Chromium downloads from About matched the public PDF byte for byte at 390 and 1440 px and used the dated filename.

Server commit `da4fb5c` updates the email SDK. Frontend commit `df31bad` updates About, the project descriptions and the reload intro.

- Chromium checked all ten routes at 320 × 600, 390 × 844, 768 × 1024, 844 × 390, 1024 × 768 and 1440 × 900. The mobile menu, Home marquee, nine skill categories and About contact link passed. On four routes the reload counter tracked the bar from `000` to `100` and reduced motion skipped the intro.
- One local Vite preview run at 390 and 1440 px measured Home LCP at 344 and 452 ms respectively. Across Home, About, Projects, BidArena, Twilio and Contact, observed LCP ranged from 152 to 1,284 ms. CLS was zero during the sampled page loads. These short, unthrottled browser samples do not measure real-user experience or interaction latency.
- The skills spotlight now uses a fixed-size layer. The spotlight and star sculpture listen for scrolling only while visible. The About page loads its own illustration and spotlight styles.
- Client lint, both builds and four local server tests passed. Updating Resend from 4.8.0 to 6.51.2 removed the affected `domutils` dependency chain. Root, client and server npm audits reported zero findings. A mocked SDK request verified reply-to serialization and email failure handling after storage. No real email or phone call was sent.

### Release checks on 30 December 2026

#### Home and About update `a20b0e5`

Lint, both builds and three server tests passed. Chromium checked all ten routes at the six viewport sizes listed below. Separate checks covered mobile tap and desktop click on the three shape buttons, portrait motion, desktop tilt and reduced motion. These checks used browser emulation.

#### Motion release `b66ef13`

- Lint, both builds and all three local server tests passed.
- Chromium checked all ten routes at 320 × 600, 390 × 844, 768 × 1024, 844 × 390, 1024 × 768 and 1440 × 900. These were simulated viewports. Separate checks covered scroll playback, hover replay and reduced motion.
- All ten live routes matched the build, canonical URLs and security headers. All 49 checked files matched, including the 18 cover variants, fonts, portrait, résumé, sitemap and robots file.
- After temporary HTTP 502 responses, Render and Vercel both returned 200 for `GET /api/health`. Public `GET /api/contact` returned 405. No message was submitted.

#### Earlier branding release `c3bafc9`

The release included deferred Home content and scroll animations (`585bad0`), the workspace portrait (`cf1c82e`) and the branding, typography, hover effects and project covers (`c3bafc9`).

| Check | Result |
| --- | --- |
| Local build | Client lint, both builds and all three server tests passed. |
| Responsive layouts | Chromium checked all ten routes at 320, 390, 768, 1024 and 1440 px. The Home marquee, About skills grid and project order passed. The reload counter matched the progress bar from `000` to `100` at 390 and 1440 px. |
| Live deployment | All ten routes served the expected JavaScript, CSS, canonical URLs and security headers. All 46 checked files matched, including the 18 cover variants, fonts, icons, portrait, résumé, sitemap and robots file. |
| Live interactions | Mobile navigation, desktop portrait tilt and reset, reduced-motion project cards and all six covers passed. |
| API | Initial requests returned HTTP 502 or timed out. On the final check, both Render and Vercel returned HTTP 200 for `GET /api/health`. Public `GET /api/contact` returned the expected 405. No message was submitted. |

In one live Chromium run, Home’s largest contentful paint (LCP) was **1.02 s at 390 px** and **0.95 s at 1440 px**. Cumulative layout shift was below 0.001 at both widths. These are single browser measurements. Real-user performance remains unverified.

### Earlier release checks

On 21 December 2026, security release `256a537` passed the ten-route deployment checks and Render’s CORS preflight returned HTTP 204. Signed visitor identification (`24296c6`) remains pending configuration.

### Release checks on 20 December 2026

| Scope | Result |
| --- | --- |
| Production frontend · `8ca83b8` | Home, About, Projects, Contact and six project detail pages returned HTTP 200. Titles, canonical URLs and the JavaScript entry matched the local build. The sitemap, robots file, AVIF portrait and résumé matched local files. |
| Server dependencies · `da73e9e` | The online npm audit went from six findings to zero locally. The public API returned `{"status":"ok"}`. Render’s installed versions still need verification. |
| Local checks | Lint and both builds passed. The GSAP counter stayed in sync with the bar from `000` to `100`. |
| Automated accessibility | Local Lighthouse accessibility checks scored 100 on mobile and desktop for Home, About, Projects, GramSabha details and Contact after correcting the mobile project heading order. Manual keyboard checks remain open. |
| Local Home performance | The mobile transfer size fell from 390 to 326 KiB. Three optimization runs scored 97–98 with LCP between 2.419 and 2.497 seconds. A later combined audit scored 91 with LCP of 3.2 seconds. Production field performance remains unverified. |

### Render settings

| Setting | Value |
| --- | --- |
| Branch and root directory | `main` and `server` |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm run start` |
| Health check path | `/api/health` |
| Environment | `NODE_ENV=production` and `CLIENT_ORIGIN=https://www.sunnykapur.online` |

Set `MONGODB_URI`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Render’s environment settings. Render supplies `PORT`. Keep credentials out of Git, client code, and screenshots.

The health check only confirms that Express can respond. To test the full contact flow, submit a uniquely identifiable message on the [contact page](https://www.sunnykapur.online/contact). Check for a matching document in Atlas, a delivery event in Resend, and the notification in the recipient’s inbox. If the request returns `502`, check Atlas before retrying to avoid duplicate messages.

## Pending work

### Production follow-up

- [ ] When the owner resumes secret configuration, activate [signed visitor identification](#contact-rate-limiting-behind-vercel). Verify both GET responses and API health. These checks confirm request routing and signature enforcement. Separate visitor quotas have only been tested locally.
- [ ] Check for blocked assets under the live Content Security Policy.
- [ ] Verify ownership in Google Search Console, submit [the live sitemap](https://www.sunnykapur.online/sitemap.xml) and inspect indexing for the homepage and project pages.
- [ ] Check WhatsApp and LinkedIn previews for Home and a project detail page.
- [ ] Repeat the mobile LCP measurement under consistent conditions and compare it with real-user data when available.
- [ ] Review Render logs for the 30 December and 1 January interruptions. If timeouts or 502s recur, compare the direct Render and public health endpoints before diagnosing the cause.
- [ ] Check the Render build logs for the current server lockfile and Resend 6.51.2. API health alone cannot confirm package versions.
- [ ] Visually check the reload animation on Home and About at mobile and desktop widths. Confirm that it plays once per refresh and that enabling reduced motion skips it.
- [ ] Test Tab, Shift+Tab, Escape and focus return in the mobile menu. Verify that focused project links stay visible and that reduced motion disables the pinned showcase.

### Deferred by the owner

- MongoDB password and Resend API key rotation remain on hold.
- Skip new live contact submissions. The existing Gmail delivery can be matched to its saved document in Atlas or Compass when contact verification resumes.

### Content and follow-up

- [ ] Optional: add approved client testimonials.
- [ ] Optional: add an authenticated admin dashboard if editing content without a redeploy becomes useful.

Pushes to `main` require the owner’s approval.
