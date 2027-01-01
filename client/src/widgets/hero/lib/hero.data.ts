interface HeroStat {
  label: string
  value: number
  suffix?: string
}

export const heroStats: HeroStat[] = [
  { label: 'Years of experience', value: 2, suffix: '+' },
  { label: 'Apps shipped', value: 8, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
]
