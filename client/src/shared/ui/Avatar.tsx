import type { ComponentProps } from 'react'
import { siteConfig } from '@/shared/config/site'

export function Avatar(props: Pick<ComponentProps<'img'>, 'className' | 'alt' | 'fetchPriority' | 'loading'>) {
  return (
    <picture>
      <source type="image/avif" srcSet={siteConfig.avatarAvif} />
      <img src={siteConfig.avatarUrl} alt={siteConfig.name} width={800} height={800} {...props} />
    </picture>
  )
}

export function AvatarThumbnail({ className, alt = siteConfig.name }: { className: string; alt?: string }) {
  return (
    <span className={`block shrink-0 overflow-clip rounded-full ${className}`}>
      <Avatar loading="lazy" alt={alt} className="size-full origin-[63%_9%] scale-[1.72] object-cover" />
    </span>
  )
}
