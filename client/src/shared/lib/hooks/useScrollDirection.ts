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
    let ticking = false

    const update = () => {
      const currentY = window.scrollY
      const goingDown = currentY > lastY

      setState({
        scrolled: currentY > 10,
        hidden: goingDown && currentY > hideThreshold,
      })

      lastY = currentY
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [hideThreshold])

  return state
}
