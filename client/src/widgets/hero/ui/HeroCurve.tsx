// A curved divider capping the bottom of the Hero, instead of a hard
// straight edge into the section below — filled with the surface tone
// (same elevation language as cards/header) plus a thin gradient glint
// tracing the curve itself.
export function HeroCurve() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 md:h-32"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="hero-curve-glint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0" />
          <stop offset="35%" stopColor="var(--color-accent)" stopOpacity="0.9" />
          <stop offset="65%" stopColor="var(--color-accent-2)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--color-accent-3)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,150 C300,60 900,180 1440,70 L1440,200 L0,200 Z" fill="var(--color-page-surface)" />
      <path
        d="M0,150 C300,60 900,180 1440,70"
        fill="none"
        stroke="url(#hero-curve-glint)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
