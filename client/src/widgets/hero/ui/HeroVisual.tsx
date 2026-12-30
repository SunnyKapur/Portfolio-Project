import { useRef } from 'react'
import gsap from 'gsap'
import { Avatar } from '@/shared/ui/Avatar'

export function HeroVisual() {
  const photoRef = useRef<HTMLDivElement>(null)
  const tilt = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const photo = photoRef.current
    if (!photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    tilt.current ??= {
      x: gsap.quickTo(photo, 'rotateY', { duration: 0.6, ease: 'power3.out' }),
      y: gsap.quickTo(photo, 'rotateX', { duration: 0.6, ease: 'power3.out' }),
    }
    const rect = event.currentTarget.getBoundingClientRect()
    tilt.current.x(((event.clientX - rect.left) / rect.width - 0.5) * 12)
    tilt.current.y(((event.clientY - rect.top) / rect.height - 0.5) * -12)
  }

  function handleMouseLeave() {
    tilt.current?.x(0)
    tilt.current?.y(0)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="mx-auto aspect-square w-full max-w-[21rem] perspective-[900px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[26rem]"
    >
      <div
        ref={photoRef}
        className="size-full rounded-3xl bg-linear-to-br from-sky-300 via-violet-200/25 to-violet-400 p-0.5 shadow-[0_0_48px_#7c3aed38]"
      >
        <Avatar fetchPriority="high" className="size-full rounded-[calc(1.5rem-2px)] object-cover" />
      </div>
    </div>
  )
}
