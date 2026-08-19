import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        lazy: async () => {
          const { HomePage, homeLoader } = await import('@/pages/home/HomePage')
          return { Component: HomePage, loader: homeLoader }
        },
      },
      {
        path: 'projects',
        lazy: async () => {
          const { ProjectsPage, projectsLoader } = await import('@/pages/projects/ProjectsPage')
          return { Component: ProjectsPage, loader: projectsLoader }
        },
      },
      {
        path: 'projects/:id',
        lazy: async () => {
          const { ProjectDetailsPage, projectDetailsLoader } = await import('@/pages/project-details/ProjectDetailsPage')
          return { Component: ProjectDetailsPage, loader: projectDetailsLoader }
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
