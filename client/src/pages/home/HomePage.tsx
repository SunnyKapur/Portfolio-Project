import { lazy, Suspense } from 'react'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'

const HomeSections = lazy(() => import('./HomeSections'))

export function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<div aria-hidden className="min-h-screen bg-surface" />}>
        <HomeSections />
      </Suspense>
    </>
  )
}
