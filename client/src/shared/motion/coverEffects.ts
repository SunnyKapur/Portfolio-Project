const effects = {
  'gramsabha-news-cms': 'Paper burn',
  'harishanti-medical-college': 'Ink reveal',
  'personal-twilio-dialer': 'Portal zoom',
  'live-cricket-score': 'Pond ripple',
  bidnaam: 'Glass shatter',
  'sher-tax': 'Silk wave',
} as const

export type Material = typeof effects[keyof typeof effects]

export function coverEffect(id: string): Material {
  return Object.hasOwn(effects, id) ? effects[id as keyof typeof effects] : 'Ink reveal'
}
