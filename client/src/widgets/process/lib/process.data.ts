export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the goal, the users, and the constraints before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Architecture, data flow, and UI direction — planned so the build phase has no surprises.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Clean, typed, tested code shipped in small increments — feature by feature, not one giant drop.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Deployed, monitored, and handed off with docs — done means live, not just "works on my machine".',
  },
]
