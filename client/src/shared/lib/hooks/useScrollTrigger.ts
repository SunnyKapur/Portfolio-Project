import { useEffect, useState } from 'react'
import gsap from 'gsap'

// Mobile visitors only need ScrollTrigger as they approach the hand animation.
export function useScrollTrigger(enabled: boolean) {
  const [state, setState] = useState<'idle' | 'ready' | 'failed'>('idle')
  useEffect(() => {
    if (!enabled || state !== 'idle') return
    let cancelled = false
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      setState('ready')
    }).catch(() => {
      // Keep native horizontal scrolling and the static hand composition usable.
      if (!cancelled) setState('failed')
    })
    return () => { cancelled = true }
  }, [enabled, state])
  return state
}
