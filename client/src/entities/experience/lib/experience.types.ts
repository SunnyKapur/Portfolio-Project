export interface ExperienceEntry {
  id: string
  role: string
  organization: string
  period: string
  description: string
  summary?: string
  highlights?: { value: string; label: string }[]
}
