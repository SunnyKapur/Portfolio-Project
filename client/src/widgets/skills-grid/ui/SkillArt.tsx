import { useId } from 'react'
import type { SkillCategory } from '@/entities/skill/api/skills.data'

// Small inline illustrations share the card's palette and need no image downloads.
export function SkillArt({ category }: { category: SkillCategory }) {
  const id = useId()
  const surface = `url(#${id})`
  const paper = `url(#${id}-paper)`
  let illustration
  switch (category) {
    case 'Languages':
      illustration = (
        <g transform="rotate(-8 64 48)">
          <rect x="30" y="21" width="83" height="61" rx="9" fill="currentColor" opacity=".24"/>
          <rect x="20" y="12" width="83" height="61" rx="9" fill={surface}/>
          <path d="M20 29H103" stroke="white" opacity=".42"/>
          <path d="M31 21h.1m7 0h.1m7 0h.1" stroke="white" strokeWidth="3.5"/>
          <path d="m48 42-10 8 10 8m28-16 10 8-10 8M66 37l-9 26" stroke="white" strokeWidth="4"/>
        </g>
      )
      break
    case 'Mobile':
      illustration = (
        <g transform="rotate(14 64 48)">
          <rect x="40" y="5" width="48" height="85" rx="10" fill="currentColor"/>
          <rect x="43" y="7" width="46" height="80" rx="9" fill={paper} stroke="currentColor"/>
          <path d="M60 13h12M60 82h12" stroke="currentColor" strokeWidth="3"/>
          <rect x="49" y="22" width="34" height="22" rx="5" fill={surface}/>
          <path d="M54 39l7-7 6 4 10-9" stroke="white" strokeWidth="2"/>
          <path d="M51 51h28M51 58h15" stroke="currentColor" strokeWidth="3" opacity=".55"/>
          <rect x="60" y="63" width="41" height="14" rx="7" fill={surface}/>
          <path d="M68 70h.1m6 0h18" stroke="white" strokeWidth="2.5"/>
        </g>
      )
      break
    case 'Databases':
      illustration = [2,1,0].map(i => (
        <g key={i} transform={`translate(0 ${i*21})`}>
          <path d="M30 20v14a34 10 0 0 0 68 0V20" fill={surface} stroke="white"/>
          <ellipse cx="64" cy="20" rx="34" ry="10" fill={paper} stroke="white"/>
          <path d="M83 35h.1m6-2h.1" stroke="white" strokeWidth="3"/>
        </g>
      ))
      break
    case 'Cloud & DevOps':
      illustration = <>
        <path d="M63 50v27M40 50v13H22v9m64-22v13h19v9" stroke="currentColor" strokeWidth="2"/>
        {[22,63,105].map(x=><rect key={x} x={x-6} y="71" width="12" height="12" rx="3" fill={paper} stroke="currentColor" strokeWidth="2"/>)}
        <path d="M35 56a16 16 0 1 1 4-32 25 25 0 0 1 47 5 14 14 0 1 1 4 27Z" fill={surface}/>
        <path d="M63 46V23m-9 9 9-9 9 9" stroke="white" strokeWidth="4"/>
      </>
      break
    case 'Architecture & AI':
      illustration = <>
        {[32,16,0].map(y=><g key={y} transform={`translate(0 ${y})`}>
          <path d="M20 30v7l44 22 44-22v-7" fill="currentColor"/>
          <path d="M20 30 64 9l44 21-44 22Z" fill={surface} stroke="white"/>
        </g>)}
        <path d="M64 17q1 11 20 13-19 2-20 13-2-11-20-13 18-2 20-13" fill="white"/>
      </>
      break
    case 'Tools':
      illustration = <>
        <rect x="39" y="11" width="71" height="52" rx="9" fill={paper} stroke="currentColor" transform="rotate(9 75 37)"/>
        <g transform="rotate(-6 57 54)">
          <rect x="15" y="24" width="83" height="56" rx="9" fill={surface}/>
          <path d="m30 42 11 10-11 10m20 1h16" stroke="white" strokeWidth="4"/>
        </g>
        <circle cx="94" cy="65" r="17" fill={paper} stroke="white" strokeWidth="2"/>
        <path d="m86 65 6 6 10-12" stroke="currentColor" strokeWidth="3.5"/>
      </>
      break
    default: return null
  }
  return (
    <svg className="skill-art" aria-hidden viewBox="0 0 128 96" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor="var(--tint)" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <linearGradient id={id+'-paper'} x2="1" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="var(--tint)" />
        </linearGradient>
      </defs>
      {illustration}
    </svg>
  )
}
