import { createRoot } from 'react-dom/client'
import { Studio } from './Studio'
import '../index.css'
import '../app/styles/motion.css'
import './studio.css'

createRoot(document.getElementById('studio')!).render(<Studio />)
