import { projects } from '@/entities/project/api/projects.data'
import { Marquee } from '@/widgets/marquee/ui/Marquee'
import { FeaturedProjects } from '@/widgets/featured-projects/ui/FeaturedProjects'
import { ConvergenceSection } from '@/widgets/convergence/ui/ConvergenceSection'
import { ProcessSection } from '@/widgets/process/ui/ProcessSection'
import { AboutTeaser } from '@/widgets/about-teaser/ui/AboutTeaser'
import { ProjectPortal } from './ProjectPortal'
import { ParticlePlay } from './ParticlePlay'
import './experiments.css'
import type { SkillName } from '@/entities/skill/api/skills.data'

// Computed once at module scope (not per-render) so the array references
// passed to Marquee stay stable — Marquee restarts its scroll position
// whenever its `items` reference changes, so a fresh array on every render
// would visibly reset it.
const frontendSkills: SkillName[] = [
  'React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Flutter', 'Dart',
]
const otherSkills: SkillName[] = [
  'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Jest', 'Supertest', 'AWS', 'Docker', 'GitHub Actions', 'Vercel',
]

export default function HomeSections() {
  return (
    <>
      <div className="flex flex-col gap-4 border-b border-border bg-surface py-8 sm:py-10">
        <Marquee items={frontendSkills} direction="left" />
        <Marquee items={otherSkills} direction="right" speed={32} />
      </div>
      <FeaturedProjects projects={projects} />
      <div className="home-lower">
        <ConvergenceSection />
        <ProjectPortal />
        <ProcessSection />
        <ParticlePlay />
        <AboutTeaser />
      </div>
    </>
  )
}
