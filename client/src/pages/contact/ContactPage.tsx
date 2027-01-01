import { useState } from 'react'
import { AppProviders } from '@/app/providers/AppProviders'
import { Section } from '@/shared/ui/Section'
import { ContactForm } from '@/features/contact-form/ui/ContactForm'
import { siteConfig } from '@/shared/config/site'
import { Silk } from '@/shared/motion/Silk'
import { followLight } from '@/shared/motion/followLight'
import { ParticleWord } from '@/widgets/hero/ui/ParticleWord'
import { Starfield } from '@/shared/ui/Starfield'
import { usePauseOffscreen } from '@/shared/lib/hooks/usePauseOffscreen'

export function ContactPage() {
  const scene = usePauseOffscreen<HTMLElement>()
  const [copyStatus, setCopyStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Select the address above to copy it manually.')
    }
  }
  return (
    <Section ref={scene} onPointerMove={followLight} data-theme="dark" className="inner-scene signal-scene">
      <Silk />
      <Starfield />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <p className="scene-label">Contact</p>
          <h1 className="scene-title">
            Get in<br /><ParticleWord>touch.</ParticleWord>
          </h1>
          <p className="mt-5 max-w-sm text-pretty leading-relaxed text-text-muted">
            Share a project brief, a link to your app or a role you’re hiring for. I’ll reply within a couple of days.
          </p>
          <svg className="flight" viewBox="0 0 460 114" aria-hidden>
            <path d="M2 83 C91 116 220 47 173 20 C124 -7 104 89 221 91 Q300 98 390 38" fill="none" stroke="#c4b5fd" strokeDasharray="5 7" strokeWidth="1.6" />
            <g transform="translate(379 5)">
              <path d="M0 28 61 0 40 55 26 36 14 47 15 33Z" fill="#a78bfa" />
              <path d="M0 28 61 0 15 33Z" fill="#f4edff" />
              <path d="M14 47 61 0 21 34Z" fill="#6145bc" />
              <path d="M21 34 61 0 40 55Z" fill="#d8ceff" />
            </g>
          </svg>
          <address className="not-italic">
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
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-violet-200">
            <button type="button" className="cursor-pointer underline-offset-4 hover:underline" onClick={copyEmail}>
              Copy email
            </button>
            <a href={siteConfig.socials.github}>GitHub ↗</a>
            <a href={siteConfig.socials.linkedin}>LinkedIn ↗</a>
          </div>
          <p role="status" className="mt-2 min-h-5 text-sm text-violet-100">{copyStatus}</p>
        </div>
        <div className="signal-form min-w-0 rounded-3xl p-6 max-[350px]:px-4 sm:p-10">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-text">Send a message</h2>
          <AppProviders>
            <ContactForm />
          </AppProviders>
        </div>
      </div>
    </Section>
  )
}
