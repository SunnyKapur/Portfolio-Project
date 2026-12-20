import { lazy, Suspense, useEffect, useState } from 'react'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'

const HomeSections = lazy(() => import('./HomeSections'))

export function HomePage() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // Give the hero a frame before starting scroll animations below it.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setReady(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  return (
    <>
      <HeroSection />
      <Suspense fallback={<div aria-hidden className="min-h-screen bg-surface" />}>
        {ready && <HomeSections />}
      </Suspense>
    </>
  )
}
