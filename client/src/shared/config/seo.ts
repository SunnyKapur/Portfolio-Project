import { projects } from '../../entities/project/api/projects.data.ts'
import { siteConfig } from './site.ts'

export const origin = 'https://www.sunnykapur.online'
const image = origin + siteConfig.avatarUrl

export const pages = [
  {
    path: '/',
    title: 'Sunny Kapur | Full-Stack Developer · React & Node.js',
    description: 'Explore Sunny Kapur’s MERN portfolio, from a newsroom CMS to live cricket scores. See his experience, download his résumé or discuss a project.',
  },
  {
    path: '/about',
    title: 'About Sunny Kapur | Experience & Technical Skills',
    description: 'Learn about Sunny Kapur’s experience building web apps with React, Node.js, Express and MongoDB, and mobile apps with Flutter and Dart.',
  },
  {
    path: '/projects',
    title: 'Web Development Projects | Sunny Kapur',
    description: 'Browse Sunny Kapur’s web projects, from a news CMS to a college admissions portal. Try live demos and see which tools he used for each project.',
  },
  {
    path: '/contact',
    title: 'Contact Sunny Kapur | Full-Stack Developer',
    description: 'Contact Sunny Kapur about a web or mobile app project. Share your goals through the contact form or get in touch by email or phone.',
  },
  ...projects.map(project => ({
    path: '/projects/' + project.id,
    title: project.title + ' | Sunny Kapur',
    description: project.summary,
  })),
]

export function metadata(pathname: string) {
  const page = pages.find(p => p.path === (pathname.replace(/\/+$/, '') || '/'))
  const title = page?.title ?? 'Page not found | Sunny Kapur'
  const description = page?.description ?? 'The requested page could not be found.'
  const url = origin + (page?.path ?? '/')
  return {
    title, url,
    tags: {
      description,
      robots: page ? 'index, follow' : 'noindex',
      'og:type': 'website',
      'og:site_name': siteConfig.name,
      'og:url': url,
      'og:title': title,
      'og:description': description,
      'og:image': image,
      'og:image:alt': siteConfig.name,
      'twitter:card': 'summary',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': siteConfig.name,
    },
  }
}
