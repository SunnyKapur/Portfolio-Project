# Sunny Kapur portfolio

## Project context

- The public site is https://www.sunnykapur.online/. BigRock handles registration, Vercel handles DNS and the React/Vite frontend, and Render hosts the Express API. See [README.md](README.md) for deployment settings and pending work.
- The contact form posts to `/api/contact`. Vercel forwards API requests to Render. The server saves the message to MongoDB Atlas before requesting a Resend notification. Inbox delivery was confirmed on 19 December 2026. The matching Atlas document has not been independently inspected.
- The owner approves pushes to `main`. Frontend changes on this branch deploy through Vercel.

## Release and next steps

- On 20 December 2026, `da73e9e` (server dependencies) and `8ca83b8` (frontend) reached `main`. Production checks matched the frontend build on all ten public routes. The sitemap, robots file, AVIF portrait, résumé and API health check passed.
- Next priority is Google Search Console ownership verification, sitemap submission and indexing checks. See [production follow-up](README.md#production-follow-up) for manual browser checks and Render verification.
- The online server audit reported zero vulnerabilities locally after the update. API health alone cannot confirm the versions deployed on Render.
- On 21 December 2026, root and client dependency updates cleared the remaining npm audit findings. Run `npm test --prefix server` for mocked contact security checks. Preserve Vercel security headers and verify proxy routing before changing Express IP trust.
- The owner deferred MongoDB password and Resend key rotation and asked to skip further live contact tests. Leave those on hold until requested.

## Content decisions

- Keep Education in the downloadable résumé only. The About page focuses on experience, technical skills and project examples.
- The skills catalog lives in `client/src/entities/skill/api/skills.data.ts`. The Home marquee uses a shorter typed list in `client/src/pages/home/HomeSections.tsx`. Next.js is a listed skill. The application uses Vite.
- The two-page résumé is `client/public/resume.pdf`. GitHub, Portfolio and LinkedIn have separate clickable areas. The portfolio target is https://www.sunnykapur.online/. The résumé includes Next.js, GSAP and Framer Motion and omits Agile/Scrum wording.
- The site uses the custom S monogram and a dark space-themed hero. Native scrolling, responsive WebP backgrounds, local Inter and offscreen animation pauses keep the page responsive.
- [Home prerendering](client/src/prerender.tsx) shares React components with the client. Keep the first render deterministic and defer browser-only effects until hydration. Update both `avatar.avif` and `avatar.jpg` when replacing the portrait.
- [Page metadata](client/src/shared/config/seo.ts) and the [Vite plugin](client/seo-plugin.ts) generate route-specific HTML, the sitemap and robots file. Project metadata comes from each project's ID, title and summary. Keep new routes in sync with the router and Vercel rewrites.
- Keep [ReloadIntro](client/src/widgets/preloader/ui/ReloadIntro.tsx) mounted alongside the router in [App.tsx](client/src/App.tsx). Play the 1.4-second starfield and name reveal once per browser reload on any route. Skip it on first visits, in-app navigation and when reduced motion is enabled.

## Verification

- Run `npm run lint`, `npm run build:client` and `npm run build:server` from the repository root. Check the Home marquee and About grid at mobile and desktop widths after content edits.
- When editing the reload animation, verify that the counter climbs from `000` to `100` as the bar fills. The GSAP `fromTo` tween drives both. See [production follow-up](README.md#production-follow-up) for pending browser checks.
- Direct navigation to React routes depends on `client/vercel.json`. Keep the API rewrite first. After a release, check sitemap routes and their canonical URLs, `robots.txt`, the portrait, the public résumé and `/api/health`.
- Keep credentials and private contact submissions out of project notes, commits and logs.
