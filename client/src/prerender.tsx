import { renderToString } from 'react-dom/server'
import { createMemoryRouter } from 'react-router-dom'
import App from './App'
import { RootLayout } from './app/router/RootLayout'
import { HomePage } from './pages/home/HomePage'
import { AboutPage } from './pages/about/AboutPage'
import { ContactPage } from './pages/contact/ContactPage'
import { ProjectsPage } from './pages/projects/ProjectsPage'

export function renderPages() {
  const routes = [
    { path: '/', Component: HomePage },
    { path: '/projects', Component: ProjectsPage },
    { path: '/about', Component: AboutPage },
    { path: '/contact', Component: ContactPage },
  ]
  return Object.fromEntries(routes.map(({ path }) => {
    const router = createMemoryRouter([{ path: '/', Component: RootLayout, children: routes }], {
      initialEntries: [path],
    })
    const html = renderToString(<App router={router} />)
    router.dispose()
    return [path, html]
  }))
}
