import { Link } from 'react-router-dom'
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
        <div className="absolute inset-0 bg-bg/60" />
      </div>

      <Container>
        <p data-reveal className="text-sm font-medium text-violet-200">
          How I work
        </p>
        <h2 data-reveal className="mt-3 max-w-lg text-3xl font-semibold text-text sm:text-4xl">
          A straightforward process, every project.
        </h2>

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {processSteps.map((step) => (
            <div key={step.number} data-reveal className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-2 border-t border-white/20 pt-5">
              <span className="font-mono text-sm text-violet-300">{step.number}</span>
              <h3 className="text-xl font-semibold text-text">{step.title}</h3>
              <p className="col-start-2 max-w-sm leading-relaxed text-violet-100">{step.description}</p>
            </div>
          ))}
        </div>
        <Link to="/projects" className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-violet-200 underline-offset-4 hover:underline">
          Explore my projects <span aria-hidden>→</span>
        </Link>
      </Container>
    </section>
  )
}
