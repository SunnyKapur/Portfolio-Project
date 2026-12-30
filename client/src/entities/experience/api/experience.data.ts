import type { ExperienceEntry } from '../lib/experience.types'

export const experience: ExperienceEntry[] = [
  {
    id: 'highleap-media',
    role: 'Full Stack Developer (MERN Stack)',
    organization: 'HighLeap Media',
    period: 'Jan 2025 — Present',
    highlights: [
      { value: '5+', label: 'MERN apps' },
      { value: '−30%', label: 'Avg. load time' },
      { value: '1,000+', label: 'Monthly users' },
    ],
    summary: 'I built and maintained MERN apps, including content management systems with role-based access and JWT authentication. I kept Socket.io latency under 200 ms and shipped cross-platform mobile apps with Flutter.',
    description:
      'Built and maintained 5+ production-grade MERN apps end-to-end, cutting average page load time by 30%. Architected role-based CMS platforms with JWT-secured auth serving 1,000+ monthly active users, shipped real-time Socket.io features at sub-200ms latency, and delivered cross-platform Flutter apps alongside the web work.',
  },
  {
    id: 'tulsiyan-jewellery',
    role: 'Account & Sales Executive',
    organization: 'Tulsiyan Jewellery',
    period: '2023 — 2024',
    summary: 'I handled billing, invoicing and inventory, and prepared weekly sales reports before moving into software development full-time.',
    description:
      'Managed end-to-end billing, invoicing, and inventory, and produced weekly sales reports to support business decisions — before moving full-time into software development.',
  },
]
