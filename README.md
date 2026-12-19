# Portfolio

Sunny Kapur’s full-stack developer portfolio. It showcases selected web projects, experience with MERN and Flutter, and technical skills. Visitors can download a résumé or send a message through the contact form.

**Live:** [www.sunnykapur.online](https://www.sunnykapur.online/) · [API health check](https://www.sunnykapur.online/api/health)

The frontend and API are live. The homepage, HTTPS redirect, and API connection were verified on 19 December 2026. A live contact submission still needs to be checked in both MongoDB Atlas and the recipient’s inbox.

## What’s implemented

| Route | Page |
| --- | --- |
| `/` | Animated hero, skills marquee, featured projects, scroll-driven hand animation, work process, and About teaser |
| `/projects` | Horizontal showcase on taller desktop viewports and a readable card grid on smaller screens or with reduced motion enabled |
| `/projects/:id` | Project image, description, technology tags, and external links where available |
| `/about` | Profile, experience timeline, categorized skills, and résumé download |
| `/contact` | Contact details and form with sending, validation, error, and success feedback |
| Unmatched paths | A 404 page with a link back to Home |

- The Home header, project cards, About layout, and contact form adapt to desktop and mobile. Project card descriptions, tags, and actions remain visible without hover.
- On Home, scrolling down brings the human and robotic fingertips together with a 16 px gap. Scrolling back through the same section separates them. Reduced motion shows the static composition.
- Home opens directly on the hero, with the name and primary links visible during a short entrance animation. The site uses a light base palette with dark styling scoped to individual sections.
- Home and About show **2+ years of experience**. The downloadable résumé uses the name **Sunny Kapur** and the same experience figure.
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

### Client performance

- The hero renders without waiting for project data. The remaining Home sections load in a separate chunk. Redux and the contact store load with the contact page.
- The site serves Inter locally. The hero uses responsive WebP versions of the [Earth backdrop](https://images.unsplash.com/photo-1451187580459-43490279c0fa) and pauses ambient effects offscreen.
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

## Contact API

- `GET /api/health` returns `{"status":"ok"}` when the server is running.
- `POST /api/contact` accepts `name`, `email`, and `message`. The server validates the payload and applies a limit of five submissions per IP in ten minutes.
- A valid submission is saved to MongoDB before Resend sends the notification. If Resend reports a delivery error, the API returns `502` and the saved message remains in MongoDB.

## Production deployment

| Component | Configuration and verification |
| --- | --- |
| Domain and HTTPS | BigRock manages registration. Vercel DNS is active through `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. [sunnykapur.online](https://sunnykapur.online/) redirects to the HTTPS `www` homepage, which returned HTTP 200. |
| Frontend | Vercel builds the Vite app from `client` on `main` and serves `dist`. [`client/vercel.json`](client/vercel.json) forwards `/api/:path*` to the Render backend. |
| Backend | Render runs the Node.js web service in Singapore. Both the [direct API](https://sunnykapur-backend.onrender.com/api/health) and the [Vercel proxy](https://www.sunnykapur.online/api/health) returned HTTP 200 with `{"status":"ok"}`. |
| Database | Render logs confirmed that Express connected to MongoDB Atlas before accepting requests. Contact messages are stored in `portfolio.contactmessages`. |
| Email | Resend verified `sunnykapur.online` for sending in Tokyo. Vercel DNS hosts the DKIM TXT record at `resend._domainkey` and the sending CNAME records at `rsend` and `send`. The configured sender is `contact@sunnykapur.online`. |

Vercel serves `index.html` for direct visits and refreshes on `/projects`, `/projects/:id`, `/about`, and `/contact`. When adding a page, update both the [React router](client/src/app/router/index.tsx) and the [Vercel rewrites](client/vercel.json). Keep the API rewrite first.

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

- [ ] Rotate the MongoDB database password and Resend API key. Update Render and local server settings, then verify connectivity.
- [ ] Review the six dependency vulnerabilities reported during the Render build (one moderate, two high, three critical). Run `npm audit` in `server` and test fixes before redeploying.
- [ ] Complete the live contact test above and confirm both storage and email delivery.
- [ ] Set `og:url` and absolute `og:image` and `twitter:image` URLs in [`client/index.html`](client/index.html). Check the social preview, sitemap, and Google Search Console indexing.

### Content and follow-up

- [ ] Sync the website’s skills list with the updated résumé and add an Education section to About.
- [ ] Review keyboard navigation and reduced motion across the mobile menu, project showcase, and contact form.
- [ ] Optional: add approved client testimonials.
- [ ] Optional: add an authenticated admin dashboard if editing content without a redeploy becomes useful.

Pushes to `main` require the owner’s approval.
