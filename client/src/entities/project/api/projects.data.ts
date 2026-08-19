import type { Project } from '../lib/project.types'

// Static for now — swap this for a real API/CMS call later without
// touching any component, since pages only ever import from `api`.
//
// image/repoUrl are left unset where a real screenshot or repo link isn't
// available yet — CrossfadeBackground falls back to a gradient rather than
// showing a stock photo of someone else's project, and ProjectCard just
// omits the Source link when there's no repoUrl.
export const projects: Project[] = [
  {
    id: 'gramsabha-news-cms',
    title: 'GramSabha News CMS',
    description:
      'A full-stack news publishing platform (React 19, Node.js, Express, MongoDB) with a protected admin CMS and public reader site, live in production for a freelance client. Backend built as layered Controller → Service → Repository across 7 API modules with JWT access/refresh auth and role-based authorization. Raised the Lighthouse score from 26 to 80 and cut LCP from 13s to 3.8s through code-splitting and optimized image delivery.',
    tags: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'JWT'],
    liveUrl: 'https://gramsabhaindia.in/',
  },
  {
    id: 'harishanti-medical-college',
    title: 'HariShanti Institute of Medical Sciences',
    description:
      'A full-stack college admissions website with a split-subdomain architecture — frontend and a separately deployed backend API. Zod-validated forms with rate limiting, a Jest + Supertest + mongodb-memory-server test suite, and independent CI/CD for frontend and backend via GitHub Actions. Diagnosed and fixed several production-blocking issues, including an Express 5 middleware incompatibility and ISP-level DNS blocking of MongoDB SRV lookups.',
    tags: ['React 19', 'Express 5', 'MongoDB Atlas', 'Zod', 'Jest', 'Tailwind CSS v4'],
    liveUrl: 'https://hsmedicalcollege.com/',
  },
  {
    id: 'live-cricket-score',
    title: 'Live Cricket Score & Commentary Platform',
    description:
      'A CricBuzz-style MERN platform built with a 3-member Agile team, broadcasting real-time score and ball-by-ball commentary over WebSockets to 200+ concurrent users at under 100ms latency. Series, match, and player/team views let users track 10+ simultaneous live matches with optimized, scalable queries.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
  },
  {
    id: 'personal-twilio-dialer',
    title: 'Personal Twilio Dialer',
    description: 'A personal calling tool built on the Twilio API, with authentication and a simple in-browser dialer.',
    tags: ['React', 'Twilio'],
    liveUrl: 'https://twillio-caller-application.vercel.app/',
  },
  {
    id: 'bidnaam',
    title: 'BidNaam',
    description: 'A bidding platform, deployed and live on Vercel.',
    tags: ['React'],
    liveUrl: 'https://bidnaam.vercel.app/',
  },
  {
    id: 'sher-tax',
    title: 'Sher Tax',
    description: 'A tax-focused web app built with Vite and React.',
    tags: ['Vite', 'React'],
    liveUrl: 'https://get-sher-taxm.vercel.app/',
  },
]
