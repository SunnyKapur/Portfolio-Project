export interface Project {
  id: string
  title: string
  summary: string
  description: string
  technicalNote?: { title: string; body: string }
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
}
