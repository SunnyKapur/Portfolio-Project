import { useEffect, useState } from 'react'
import gsap from 'gsap'

// Load the pinning plugin only for the desktop project track.
export function useScrollTrigger() {
  const [state, setState] = useState<'idle' | 'ready' | 'failed'>('idle')
  useEffect(() => {
    let cancelled = false
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      setState('ready')
    }).catch(() => {
      // The project row falls back to native horizontal scrolling.
      if (!cancelled) setState('failed')
    })
    return () => { cancelled = true }
  }, [])
  return state
}
