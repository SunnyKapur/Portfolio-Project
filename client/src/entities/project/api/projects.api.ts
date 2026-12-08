import { projects } from './projects.data'
import type { Project } from '../lib/project.types'

export async function getProjects(): Promise<Project[]> {
  return projects
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  return projects.find((project) => project.id === id)
}
