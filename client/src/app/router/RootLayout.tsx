import { Outlet } from 'react-router-dom'
import { Header } from '@/widgets/header/ui/Header'
import { Footer } from '@/widgets/footer/ui/Footer'
import { CustomCursor } from '@/shared/ui/CustomCursor'
import { useSmoothScroll } from '@/shared/lib/hooks/useSmoothScroll'

export function RootLayout() {
  useSmoothScroll()

  return (
    <div className="flex min-h-screen flex-col">
      <div aria-hidden className="bg-grain pointer-events-none fixed inset-0 z-1 opacity-[0.03] mix-blend-overlay" />
      <CustomCursor />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
