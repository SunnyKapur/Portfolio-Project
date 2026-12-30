# Sunny Kapur portfolio

## Project context

- The public site is https://www.sunnykapur.online/. BigRock handles registration, Vercel handles DNS and the React/Vite frontend, and Render hosts the Express API. See [README.md](README.md) for deployment settings and pending work.
- The contact form posts to `/api/contact`. Vercel forwards API requests to Render. The server saves the message to MongoDB Atlas before requesting a Resend notification. Inbox delivery was confirmed on 19 December 2026. The matching Atlas document has not been independently inspected.
- Show visual changes locally first. For new imagery, compare the proposed covers with the existing ones before replacing them. Wait for owner approval before pushing to `main`, which deploys the frontend through Vercel.

## Release and next steps

- On 31 December 2026 the [release checks](README.md#release-checks-on-31-december-2026) for `df31bad` (frontend) and `da4fb5c` (server) covered 60 simulated layouts, local performance, lint, both builds and four server tests. The Resend 6.51.2 upgrade removed the affected domutils chain. All three npm audits passed. Confirm installed versions separately in Render logs.
- On 30 December 2026, `a20b0e5` restored the Home shape controls and refreshed the About portrait. Local lint, builds, three server tests and 60 Chromium route and viewport checks passed. See [release checks](README.md#release-checks-on-30-december-2026).
- On 30 December 2026, `b66ef13` shipped the [responsive motion update](README.md#motion-and-responsive-layouts). Chromium checked ten routes at six simulated viewport sizes. All ten production routes and 49 files matched the build. The earlier performance figures apply to `c3bafc9`.
- On 30 December 2026, `585bad0` deferred Home content and scroll animations, `cf1c82e` added the workspace portrait and `c3bafc9` shipped the branding, typography, hover effects and six project covers. All ten live routes and 46 files matched the build. See [release checks](README.md#release-checks-on-30-december-2026) for the responsive and performance results.
- Render and the Vercel proxy initially returned 502s or timed out on 30 December. Both health endpoints recovered to 200 and public GET contact returned 405. The cause is unconfirmed. If this recurs, compare the two health endpoints and review Render logs before diagnosing the issue.
- On 20 December 2026, `da73e9e` (server dependencies) and `8ca83b8` (frontend) reached `main`. Production checks matched the frontend build on all ten public routes. The sitemap, robots file, AVIF portrait, résumé and API health check passed.
- On 21 December 2026, security release `256a537` reached `main`. The production build and security headers matched on all ten routes. Public files, API health and Render CORS preflight passed. Local online npm audits reported zero findings across root, client and server. Render’s installed versions remain unconfirmed.
- Signed visitor identification passed lint, both builds, three server tests and a local middleware-to-Express check. Two simulated IPv4 visitors received separate quotas. The owner deferred secret configuration, so production activation remains pending.
- When the owner resumes the [rate-limit rollout](README.md#contact-rate-limiting-behind-vercel), set the same server-only `CONTACT_PROXY_SECRET` on Vercel Production first and Render after middleware deployment. Keep Express proxy trust disabled. Without the secret, visitors can still share a proxy quota.
- Verify routing with GET only. Expect HTTP 405 on the public contact API and 200 on health. Direct Render contact access should return 405 before activation and 403 afterward. See [production follow-up](README.md#production-follow-up) for Search Console, indexing and manual browser checks.
- The owner deferred MongoDB password and Resend key rotation and asked to skip further live contact tests. Leave those on hold until requested.

## Content decisions

- Keep the [About timeline and skill cards](client/src/pages/about/AboutPage.tsx) and the single About contact invitation. Three cards show project photos and six use inline SVGs. Check the `#experience` and `#skills` anchors when editing route scrolling.
- Use BidArena as the public brand and keep `bidnaam` as the route and image ID. Dashboard, profile, watchlist and replay use mock data. Twilio dialing depends on account permissions. Preserve the project-specific technical notes on detail pages.
- Keep the Knot, Galaxy and Globe buttons in Home’s [Shape the stars](client/src/pages/home/ParticlePlay.tsx) section alongside scroll controls. Preserve manual selection with reduced motion. On About, keep the original portrait, [SVG light waves](client/src/pages/about/PortraitWaves.tsx), pointer tilt and static reduced-motion fallback.
- Keep each project's cover effect distinct across Home, Projects and detail pages using [coverEffects.ts](client/src/shared/motion/coverEffects.ts). Trigger playback on entry and replay on hover without Play buttons. Preserve reduced motion, mobile swipe and the short-screen card fallback. Keep `studio.html` development-only.
- Keep Education in the downloadable résumé only. The About page focuses on experience, technical skills and project examples.
- The skills catalog lives in `client/src/entities/skill/api/skills.data.ts`. The Home marquee uses a shorter typed list in `client/src/pages/home/HomeSections.tsx`. Next.js is a listed skill. The application uses Vite.
- The two-page résumé is `client/public/resume.pdf`. GitHub, Portfolio and LinkedIn have separate clickable areas. The portfolio target is https://www.sunnykapur.online/. The résumé includes Next.js, GSAP and Framer Motion and omits Agile/Scrum wording.
- The 31 December 2026 résumé replaces the third project, Live Cricket, with Personal Twilio Dialer and its clickable https://twillio-caller-application.vercel.app/ demo. Keep Live Cricket on the site. Keep `/resume.pdf` accessible and sync `resumeUrl` and `resumeFilename` in `client/src/shared/config/site.ts` with the PDF Content-Disposition filename in `client/vercel.json`. Check the actual live download on mobile and desktop. Local dated exports are duplicates of the public PDF.
- Keep the handwritten S monogram consistent across the header and icons. Use local Bricolage Grotesque for headings and DM Sans for body text. Preserve native scrolling, deferred Home sections and offscreen animation pauses.
- Use the approved blazer workspace portrait on Home and About and the shared thumbnail crop in the About teaser and footer. Preserve the face and keep the portrait tilt, zoom and light effects compatible with reduced motion.
- [Project data](client/src/entities/project/api/projects.data.ts) controls Home and Projects. Keep Personal Twilio Dialer third, immediately before Live Cricket Score & Commentary. Cricket and Sher Tax have no live URL. Keep all six [covers](client/public/images/projects) in 480, 960 and 1774 px WebP variants. Check the subject crop and text contrast in cards, pinned panels and wide detail banners.
- [Home prerendering](client/src/prerender.tsx) shares React components with the client. Keep the first render deterministic and defer browser-only effects until hydration. Update both `avatar.avif` and `avatar.jpg` when replacing the portrait.
- [Page metadata](client/src/shared/config/seo.ts) and the [Vite plugin](client/seo-plugin.ts) generate route-specific HTML, the sitemap and robots file. Project metadata comes from each project's ID, title and summary. Keep new routes in sync with the router and Vercel rewrites.
- Keep [ReloadIntro](client/src/widgets/preloader/ui/ReloadIntro.tsx) mounted alongside the router in [App.tsx](client/src/App.tsx). Play the 1.4-second starfield and name reveal once per browser reload on any route. Skip it on first visits, in-app navigation and when reduced motion is enabled.

## Verification

- Run `npm run lint`, `npm run build:client` and `npm run build:server` from the repository root. Check the Home marquee and About grid at mobile and desktop widths after content edits.
- Run `npm test --prefix server` for local contact validation and proxy quota tests. Keep real contact submissions out of verification unless the owner requests one.
- When editing the reload animation, verify that the counter climbs from `000` to `100` as the bar fills. The GSAP `fromTo` tween drives both. See [production follow-up](README.md#production-follow-up) for pending browser checks.
- Direct navigation to React routes depends on `client/vercel.json`. Keep the API rewrite first. After a release, check sitemap routes and their canonical URLs, `robots.txt`, the portrait, the public résumé and `/api/health`.
- Keep credentials and private contact submissions out of project notes, commits and logs.
