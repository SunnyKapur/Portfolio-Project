import { heroStats } from '../lib/hero.data'

export function HeroStats() {
  return (
    <dl className="@container grid max-w-xl grid-cols-3 gap-3">
      {heroStats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end gap-1.5 border-white/15 @min-[332px]:not-first:border-l @min-[332px]:not-first:pl-3 @md:not-first:pl-6">
          <dt className="text-balance text-xs leading-snug text-text-muted @md:text-sm">{stat.label}</dt>
          <dd className="font-display text-2xl font-semibold tracking-tight text-text tabular-nums @md:text-3xl">
            {stat.value}<span className="text-violet-300">{stat.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
