import type { PointerEvent } from 'react'

function reset({ currentTarget }: PointerEvent<HTMLDivElement>) {
  currentTarget.style.removeProperty('--tilt-x')
  currentTarget.style.removeProperty('--tilt-y')
}

export const portraitMotion = {
  onPointerMove({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) {
    if (pointerType !== 'mouse') return
    // Measure the stationary wrapper, never the tilted frame.
    const box = currentTarget.getBoundingClientRect()
    const offset = (ratio: number) => String(Math.max(0, Math.min(1, ratio)) - .5)
    currentTarget.style.setProperty('--tilt-x', offset((clientX - box.left) / box.width))
    currentTarget.style.setProperty('--tilt-y', offset((clientY - box.top) / box.height))
  },
  onPointerLeave: reset,
  onPointerCancel: reset,
}
