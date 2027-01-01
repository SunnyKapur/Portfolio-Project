import type { Project } from '../lib/project.types.ts'

// Static for now — swap this for a real API/CMS call later without
// touching any component, since pages only ever import from `api`.
//
// Cards, showcase panels and detail banners share each illustrative cover.
// repoUrl is left unset where there's no public repo to link to.
export const projects: Project[] = [
  {
    id: 'gramsabha-news-cms',
    highlight: 'A newsroom CMS and reader site. I cut Largest Contentful Paint from 13s to 3.8s.',
    title: 'GramSabha News CMS',
    summary: 'See how Sunny Kapur built a newsroom CMS with React and Node.js and reduced Largest Contentful Paint from 13 seconds to 3.8 seconds.',
    description: 'I built a publishing system for a freelance client. Editors manage stories in a private newsroom, and readers see the published articles on a separate public site.',
    implementation: {
      title: 'Inside the newsroom API',
      body: 'I split seven API modules into controllers, services and repositories. JWT access and refresh tokens handle authentication. Role checks determine what each editor can change.',
    },
    metrics: [
      { label: 'Largest Contentful Paint', value: '13s → 3.8s' },
      { label: 'Lighthouse score', value: '26 → 80' },
    ],
    technicalNote: {
      title: 'What slowed down the reader site?',
      body: 'The initial page loaded too much JavaScript and image data. I split the bundle so readers could load the code they needed first and optimized image delivery. Largest Contentful Paint fell by 9.2 seconds.',
    },
    tags: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'JWT', 'Cloudinary', 'GitHub Actions'],
    liveUrl: 'https://gramsabhaindia.in/',
    image: '/images/projects/gramsabha-news-cms.webp',
  },
  {
    id: 'harishanti-medical-college',
    highlight: 'A college admissions portal with validated applications and automated API tests.',
    title: 'HariShanti Institute of Medical Sciences',
    summary: 'Explore a college admissions portal with a React frontend, an Express API, validated application forms and automated tests.',
    description: 'I built the admissions portal for HariShanti Institute of Medical Sciences. Students submit applications through a React site. A separate Express API validates each form with Zod and limits repeated requests.',
    technicalNote: {
      title: 'What blocked the launch?',
      body: 'I traced two production failures to incompatible Express 5 middleware and an internet provider blocking MongoDB SRV lookups. I resolved both issues and set up independent deployments for the site and API through GitHub Actions. The API tests use Jest, Supertest and an in-memory MongoDB instance.',
    },
    tags: ['React 19', 'Express 5', 'MongoDB Atlas', 'Zod', 'Jest', 'Supertest', 'Tailwind CSS v4', 'GitHub Actions'],
    liveUrl: 'https://hsmedicalcollege.com/',
    image: '/images/projects/harishanti-medical-college.webp',
  },
  {
    id: 'personal-twilio-dialer',
    highlight: 'Call international numbers from your browser with the Twilio Voice SDK.',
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
    highlight: 'Live scores and ball-by-ball commentary for over 200 fans at once.',
    title: 'Live Cricket Score & Commentary Platform',
    summary: 'See how a three-person team used React and Socket.IO to stream live cricket scores and ball-by-ball commentary to over 200 concurrent users.',
    description: 'I led core development on a three-person team. Fans can follow more than ten matches at once and browse series, player and team pages.',
    metrics: [
      { label: 'Concurrent viewers', value: '200+' },
      { label: 'Update latency', value: '<100 ms' },
    ],
    technicalNote: {
      title: 'How do fans follow each ball?',
      body: 'We used Socket.IO over WebSockets to send scores and commentary to connected browsers as each update arrived. Fans could keep the scoreboard open and follow the match without refreshing the page.',
    },
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io'],
    image: '/images/projects/live-cricket-score.webp',
  },
  {
    id: 'bidnaam',
    highlight: 'Live auctions with real-time chat, a shared countdown and server-validated bids.',
    title: 'BidArena',
    summary: 'BidArena is a real-time MERN auction marketplace with live bidding, chat and synchronized countdowns. See how the server handles simultaneous bids.',
    description: 'Sellers list items and buyers bid, chat or watch a live auction. The demo uses sample data for the dashboard, profiles, watchlist and replay.',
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
    highlight: 'A tax app built with React and Vite.',
    title: 'Sher Tax',
    summary: 'View Sher Tax, a tax-focused web application in Sunny Kapur’s portfolio built with React and Vite.',
    description: 'A tax-focused web app built with Vite and React.',
    tags: ['Vite', 'React'],
    image: '/images/projects/sher-tax.webp',
  },
]
