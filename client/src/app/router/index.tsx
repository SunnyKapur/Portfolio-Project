import { createBrowserRouter, type LoaderFunctionArgs } from 'react-router-dom'
import { RootLayout } from './RootLayout'

async function loadProjects() {
  const { getProjects } = await import('@/entities/project/api/projects.api')
  return getProjects()
}

async function loadProject({ params }: LoaderFunctionArgs) {
  const { getProjectById } = await import('@/entities/project/api/projects.api')
  const project = await getProjectById(params.id ?? '')
  if (!project) throw new Response('Project not found', { status: 404 })
  return project
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        loader: loadProjects,
        lazy: async () => {
          const { HomePage } = await import('@/pages/home/HomePage')
          return { Component: HomePage }
        },
      },
      {
        path: 'projects',
        loader: loadProjects,
        lazy: async () => {
          const { ProjectsPage } = await import('@/pages/projects/ProjectsPage')
          return { Component: ProjectsPage }
        },
      },
      {
        path: 'projects/:id',
        loader: loadProject,
        lazy: async () => {
          const { ProjectDetailsPage } = await import('@/pages/project-details/ProjectDetailsPage')
          return { Component: ProjectDetailsPage }
        },
      },
      {
        path: 'about',
        lazy: async () => {
          const { AboutPage } = await import('@/pages/about/AboutPage')
          return { Component: AboutPage }
        },
      },
      {
        path: 'contact',
        lazy: async () => {
          const { ContactPage } = await import('@/pages/contact/ContactPage')
          return { Component: ContactPage }
        },
      },
      {
        path: '*',
        lazy: async () => {
          const { NotFoundPage } = await import('@/pages/not-found/NotFoundPage')
          return { Component: NotFoundPage }
        },
      },
    ],
  },
])
