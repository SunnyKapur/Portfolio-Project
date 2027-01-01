export interface Project {
  id: string
  title: string
  summary: string
  highlight: string
  description: string
  implementation?: { title: string; body: string }
  metrics?: { label: string; value: string }[]
  technicalNote?: { title: string; body: string }
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
}
