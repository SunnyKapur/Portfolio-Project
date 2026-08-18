import { projects } from './projects.data'
import type { Project } from '../lib/project.types'

// Wrapped in a promise so React Router loaders treat this exactly like
// a real network call — switching to a live API later is a one-line change.
export async function getProjects(): Promise<Project[]> {
  return Promise.resolve(projects)
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  return Promise.resolve(projects.find((project) => project.id === id))
}
