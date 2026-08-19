// Subtle flowing-line texture behind the Hero content. Pure SVG/CSS, no
// assets — adds depth without competing with the headline or the photo.
export function HeroBackdrop() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hero-line-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--color-accent-2)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M -100 ${140 + i * 110} C 250 ${40 + i * 110}, 500 ${240 + i * 110}, 850 ${100 + i * 110} S 1400 ${180 + i * 110}, 1500 ${90 + i * 110}`}
          fill="none"
          stroke="url(#hero-line-fade)"
          strokeWidth="1"
          className="animate-float-blob"
          style={{ animationDuration: `${18 + i * 4}s`, animationDelay: `${-i * 3}s` }}
        />
      ))}
    </svg>
  )
}
