import { lazy, Suspense, useEffect, useState } from 'react'

const HeroScene = lazy(() => import('./HeroScene').then((mod) => ({ default: mod.HeroScene })))

// Keeps the WebGL/Three.js bundle from ever being requested on small or
// low-power screens — not just visually hidden, but never imported.
export function HeroVisual() {
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setShouldRender(query.matches && !reducedMotion)

    const onChange = (event: MediaQueryListEvent) => setShouldRender(event.matches && !reducedMotion)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  if (!shouldRender) return null

  return (
    <div className="relative hidden aspect-square w-full max-w-md md:block">
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
    </div>
  )
}
