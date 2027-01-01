import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './app/styles/motion.css'
import './app/styles/scenes.css'
import App from './App.tsx'
import { router } from './app/router'

const root = document.getElementById('root')!
const app = <App router={router} />
const path = location.pathname.replace(/\/$/, '') || '/'
if (!root.hasChildNodes() || root.dataset.route !== path) {
  createRoot(root).render(app)
} else if (router.state.initialized) {
  hydrateRoot(root, app)
} else {
  // Leave the prerendered page in place while React Router resolves its lazy module.
  const unsubscribe = router.subscribe(state => {
    if (!state.initialized) return
    unsubscribe()
    if (state.errors) createRoot(root).render(app)
    else hydrateRoot(root, app)
  })
}
