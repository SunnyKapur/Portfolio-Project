# Portfolio

Sunny Kapur’s full-stack developer portfolio. It showcases selected web projects, experience with MERN and Flutter, and technical skills. Visitors can download a résumé or send a message through the contact form.

[Live portfolio](https://www.sunnykapur.online/) · [About and skills](https://www.sunnykapur.online/about) · [Download résumé](https://www.sunnykapur.online/resume.pdf) · [API health check](https://www.sunnykapur.online/api/health)

**Security release verified · 21 December 2026 · `256a537`**
All ten public pages served the expected JavaScript bundle, canonical URLs and security headers. The résumé, portrait, [sitemap](https://www.sunnykapur.online/sitemap.xml), [robots.txt](https://www.sunnykapur.online/robots.txt) and API health check passed. Render’s CORS preflight returned HTTP 204 with the expected methods and headers.

**Activation pending** — [Signed visitor identification](#contact-rate-limiting-behind-vercel) passed local tests. Deploying the code without the shared secret keeps the existing socket-based rate limit in place.

A live contact form test reached Gmail on 19 December 2026. The matching Atlas document has not been independently verified.

## What’s implemented

| Route | Page |
| --- | --- |
| `/` | Animated hero, skills marquee, featured projects, scroll-driven hand animation, work process, and About teaser |
| `/projects` | Horizontal showcase on taller desktop viewports and a readable card grid on smaller screens or with reduced motion enabled |
| `/projects/:id` | Project image, description, technology tags, and external links where available |
| `/about` | Profile, experience timeline, skills with project examples, and résumé download |
| `/contact` | Contact details and form with sending, validation, error, and success feedback |
| Unmatched paths | A 404 page with a link back to Home |

- The Home header, project cards, About layout, and contact form adapt to desktop and mobile. Project card descriptions, tags, and actions remain visible without hover.
- On Home, scrolling down brings the human and robotic fingertips together with a 16 px gap. Scrolling back through the same section separates them. Reduced motion shows the static composition.
- First visits to Home open directly on the hero. The site uses a light base palette with dark styling scoped to individual sections.
- Refreshing any page plays a 1.4-second [reload animation](client/src/widgets/preloader/ui/ReloadIntro.tsx). Sunny Kapur’s name appears over a starfield as the counter advances from `000` to `100` with the progress bar. Both follow the same animation timeline. First visits, in-app navigation and reduced-motion sessions skip the animation.
- Home and About show **2+ years of experience**. The downloadable résumé uses the name **Sunny Kapur** and the same experience figure.
- The Sunny Kapur monogram appears in the header, footer, browser tab and Apple touch icon.
- About groups skills into nine categories. The frontend, backend and testing cards link to GramSabha, the live cricket platform and HariShanti as examples of how those skills were used.
- Next.js, GSAP and Framer Motion appear in the Home marquee, About skills and résumé. The portfolio itself runs on React and Vite.
- Education appears only in the résumé. The PDF header has independent GitHub, Portfolio and LinkedIn links. Portfolio opens the canonical HTTPS site.
- Sher Tax remains in the project collection without a live link. The résumé also omits the Cricket project link that incorrectly pointed to Sher Tax.

## Repository structure

```text
portfolio/
├── client/
│   ├── public/              # Résumé, avatar, favicon, and hand images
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

- The build prerenders the Home hero. The remaining Home sections load separately after the browser gets a frame to paint the hero. Redux and the contact store load with the contact page.
- Home and About preload the AVIF portrait with a JPEG fallback. The site serves Bricolage Grotesque for headings and DM Sans for body text locally, uses responsive WebP versions of the [Earth backdrop](https://images.unsplash.com/photo-1451187580459-43490279c0fa) and pauses ambient effects offscreen.
- Project cards and hand images start loading near the viewport. Project details use responsive image sizes.
- Scrolling uses native browser input. GSAP still controls the pinned project showcases and hand animation.
- Visible showcases fetch the current backdrop and its immediate neighbours. The header updates only when its visible state changes, and the hand animation shares one set of measurements per layout refresh.
- The contact form uses the browser’s `fetch` API and clears its fields on a successful response. Field-level validation errors preserve the draft.

## Run locally

Use Node.js 22.12 or newer and npm. To run the API, you also need a reachable MongoDB instance and valid Resend credentials with a configured sender.

```bash
npm run install:all
```

For UI-only work, run `npm run dev:client`. To run the full stack, copy [`server/.env.example`](server/.env.example) to `server/.env` and fill in the MongoDB and email settings.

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

The build [prerenders the Home layout and hero](client/src/prerender.tsx) so the browser can display them before React loads. React hydrates this markup on Home, renders the other routes on the client and updates metadata during navigation. Keep browser-only effects and random values out of the initial prerender. When replacing the portrait, update both `client/public/avatar.avif` and the JPEG fallback `client/public/avatar.jpg` used in social previews.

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
- [ ] Measure production mobile LCP and compare repeated runs under the same conditions.
- [ ] Confirm that Render installed the patched dependencies from the `server/package-lock.json` in `da73e9e` or a later revision containing those fixes.
- [ ] Visually check the reload animation on Home and About at mobile and desktop widths. Confirm that it plays once per refresh and that enabling reduced motion skips it.
- [ ] Test Tab, Shift+Tab, Escape and focus return in the mobile menu. Verify that focused project links stay visible and that reduced motion disables the pinned showcase.

### Deferred by the owner

- MongoDB password and Resend API key rotation remain on hold.
- Skip new live contact submissions. The existing Gmail delivery can be matched to its saved document in Atlas or Compass when contact verification resumes.

### Content and follow-up

- [ ] Optional: add approved client testimonials.
- [ ] Optional: add an authenticated admin dashboard if editing content without a redeploy becomes useful.

Pushes to `main` require the owner’s approval.
