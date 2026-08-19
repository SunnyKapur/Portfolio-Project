import { RouterProvider } from 'react-router-dom'
import { AppProviders } from '@/app/providers/AppProviders'
import { router } from '@/app/router'
import { Preloader } from '@/widgets/preloader/ui/Preloader'

function App() {
  return (
    <AppProviders>
      <Preloader />
      <RouterProvider router={router} />
    </AppProviders>
  )
}

export default App
