export const siteConfig = {
  name: 'Your Name',
  role: 'Full-Stack Developer',
  tagline: 'I design and build fast, animated web experiences — engineered to feel as good as they look.',
  email: 'you@example.com',
  avatarUrl: 'https://github.com/SunnyKapur.png',
  socials: {
    github: 'https://github.com/SunnyKapur',
    linkedin: 'https://linkedin.com/in/your-handle',
    twitter: 'https://x.com/your-handle',
  },
} as const

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const
