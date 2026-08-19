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
    id: 'gramsabha-india',
    title: 'GramSabha India',
    description: 'An independent journalism platform covering grassroots, village-level stories from rural India.',
    tags: ['React', 'Journalism'],
    liveUrl: 'https://gramsabhaindia.in/',
  },
  {
    id: 'harishanti-medical-college',
    title: 'HariShanti Institute of Medical Sciences',
    description: 'The public website for a medical college — programs, admissions, and institutional information.',
    tags: ['Web Design'],
    liveUrl: 'https://hsmedicalcollege.com/',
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
  {
    id: 'highleap-media',
    title: 'Highleap Media',
    description: 'A marketing site for a performance-focused digital agency — SEO, paid ads, and lead generation.',
    tags: ['WordPress', 'Elementor'],
    liveUrl: 'https://highleapmedia.com/',
  },
]
