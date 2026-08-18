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
  },
  {
    id: 'project-two',
    title: 'Project Two',
    description: 'A short, punchy description of what this project does and the problem it solves.',
    tags: ['Next.js', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/project-two',
  },
  {
    id: 'project-three',
    title: 'Project Three',
    description: 'A short, punchy description of what this project does and the problem it solves.',
    tags: ['React Native', 'Redux'],
    repoUrl: 'https://github.com/your-handle/project-three',
  },
]
