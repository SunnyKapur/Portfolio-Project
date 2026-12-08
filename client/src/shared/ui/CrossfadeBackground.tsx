import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'

interface CrossfadeBackgroundProps {
  images: (string | undefined)[]
  fallbacks: string[]
  activeIndex: number
  className?: string
}

// Absolute-fill stack of layers that crossfades to `activeIndex`, with a
// slow continuous Ken Burns zoom on whichever layer is currently active.
export function CrossfadeBackground({ images, fallbacks, activeIndex, className = '' }: CrossfadeBackgroundProps) {
  const backgroundRef = useRef<HTMLDivElement>(null)
  const outerRefs = useRef<(HTMLDivElement | null)[]>([])
  const innerRefs = useRef<(HTMLDivElement | null)[]>([])
  const [loadImages, setLoadImages] = useState(false)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const background = backgroundRef.current
    if (!background) return

    // Keep offscreen full-size images out of the initial page load.
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setLoadImages(true)
        observer.disconnect()
      }
    })
    observer.observe(background)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const fades = outerRefs.current.map((layer, index) =>
      layer && gsap.to(layer, {
        opacity: index === activeIndex ? 1 : 0,
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: 'power2.out',
      }),
    )
    const activeInner = innerRefs.current[activeIndex]
    const zoom = activeInner && !prefersReducedMotion
      ? gsap.fromTo(activeInner, { scale: 1 }, {
        scale: 1.12,
        duration: 8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      : null
    if (activeInner && prefersReducedMotion) gsap.set(activeInner, { scale: 1 })

    return () => {
      fades.forEach((fade) => fade?.kill())
      zoom?.kill()
    }
  }, [activeIndex, prefersReducedMotion])

  return (
    <div ref={backgroundRef} aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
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
            className={`absolute inset-0 bg-cover bg-center ${index === activeIndex && !prefersReducedMotion ? 'will-change-transform' : ''}`}
            style={{ background: image && loadImages ? `url(${image}) center / cover` : fallbacks[index % fallbacks.length] }}
          />
          {image ? (
            <>
              {/* A light brand tint ties the photo into the palette without flattening its own mood/drama. */}
              <div className="absolute inset-0 mix-blend-color bg-accent-deep opacity-30" />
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
