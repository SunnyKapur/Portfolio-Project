import type { ElementType, PropsWithChildren } from 'react'

interface ContainerProps {
  as?: ElementType
  className?: string
}

export function Container({ as: Tag = 'div', className = '', children }: PropsWithChildren<ContainerProps>) {
  return <Tag className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`}>{children}</Tag>
}
