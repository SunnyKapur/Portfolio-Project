import type { ComponentPropsWithoutRef, PropsWithChildren } from 'react'
import { Container } from './Container'

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  className?: string
}

export function Section({ id, className = '', children, ...rest }: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`} {...rest}>
      <Container>{children}</Container>
    </section>
  )
}
