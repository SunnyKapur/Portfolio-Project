import { useEffect, useRef, useState } from 'react'

interface CrossfadeBackgroundProps {
  images: (string | undefined)[]
  fallbacks: string[]
  activeIndex: number
  showOverlay?: boolean
}

// Absolute-fill stack of layers that crossfades to `activeIndex`, with a
// slow continuous Ken Burns zoom on whichever layer is currently active.
export function CrossfadeBackground({ images, fallbacks, activeIndex, showOverlay = true }: CrossfadeBackgroundProps) {
  const backgroundRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const background = backgroundRef.current
    if (!background) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(background)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={backgroundRef} aria-hidden className="absolute inset-0 overflow-hidden">
      {images.map((image, index) => (
        <div
          key={index}
          className="absolute inset-0 overflow-hidden motion-safe:transition-opacity motion-safe:duration-500"
          style={{ opacity: index === activeIndex ? 1 : 0, background: fallbacks[index % fallbacks.length] }}
        >
          {/* Only fetch the current panel and its neighbours. Keep a gradient while loading. */}
          {image && visible && Math.abs(index - activeIndex) <= 1 && (
            <img
              alt=""
              src={image}
              decoding="async"
              fetchPriority={index === activeIndex ? "auto" : "low"}
              className={`absolute inset-0 h-full w-full object-cover ${index === activeIndex ? 'panel-zoom' : ''}`}
            />
          )}
          {showOverlay && (image ? (
            <>
              {/* A light brand tint ties the photo into the palette without flattening its own mood/drama. */}
              <div className="absolute inset-0 mix-blend-color bg-accent-deep opacity-30" />
              <div className="absolute inset-0 bg-bg/25" />
              <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/45 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-bg/40" />
          ))}
        </div>
      ))}
    </div>
  )
}
