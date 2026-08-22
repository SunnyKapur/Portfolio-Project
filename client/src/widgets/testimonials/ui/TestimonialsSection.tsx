import { Section } from '@/shared/ui/Section'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import type { Testimonial } from '@/entities/testimonial/lib/testimonial.types'

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const rootRef = useScrollReveal<HTMLDivElement>()

  return (
    <Section data-theme="dark" className="bg-bg">
      <div ref={rootRef}>
        <p data-reveal className="text-sm uppercase tracking-[0.3em] text-text-muted">
          What people say
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.id}
              data-reveal
              className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6"
            >
              <p className="text-lg leading-relaxed text-text">"{testimonial.quote}"</p>
              <footer className="mt-6 text-sm">
                <span className="font-semibold text-text">{testimonial.name}</span>
                <span className="text-text-muted"> — {testimonial.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </Section>
  )
}
