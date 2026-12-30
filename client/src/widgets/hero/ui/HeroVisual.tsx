import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Avatar } from '@/shared/ui/Avatar'

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const photo = photoRef.current
    const glow = glowRef.current
    if (!wrap || !photo || !glow) return

    const media = gsap.matchMedia()
    media.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const rotateY = gsap.quickTo(photo, 'rotationY', { duration: 0.6, ease: 'power3.out' })
      const rotateX = gsap.quickTo(photo, 'rotationX', { duration: 0.6, ease: 'power3.out' })
      const glowX = gsap.quickTo(glow, 'x', { duration: 0.35, ease: 'power3.out' })
      const glowY = gsap.quickTo(glow, 'y', { duration: 0.35, ease: 'power3.out' })

      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        // Measure the stationary wrapper so the tilt never feeds back into the cursor position.
        const rect = wrap.getBoundingClientRect()
        const x = event.clientX - rect.left - rect.width / 2
        const y = event.clientY - rect.top - rect.height / 2
        rotateY((x / rect.width) * 16)
        rotateX((y / rect.height) * -16)
        glowX(x)
        glowY(y)
      }
      const reset = () => {
        rotateY(0)
        rotateX(0)
      }

      wrap.addEventListener('pointermove', move)
      wrap.addEventListener('pointerleave', reset)
      return () => {
        wrap.removeEventListener('pointermove', move)
        wrap.removeEventListener('pointerleave', reset)
      }
    })
    return () => media.revert()
  }, [])

  return (
    <div
      ref={wrapRef}
      className="group relative mx-auto aspect-square w-full max-w-[21rem] perspective-[900px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[26rem]"
    >
      <div className="portrait-orbit" aria-hidden><i /><i /></div>
      <div
        ref={photoRef}
        className="size-full rounded-3xl bg-linear-to-br from-sky-300 via-violet-200/25 to-violet-400 p-0.5 shadow-[0_0_48px_#7c3aed38] motion-safe:transition-shadow motion-safe:duration-500 motion-safe:group-hover:shadow-[0_0_50px_10px_rgba(196,181,253,0.24)]"
      >
        <div className="relative isolate size-full overflow-hidden rounded-[calc(1.5rem-2px)]">
          <Avatar
            fetchPriority="high"
            className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-105"
          />
          <div
            ref={glowRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.5),transparent_55%)] opacity-0 mix-blend-overlay motion-safe:transition-opacity motion-safe:duration-500 motion-safe:group-hover:opacity-100"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-1000 motion-safe:ease-out motion-safe:group-hover:translate-x-[325%] motion-safe:group-hover:opacity-100"
          />
        </div>
      </div>
    </div>
  )
}
