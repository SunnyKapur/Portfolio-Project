# Sunny Kapur portfolio

## Project context

- The public site is https://www.sunnykapur.online/. BigRock handles registration, Vercel handles DNS and the React/Vite frontend, and Render hosts the Express API. See [README.md](README.md) for deployment settings and pending work.
- The contact form posts to `/api/contact`. Vercel forwards API requests to Render. The server saves the message to MongoDB Atlas before requesting a Resend notification. Inbox delivery was confirmed on 19 December 2026. The matching Atlas document has not been independently inspected.
- The owner approves pushes to `main`. Frontend changes on this branch deploy through Vercel.

## Content decisions

- Keep Education in the downloadable résumé only. The About page focuses on experience, technical skills and project examples.
- The skills catalog lives in `client/src/entities/skill/api/skills.data.ts`. The Home marquee uses a shorter typed list in `client/src/pages/home/HomeSections.tsx`. Next.js is a listed skill. The application uses Vite.
- The two-page résumé is `client/public/resume.pdf`. GitHub, Portfolio and LinkedIn have separate clickable areas. The portfolio target is https://www.sunnykapur.online/. The résumé includes Next.js, GSAP and Framer Motion and omits Agile/Scrum wording.
- The site uses the custom S monogram and a dark space-themed hero. Native scrolling, responsive WebP backgrounds, local Inter and offscreen animation pauses keep the page responsive.
- Keep [ReloadIntro](client/src/widgets/preloader/ui/ReloadIntro.tsx) mounted alongside the router in [App.tsx](client/src/App.tsx). Play the 1.4-second starfield and name reveal once per browser reload on any route. Skip it on first visits, in-app navigation and when reduced motion is enabled.

## Verification

- Run `npm run lint`, `npm run build:client` and `npm run build:server` from the repository root. Check the Home marquee and About grid at mobile and desktop widths after content edits.
- When editing the reload animation, verify that the counter climbs from `000` to `100` as the bar fills. The GSAP `fromTo` tween drives both. See [production follow-up](README.md#production-follow-up) for pending browser checks.
- Direct navigation to React routes depends on `client/vercel.json`. Keep its API rewrite intact. After a release, verify the changed pages, the public résumé download and `/api/health`.
- Keep credentials and private contact submissions out of project notes, commits and logs.
