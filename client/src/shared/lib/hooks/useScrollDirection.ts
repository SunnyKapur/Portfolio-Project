import { useEffect, useState } from 'react'

interface ScrollState {
  scrolled: boolean
  hidden: boolean
}

// scrolled: past a small threshold (for background/blur styling)
// hidden: scrolling down past the header's own height (for hide-on-scroll)
export function useScrollDirection(hideThreshold = 120) {
  const [state, setState] = useState<ScrollState>({ scrolled: false, hidden: false })

  useEffect(() => {
    let lastY = window.scrollY
    let lastState: ScrollState | undefined
    let frame: number | undefined

    const update = () => {
      frame = undefined
      const currentY = window.scrollY
      const next = {
        scrolled: currentY > 10,
        hidden: currentY > lastY && currentY > hideThreshold,
      }
      lastY = currentY

      if (next.scrolled !== lastState?.scrolled || next.hidden !== lastState?.hidden) {
        lastState = next
        setState(next)
      }
    }

    const onScroll = () => {
      frame ??= requestAnimationFrame(update)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [hideThreshold])

  return state
}
