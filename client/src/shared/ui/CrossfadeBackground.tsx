import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

interface CrossfadeBackgroundProps {
  images: (string | undefined)[]
  fallbacks: string[]
  activeIndex: number
  className?: string
}

// Absolute-fill stack of layers that crossfades to `activeIndex`, with a
// slow continuous Ken Burns zoom on whichever layer is currently active.
export function CrossfadeBackground({ images, fallbacks, activeIndex, className = '' }: CrossfadeBackgroundProps) {
  const outerRefs = useRef<(HTMLDivElement | null)[]>([])
  const innerRefs = useRef<(HTMLDivElement | null)[]>([])
  const kenBurnsTween = useRef<gsap.core.Tween | null>(null)

  useLayoutEffect(() => {
    outerRefs.current.forEach((el, index) => {
      if (!el) return
      gsap.to(el, { opacity: index === activeIndex ? 1 : 0, duration: 0.6, ease: 'power2.out' })
    })

    kenBurnsTween.current?.kill()
    const activeInner = innerRefs.current[activeIndex]
    if (activeInner) {
      gsap.set(activeInner, { scale: 1 })
      kenBurnsTween.current = gsap.to(activeInner, {
        scale: 1.12,
        duration: 8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }

    return () => {
      kenBurnsTween.current?.kill()
    }
  }, [activeIndex])

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {images.map((image, index) => (
        <div
          key={index}
          ref={(el) => {
            outerRefs.current[index] = el
          }}
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: index === 0 ? 1 : 0 }}
        >
          <div
            ref={(el) => {
              innerRefs.current[index] = el
            }}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{ background: image ? `url(${image}) center / cover` : fallbacks[index % fallbacks.length] }}
          />
          {image ? (
            <>
              {/* A light brand tint ties the photo into the palette without flattening its own mood/drama. */}
              <div className="absolute inset-0 mix-blend-color opacity-30" style={{ background: 'var(--gradient-primary)' }} />
              <div className="absolute inset-0 bg-bg/25" />
              <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/45 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-bg/40" />
          )}
        </div>
      ))}
    </div>
  )
}
