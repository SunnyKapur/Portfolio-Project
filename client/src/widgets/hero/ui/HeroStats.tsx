import { heroStats } from '../lib/hero.data'

export function HeroStats() {
  return (
    <dl className="grid max-w-xl grid-cols-3 gap-3 sm:gap-6">
      {heroStats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end gap-1.5">
          <dt className="text-xs leading-snug text-text-muted sm:text-sm">{stat.label}</dt>
          <dd className="font-display text-2xl font-bold tracking-tight text-text tabular-nums sm:text-3xl">
            {stat.value}{stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  )
}
