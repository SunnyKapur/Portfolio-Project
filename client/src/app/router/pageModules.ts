// Share the same dynamic imports between navigation and mobile menu warm-up.
export const pageModules = {
  projects: () => import('@/pages/projects/ProjectsPage'),
  about: () => import('@/pages/about/AboutPage'),
  contact: () => import('@/pages/contact/ContactPage'),
}

export function warmMenuPages() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
  for (const load of Object.values(pageModules)) void load().catch(() => {})
}
