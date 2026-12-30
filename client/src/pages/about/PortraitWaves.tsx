// Two fans of light pass behind the photograph. Each strand follows a
// slightly different curve so the strands cross as the fans open.
const strands = Array.from({ length: 27 }, (_, i) => {
  const t = i / 26
  return `M0 ${410 - 200*t} C135 ${420 - 360*t} 140 ${-80 + 380*t} 312 ${140 + 100*t}
    S610 ${370 - 360*t} 800 ${40 + 180*t}`
})

export function PortraitWaves() {
  return (
    <svg className="portrait-waves" viewBox="0 0 800 600" aria-hidden="true">
      <defs>
        <linearGradient id="bio-spectrum">
          <stop stopColor="#51ecff" stopOpacity="0" />
          <stop offset=".2" stopColor="#70dcff" />
          <stop offset=".5" stopColor="#907aff" />
          <stop offset=".8" stopColor="#df8fff" />
          <stop offset="1" stopColor="#f980fa" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[false, true].map(bottom => (
        <g key={String(bottom)} transform={bottom ? 'translate(0 600) scale(1 -1)' : undefined}>
          <g className="wave-fan" stroke="url(#bio-spectrum)" fill="none">
            {strands.map((d, i) => <path key={i} d={d} strokeOpacity={.16 + .28 * i / strands.length} />)}
            <path className="wave-pulse" d={strands[18]} pathLength="100" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      ))}
    </svg>
  )
}
