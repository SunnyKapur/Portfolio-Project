import { useLoaderData } from 'react-router-dom'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'
import { Marquee } from '@/widgets/marquee/ui/Marquee'
import { FeaturedProjects } from '@/widgets/featured-projects/ui/FeaturedProjects'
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

export function HomePage() {
  const { featuredProjects } = useLoaderData() as { featuredProjects: Project[] }

  return (
    <>
      <HeroSection />
      <div className="border-y border-border py-10">
        <Marquee items={skills.map((skill) => skill.name)} />
      </div>
      <FeaturedProjects projects={featuredProjects} />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <AboutTeaser />
    </>
  )
}

export default HomePage
