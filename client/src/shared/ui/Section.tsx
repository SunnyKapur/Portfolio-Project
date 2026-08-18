import type { PropsWithChildren } from 'react'
import { Container } from './Container'

interface SectionProps {
  id?: string
  className?: string
}

export function Section({ id, className = '', children }: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className={`py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
