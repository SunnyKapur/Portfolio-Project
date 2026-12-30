import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './app/styles/motion.css'
import './app/styles/scenes.css'
import App from './App.tsx'

const root = document.getElementById('root')!
if (root.hasChildNodes() && location.pathname === '/') {
  hydrateRoot(root, <App />)
} else {
  createRoot(root).render(<App />)
}
