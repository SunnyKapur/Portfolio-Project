import { useMemo } from 'react'

interface Star {
  top: number
  left: number
  size: number
  duration: number
  delay: number
}

function makeStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() < 0.15 ? 3 : Math.random() < 0.5 ? 2 : 1,
    duration: 2.5 + Math.random() * 3.5,
    delay: Math.random() * 5,
  }))
}

// Pure CSS twinkling starfield, no canvas/video/external asset — cheap and
// guaranteed to render. Slowly drifts as a whole for a subtle parallax feel.
export function Starfield({ count = 90, className = '' }: { count?: number; className?: string }) {
  const stars = useMemo(() => makeStars(count), [count])

  return (
    <div aria-hidden className={`animate-float-blob pointer-events-none absolute inset-[-10%] ${className}`} style={{ animationDuration: '40s' }}>
      {stars.map((star, index) => (
        <span
          key={index}
          className="absolute animate-pulse rounded-full bg-white"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.size,
            height: star.size,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            boxShadow: star.size > 1 ? '0 0 4px 1px rgba(255,255,255,0.6)' : undefined,
          }}
        />
      ))}
    </div>
  )
}
