import type { ComponentPropsWithRef } from 'react'
import { Container } from './Container'

export function Section({ className = '', children, ...rest }: ComponentPropsWithRef<'section'>) {
  return (
    <section className={`py-16 sm:py-24 ${className}`} {...rest}>
      <Container>{children}</Container>
    </section>
  )
}
