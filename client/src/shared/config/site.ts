export const siteConfig = {
  name: 'Sunny Kapur',
  role: 'Full-Stack Developer (MERN)',
  tagline: 'I build and ship production-grade MERN stack web apps — from API design to cloud deployment.',
  email: 'kumarsunnykumar678@gmail.com',
  phone: '+91-9304773862',
  avatarUrl: '/avatar.jpg',
  avatarAvif: '/avatar.avif',
  resumeUrl: '/resume.pdf?v=2026-12-31',
  resumeFilename: 'Sunny-Kapur-Resume-2026-12-31.pdf',
  socials: {
    github: 'https://github.com/SunnyKapur',
    linkedin: 'https://www.linkedin.com/in/sunny-kapur-025821261/',
  },
} as const

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const
