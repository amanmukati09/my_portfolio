'use client'
import { useReveal } from '@/hooks/useReveal'
import { PROJECTS } from '@/data/portfolio'
import ProjectCard from './ProjectCard'

export default function ProjectsSection() {
  const { ref, visible } = useReveal()

  return (
    <section id="projects" ref={ref as React.Ref<HTMLElement>} className={`section-reveal px-[8vw] py-24 ${visible ? 'visible' : ''}`}>
      <div className="font-orb text-[10px] text-neural/40 tracking-[3px] mb-10">02 / PROJECTS — ACTIVE</div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5 max-w-[1100px] mx-auto">
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} delay={i * 80} />)}
      </div>
    </section>
  )
}
