import { Link } from 'react-router-dom'
import { Section } from '@/shared/ui/Section'

export function NotFoundPage() {
  return (
    <Section>
      <h1 className="text-4xl font-semibold">404</h1>
      <p className="mt-2 text-[var(--color-text-muted)]">This page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block text-[var(--color-accent)] hover:underline">
        Back home
      </Link>
    </Section>
  )
}

export default NotFoundPage
