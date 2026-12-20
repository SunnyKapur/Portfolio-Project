import type { ComponentProps } from 'react'
import { siteConfig } from '@/shared/config/site'

export function Avatar(props: Pick<ComponentProps<'img'>, 'className' | 'style' | 'fetchPriority' | 'loading'>) {
  return (
    <picture>
      <source type="image/avif" srcSet={siteConfig.avatarAvif} />
      <img src={siteConfig.avatarUrl} alt={siteConfig.name} width={800} height={800} {...props} />
    </picture>
  )
}
