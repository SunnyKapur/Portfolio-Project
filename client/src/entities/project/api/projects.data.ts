import type { Project } from '../lib/project.types'

// Static for now — swap this for a real API/CMS call later without
// touching any component, since pages only ever import from `api`.
export const projects: Project[] = [
  {
    id: 'project-one',
    title: 'Project One',
    description: 'A short, punchy description of what this project does and the problem it solves.',
    tags: ['React', 'TypeScript', 'Node.js'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/project-one',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 'project-two',
    title: 'Project Two',
    description: 'A short, punchy description of what this project does and the problem it solves.',
    tags: ['Next.js', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/project-two',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 'project-three',
    title: 'Project Three',
    description: 'A short, punchy description of what this project does and the problem it solves.',
    tags: ['React Native', 'Redux'],
    repoUrl: 'https://github.com/your-handle/project-three',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1600&q=80',
  },
]
