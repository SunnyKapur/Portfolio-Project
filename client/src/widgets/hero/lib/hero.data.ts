export interface HeroStat {
  label: string
  value: number
  suffix?: string
}

export const heroStats: HeroStat[] = [
  { label: 'Years building', value: 3, suffix: '+' },
  { label: 'Projects shipped', value: 20, suffix: '+' },
  { label: 'Technologies', value: 15, suffix: '+' },
]
