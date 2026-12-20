import type { Project } from '../lib/project.types.ts'

// Static for now — swap this for a real API/CMS call later without
// touching any component, since pages only ever import from `api`.
//
// `image` is an atmospheric/mood backdrop (Unsplash), not a literal
// screenshot of the project — CrossfadeBackground already tints and
// legibility-fades every photo toward the site's own palette, the same way
// a moody stock photo behind a headline is a common technique elsewhere.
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
    image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 'harishanti-medical-college',
    title: 'HariShanti Institute of Medical Sciences',
    summary: 'Explore a college admissions portal with a React frontend, an Express API, validated application forms and automated tests.',
    description:
      'A full-stack college admissions website with a split-subdomain architecture — frontend and a separately deployed backend API. Zod-validated forms with rate limiting, a Jest + Supertest + mongodb-memory-server test suite, and independent CI/CD for frontend and backend via GitHub Actions. Diagnosed and fixed several production-blocking issues, including an Express 5 middleware incompatibility and ISP-level DNS blocking of MongoDB SRV lookups.',
    tags: ['React 19', 'Express 5', 'MongoDB Atlas', 'Zod', 'Jest', 'Supertest', 'Tailwind CSS v4', 'GitHub Actions'],
    liveUrl: 'https://hsmedicalcollege.com/',
    image: 'https://images.unsplash.com/photo-1554774853-b415df9eeb92?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 'live-cricket-score',
    title: 'Live Cricket Score & Commentary Platform',
    summary: 'See how a three-person team used React and Socket.IO to stream live cricket scores and ball-by-ball commentary to over 200 concurrent users.',
    description:
      'I led core module development on a three-person team. The platform streams live scores and ball-by-ball commentary over WebSockets to 200+ concurrent users with under 100 ms of latency. Fans can follow more than 10 matches at once and browse series, player and team pages.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 'personal-twilio-dialer',
    title: 'Personal Twilio Dialer',
    summary: 'Explore Sunny Kapur’s browser-based phone dialer, built with React and the Twilio API to let signed-in users make calls.',
    description: 'A personal calling tool built on the Twilio API, with authentication and a simple in-browser dialer.',
    tags: ['React', 'Twilio'],
    liveUrl: 'https://twillio-caller-application.vercel.app/',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 'bidnaam',
    title: 'BidNaam',
    summary: 'Explore BidNaam, a React bidding platform by Sunny Kapur. View the project details and try the live app on Vercel.',
    description: 'A bidding platform, deployed and live on Vercel.',
    tags: ['React'],
    liveUrl: 'https://bidnaam.vercel.app/',
    image: 'https://images.unsplash.com/photo-1590650046871-92c887180603?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 'sher-tax',
    title: 'Sher Tax',
    summary: 'View Sher Tax, a tax-focused web application in Sunny Kapur’s portfolio built with React and Vite.',
    description: 'A tax-focused web app built with Vite and React.',
    tags: ['Vite', 'React'],
    image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=1920&q=80',
  },
]
