import type { ComponentPropsWithoutRef } from 'react'
import { Container } from './Container'

export function Section({ className = '', children, ...rest }: ComponentPropsWithoutRef<'section'>) {
  return (
    <section className={`py-16 sm:py-24 ${className}`} {...rest}>
      <Container>{children}</Container>
    </section>
  )
}
