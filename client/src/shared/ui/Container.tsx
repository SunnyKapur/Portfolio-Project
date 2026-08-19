import { createElement, type ElementType, type PropsWithChildren } from 'react'

interface ContainerProps {
  as?: ElementType
  className?: string
}

export function Container({ as = 'div', className = '', children }: PropsWithChildren<ContainerProps>) {
  return createElement(as, { className: `mx-auto w-full max-w-6xl px-6 md:px-10 ${className}` }, children)
}
