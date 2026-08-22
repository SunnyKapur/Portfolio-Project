import { useLoaderData } from 'react-router-dom'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'
import { Marquee } from '@/widgets/marquee/ui/Marquee'
import { FeaturedProjects } from '@/widgets/featured-projects/ui/FeaturedProjects'
import { ConvergenceSection } from '@/widgets/convergence/ui/ConvergenceSection'
import { ProcessSection } from '@/widgets/process/ui/ProcessSection'
import { TestimonialsSection } from '@/widgets/testimonials/ui/TestimonialsSection'
import { AboutTeaser } from '@/widgets/about-teaser/ui/AboutTeaser'
import { getProjects } from '@/entities/project/api/projects.api'
import { skills } from '@/entities/skill/api/skills.data'
import { testimonials } from '@/entities/testimonial/api/testimonials.data'
import type { Project } from '@/entities/project/lib/project.types'

export async function homeLoader() {
  const projects = await getProjects()
  return { featuredProjects: projects }
}

// Computed once at module scope (not per-render) so the array references
// passed to Marquee stay stable — Marquee restarts its scroll position
// whenever its `items` reference changes, so a fresh array on every render
// would visibly reset it.
const frontendSkills = skills.filter((skill) => skill.category === 'Frontend').map((skill) => skill.name)
const otherSkills = skills.filter((skill) => skill.category !== 'Frontend').map((skill) => skill.name)

export function HomePage() {
  const { featuredProjects } = useLoaderData() as { featuredProjects: Project[] }

  return (
    <>
      <HeroSection />
      <div className="flex flex-col gap-4 border-y border-border py-10">
        <Marquee items={frontendSkills} direction="left" />
        <Marquee items={otherSkills} direction="right" speed={32} />
      </div>
      <FeaturedProjects projects={featuredProjects} />
      <ConvergenceSection />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <AboutTeaser />
    </>
  )
}

export default HomePage
