import type { PointerEvent } from 'react'

// Move a local CSS highlight without re-rendering the page on pointer movement.
export function followLight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = event.currentTarget
  const box = target.getBoundingClientRect()
  target.style.setProperty('--light-x', (event.clientX - box.left) + 'px')
  target.style.setProperty('--light-y', (event.clientY - box.top) + 'px')
}
