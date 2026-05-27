'use client'
import { useEffect, useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { SKILLS } from '@/data/portfolio'

function SkillNode({ skill, index }: { skill: string; index: number }) {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setPulse(true); setTimeout(() => setPulse(false), 500)
    }, 1800 + index * 350 + Math.random() * 800)
    return () => clearInterval(id)
  }, [index])

  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5 rounded-lg border transition-all duration-300"
      style={{
        background: 'rgba(0,255,200,0.03)',
        borderColor: pulse ? 'rgba(0,255,200,0.55)' : 'rgba(0,255,200,0.12)',
        boxShadow: pulse ? '0 0 14px rgba(0,255,200,0.12)' : 'none',
      }}
    >
      <div
        className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300"
        style={{
          background: '#00ffcc',
          boxShadow: pulse ? '0 0 10px #00ffcc' : '0 0 4px rgba(0,255,200,0.4)',
        }}
      />
      <span className="font-mono text-[11px] tracking-[0.5px] text-neural/70">{skill}</span>
    </div>
  )
}

export default function SkillsSection() {
  const { ref, visible } = useReveal()

  return (
    <section id="skills" ref={ref as React.Ref<HTMLElement>} className={`section-reveal px-[8vw] py-24 max-w-[1100px] mx-auto ${visible ? 'visible' : ''}`}>
      <div className="font-orb text-[10px] text-neural/40 tracking-[3px] mb-10">03 / SKILLS — LIVE NEURAL NODES</div>

      {SKILLS.map(cat => (
        <div key={cat.category} className="mb-10">
          <div className="font-orb text-[9px] tracking-[2px] text-neural/30 mb-4">{cat.category}</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {cat.items.map((s, i) => <SkillNode key={s} skill={s} index={i} />)}
          </div>
        </div>
      ))}
    </section>
  )
}
