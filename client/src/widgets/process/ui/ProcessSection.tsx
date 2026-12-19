import { Container } from '@/shared/ui/Container'
import { CrossfadeBackground } from '@/shared/ui/CrossfadeBackground'
import { useScrollReveal } from '@/shared/lib/hooks/useScrollReveal'
import { panelBackgrounds } from '@/widgets/projects-showcase/lib/panelColors'
import { processSteps } from '../lib/process.data'

const BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1120&q=60'

export function ProcessSection() {
  const rootRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={rootRef} data-theme="dark" className="relative flex min-h-screen items-center overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <CrossfadeBackground images={[BACKGROUND_IMAGE]} fallbacks={panelBackgrounds} activeIndex={0} />
      </div>

      <Container>
        <p data-reveal className="text-sm uppercase tracking-[0.3em] text-text-muted">
          How I work
        </p>
        <h2 data-reveal className="mt-3 max-w-lg text-3xl font-semibold text-text sm:text-4xl">
          A straightforward process, every project.
        </h2>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {processSteps.map((step) => (
            <div key={step.number} data-reveal>
              <span className="font-mono text-sm text-accent">{step.number}</span>
              <h3 className="mt-3 text-xl font-semibold text-text">{step.title}</h3>
              <p className="mt-2 max-w-sm text-text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
