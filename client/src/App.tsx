import { RouterProvider } from 'react-router-dom'
import { router } from '@/app/router'
import { ReloadIntro } from '@/widgets/preloader/ui/ReloadIntro'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ReloadIntro />
    </>
  )
}

export default App
