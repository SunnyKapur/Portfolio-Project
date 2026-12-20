import type { PropsWithChildren } from 'react'

interface ContainerProps {
  className?: string
}

export function Container({ className = '', children }: PropsWithChildren<ContainerProps>) {
  return <div className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`}>{children}</div>
}
