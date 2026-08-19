export interface HeroStat {
  label: string
  value: number
  suffix?: string
}

export const heroStats: HeroStat[] = [
  { label: 'Years experience', value: 1.5, suffix: '+' },
  { label: 'Production apps shipped', value: 8, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
]
