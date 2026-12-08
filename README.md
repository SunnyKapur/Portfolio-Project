# Portfolio

Sunny Kapur’s full-stack developer portfolio. It showcases selected web projects, experience with MERN and Flutter, and technical skills. Visitors can download a résumé or send a message through the contact form.

The target production domain is `sunnykapur.online`, registered through BigRock. The local backend is connected to MongoDB Atlas. The planned public deployment uses Vercel for the client, Render for the API, and Resend for email notifications.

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
- The shorter preloader runs on a direct visit to Home. The site uses a light base palette with dark styling scoped to individual sections.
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

The client uses React 19, TypeScript, Vite, React Router, Tailwind CSS v4, GSAP, and Lenis. Redux Toolkit tracks contact submission state. The API uses Express, TypeScript, Zod, Mongoose, and Resend.

To edit portfolio content, start with [projects](client/src/entities/project/api/projects.data.ts), [skills](client/src/entities/skill/api/skills.data.ts), [experience](client/src/entities/experience/api/experience.data.ts), or [profile and navigation settings](client/src/shared/config/site.ts). The [résumé PDF](client/public/resume.pdf) is served from the client’s public directory.

### Client performance

- Project data and page components load in parallel during navigation.
- Full-size showcase backdrops wait until their section enters the viewport. The header updates only when its visible state changes, and the hand animation shares one set of measurements per layout refresh.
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

## Deployment

1. **Verify the BigRock domain.** Confirm the registrant email is verified and the domain is active before connecting it to Vercel.
2. **Prepare Resend and Atlas access for production.** Verify the sending domain in Resend and create an API key. When the Render service is created, add its outbound IP ranges to the Atlas IP Access List.
3. **Deploy the API on Render.** Set the root directory to `server`, the build command to `npm ci --include=dev && npm run build`, and the start command to `npm run start`. Configure `NODE_ENV=production`, `CLIENT_ORIGIN=https://sunnykapur.online`, `MONGODB_URI`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Render. The server reads the platform’s `PORT` value. Check `/api/health` on the Render URL.
4. **Deploy the client on Vercel.** Replace the Render placeholder in [`client/vercel.json`](client/vercel.json), then deploy with `client` as the root directory. Add `sunnykapur.online` to the Vercel project and copy the DNS records it provides into BigRock. The frontend forwards `/api/...` requests to Render.
5. **Verify production routing and contact delivery.** Open a project detail URL directly and refresh it. If Vercel returns a 404, configure the SPA fallback while preserving the API rewrite and static files. Check `/api/health` through the frontend domain, then submit a test contact message and confirm both the MongoDB record and the Resend email.
6. **Finalize share previews.** Add the production URL to `og:url` and use absolute URLs for `og:image` and `twitter:image` in [`client/index.html`](client/index.html).

Keep database credentials and the Resend key in server environment variables.

## Pending work

### Before launch

- [ ] Confirm the BigRock domain resolves publicly and connect it to Vercel.
- [ ] Verify the Resend sender and deploy the API and client. Configure the production API rewrite and verify direct links and refreshes.
- [ ] Test the live contact form end to end and confirm both persistence and email delivery.
- [ ] Set the production social preview URLs after the public domain is confirmed.

### Content and follow-up

- [ ] Sync the website’s skills list with the updated résumé and add an Education section to About.
- [ ] Review keyboard navigation and reduced motion across the mobile menu, project showcase, and contact form.
- [ ] Optional: add approved client testimonials.
- [ ] Optional: add an authenticated admin dashboard if editing content without a redeploy becomes useful.

Pushes to `main` require the owner’s approval.
