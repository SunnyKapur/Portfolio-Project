import { createBrowserRouter, type LoaderFunctionArgs } from 'react-router-dom'
import { RootLayout } from './RootLayout'
import { pageModules } from './pageModules'
import { HomePage } from '@/pages/home/HomePage'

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
        Component: HomePage,
      },
      {
        path: 'projects',
        lazy: async () => {
          const { ProjectsPage } = await pageModules.projects()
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
          const { AboutPage } = await pageModules.about()
          return { Component: AboutPage }
        },
      },
      {
        path: 'contact',
        lazy: async () => {
          const { ContactPage } = await pageModules.contact()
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
