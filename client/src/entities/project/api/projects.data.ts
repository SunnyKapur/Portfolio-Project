import type { Project } from '../lib/project.types.ts'

// Static for now — swap this for a real API/CMS call later without
// touching any component, since pages only ever import from `api`.
//
// Cards, showcase panels and detail banners share each illustrative cover.
// repoUrl is left unset where there's no public repo to link to.
export const projects: Project[] = [
  {
    id: 'gramsabha-news-cms',
    title: 'GramSabha News CMS',
    summary: 'See how Sunny Kapur built a newsroom CMS with React and Node.js and reduced Largest Contentful Paint from 13 seconds to 3.8 seconds.',
    description:
      'A full-stack news publishing platform (React 19, Node.js, Express, MongoDB) with a protected admin CMS and public reader site, live in production for a freelance client. Backend built as layered Controller → Service → Repository across 7 API modules with JWT access/refresh auth and role-based authorization. Raised the Lighthouse score from 26 to 80 and cut LCP from 13s to 3.8s through code-splitting and optimized image delivery.',
    tags: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'JWT', 'Cloudinary', 'GitHub Actions'],
    liveUrl: 'https://gramsabhaindia.in/',
    image: '/images/projects/gramsabha-news-cms.webp',
  },
  {
    id: 'harishanti-medical-college',
    title: 'HariShanti Institute of Medical Sciences',
    summary: 'Explore a college admissions portal with a React frontend, an Express API, validated application forms and automated tests.',
    description:
      'A full-stack college admissions website with a split-subdomain architecture — frontend and a separately deployed backend API. Zod-validated forms with rate limiting, a Jest + Supertest + mongodb-memory-server test suite, and independent CI/CD for frontend and backend via GitHub Actions. Diagnosed and fixed several production-blocking issues, including an Express 5 middleware incompatibility and ISP-level DNS blocking of MongoDB SRV lookups.',
    tags: ['React 19', 'Express 5', 'MongoDB Atlas', 'Zod', 'Jest', 'Supertest', 'Tailwind CSS v4', 'GitHub Actions'],
    liveUrl: 'https://hsmedicalcollege.com/',
    image: '/images/projects/harishanti-medical-college.webp',
  },
  {
    id: 'personal-twilio-dialer',
    title: 'Personal Twilio Dialer',
    summary: 'Sunny Kapur’s Personal Twilio Dialer uses React and the Twilio Voice JavaScript SDK to make international calls from a browser using an access token.',
    description: 'A browser dialer for international calls. Sign in, enter a phone number with its country code and call directly from your browser.',
    technicalNote: {
      title: 'How does a browser call reach a phone?',
      body: 'The Twilio Voice JavaScript SDK uses a short-lived access token to authorize the browser. When you place a call, the SDK sends microphone audio over WebRTC to Twilio, which connects the call to the phone network. You can call international destinations enabled in the Twilio account’s dialing permissions.',
    },
    tags: ['React', 'Twilio Voice SDK', 'WebRTC', 'Access tokens'],
    liveUrl: 'https://twillio-caller-application.vercel.app/',
    image: '/images/projects/personal-twilio-dialer.webp',
  },
  {
    id: 'live-cricket-score',
    title: 'Live Cricket Score & Commentary Platform',
    summary: 'See how a three-person team used React and Socket.IO to stream live cricket scores and ball-by-ball commentary to over 200 concurrent users.',
    description:
      'I led core module development on a three-person team. The platform streams live scores and ball-by-ball commentary over WebSockets to 200+ concurrent users with under 100 ms of latency. Fans can follow more than 10 matches at once and browse series, player and team pages.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
    image: '/images/projects/live-cricket-score.webp',
  },
  {
    id: 'bidnaam',
    title: 'BidArena',
    summary: 'BidArena is a real-time MERN auction marketplace with live bidding, chat and synchronized countdowns. See how the server handles simultaneous bids.',
    description: 'A real-time auction marketplace where sellers list products and buyers bid, chat or watch as spectators.',
    technicalNote: {
      title: 'What happens when two bids arrive together?',
      body: 'The server queues incoming bids and uses a mutex to validate one bid at a time against the latest price. Socket.IO broadcasts each accepted bid so everyone sees the same highest bid. The server controls the countdown and selects the winner when the auction ends.',
    },
    tags: ['React 19', 'Socket.IO', 'Node.js', 'MongoDB', 'Express.js', 'Redux Toolkit', 'TanStack Query', 'Tailwind CSS', 'JWT'],
    liveUrl: 'https://bidnaam.vercel.app/',
    image: '/images/projects/bidnaam.webp',
  },
  {
    id: 'sher-tax',
    title: 'Sher Tax',
    summary: 'View Sher Tax, a tax-focused web application in Sunny Kapur’s portfolio built with React and Vite.',
    description: 'A tax-focused web app built with Vite and React.',
    tags: ['Vite', 'React'],
    image: '/images/projects/sher-tax.webp',
  },
]
