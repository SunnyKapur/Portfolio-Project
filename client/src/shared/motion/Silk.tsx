import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'
import { useId } from 'react'

export function Silk() {
  const id = useId()
  const ref = usePauseOffscreen<HTMLDivElement>()
  return (
    <div ref={ref} className="silk" aria-hidden>
      <svg viewBox="0 0 600 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0.3">
            <stop stopColor="#932aff" />
            <stop offset=".33" stopColor="#ad89ff" />
            <stop offset=".58" stopColor="#6731d4" />
            <stop offset=".8" stopColor="#aaccff" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        {[0, 1].map(layer => (
          <g key={layer} fill="none" stroke={`url(#${id})`} strokeWidth=".9">
            {Array.from({ length: 52 }, (_, i) => {
              const t = i / 51
              return <path key={i} d={`M-50 ${260 - 140 * t} C130 ${-40 + 520 * t}, 390 ${530 - 220 * t}, 660 ${20 + 200 * t}`} />
            })}
          </g>
        ))}
      </svg>
    </div>
  )
}
