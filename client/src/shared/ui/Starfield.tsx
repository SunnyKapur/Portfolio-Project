import { useMemo } from 'react'

interface WarpStar {
  angle: number
  distance: number
  size: number
  duration: number
  delay: number
}

function makeStars(count: number): WarpStar[] {
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2
    const distance = 40 + Math.random() * 55 // vw, how far out each star travels
    return {
      angle,
      distance,
      size: Math.random() < 0.15 ? 3 : Math.random() < 0.5 ? 2 : 1,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 7,
    }
  })
}

// A "warp" starfield: stars streak outward from the center and fade, on a
// loop — pure CSS (per-star translate computed once in JS, not relying on
// newer CSS trig functions for broader browser support), no canvas/video.
export function Starfield({ count = 90, className = '' }: { count?: number; className?: string }) {
  const stars = useMemo(() => makeStars(count), [count])
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute left-1/2 top-1/2">
        {stars.map((star, index) => {
          const dx = Math.cos(star.angle) * star.distance
          const dy = Math.sin(star.angle) * star.distance
          return (
            <span
              key={index}
              className={`absolute rounded-full bg-white ${prefersReducedMotion ? 'opacity-40' : 'animate-warp-star'}`}
              style={
                prefersReducedMotion
                  ? { width: star.size, height: star.size, transform: `translate(${dx * 0.3}vw, ${dy * 0.3}vw)` }
                  : ({
                      width: star.size,
                      height: star.size,
                      '--dx': `${dx}vw`,
                      '--dy': `${dy}vw`,
                      animationDuration: `${star.duration}s`,
                      animationDelay: `${star.delay}s`,
                      boxShadow: star.size > 1 ? '0 0 4px 1px rgba(255,255,255,0.6)' : undefined,
                    } as React.CSSProperties)
              }
            />
          )
        })}
      </div>
    </div>
  )
}
