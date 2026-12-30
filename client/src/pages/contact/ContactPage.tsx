import { AppProviders } from '@/app/providers/AppProviders'
import { Section } from '@/shared/ui/Section'
import { ContactForm } from '@/features/contact-form/ui/ContactForm'
import { siteConfig } from '@/shared/config/site'

export function ContactPage() {
  return (
    <Section>
      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div data-theme="dark" className="min-w-0 rounded-3xl border border-border bg-[radial-gradient(ellipse_at_top_right,#291654,transparent_62%)] bg-bg p-6 text-text max-[350px]:px-4 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-300">Contact</p>
          <h1 className="mt-5 max-w-[12ch] text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] max-[350px]:text-[2rem] sm:text-5xl">
            Let's talk about your project.
          </h1>
          <p className="mt-5 max-w-sm text-pretty leading-relaxed text-text-muted">
            Tell me what you’re building. I’ll get back to you within a couple of days.
          </p>
          <address className="mt-9 space-y-4 border-t border-white/15 pt-6 not-italic">
            <div>
              <p className="text-xs font-medium text-text-muted">Email</p>
              <a href={`mailto:${siteConfig.email}`} className="mt-1 inline-block [overflow-wrap:anywhere] text-sm font-medium text-text underline-offset-4 hover:underline">
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-medium text-text-muted">Phone</p>
              <a href={`tel:${siteConfig.phone}`} className="mt-1 inline-block text-sm font-medium text-text underline-offset-4 hover:underline">
                {siteConfig.phone}
              </a>
            </div>
          </address>
        </div>
        <div className="min-w-0 rounded-3xl border border-border bg-bg-elevated p-6 shadow-(--shadow-soft) max-[350px]:px-4 sm:p-10">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-text">Send a message</h2>
          <AppProviders>
            <ContactForm />
          </AppProviders>
        </div>
      </div>
    </Section>
  )
}
