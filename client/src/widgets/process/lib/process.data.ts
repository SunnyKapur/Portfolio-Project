interface ProcessStep {
  number: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'I start by asking who will use the app, what they need to do and where they get stuck.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'I sketch the main screens and map how data moves between the interface and the API.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'I build one feature at a time and test what happens when a request fails or a field is missing.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'I deploy the app, check the main user flows in production and document how to release updates.',
  },
]
