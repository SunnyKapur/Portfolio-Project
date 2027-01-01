import { RouterProvider } from 'react-router-dom'
import type { ComponentProps } from 'react'
import { ReloadIntro } from '@/widgets/preloader/ui/ReloadIntro'

function App({ router }: Pick<ComponentProps<typeof RouterProvider>, 'router'>) {
  return (
    <>
      <RouterProvider router={router} />
      <ReloadIntro />
    </>
  )
}

export default App
