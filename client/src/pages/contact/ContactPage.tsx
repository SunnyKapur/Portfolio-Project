import { Section } from '@/shared/ui/Section'
import { ContactForm } from '@/features/contact-form/ui/ContactForm'
import { siteConfig } from '@/shared/config/site'

export function ContactPage() {
  return (
    <Section>
      <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Contact</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
        Let's talk about your{' '}
        <span className="text-highlight [text-shadow:0_0_20px_var(--color-highlight)]">project</span>.
      </h1>
      <p className="mt-4 max-w-lg text-text-muted">
        Fill out the form and I'll get back to you within a couple of days, or reach me directly at{' '}
        <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">
          {siteConfig.email}
        </a>{' '}
        or{' '}
        <a href={`tel:${siteConfig.phone}`} className="text-accent hover:underline">
          {siteConfig.phone}
        </a>
        .
      </p>
      <div className="mt-10">
        <ContactForm />
      </div>
    </Section>
  )
}

export default ContactPage
