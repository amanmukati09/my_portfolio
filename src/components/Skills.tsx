'use client'
import { useEffect, useState } from 'react'
import { SKILLS } from '@/lib/data'

function SkillNode({ skill, index }: { skill: string; index: number }) {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setPulse(true)
      setTimeout(() => setPulse(false), 500)
    }, 1800 + index * 333)
    return () => clearInterval(id)
  }, [index])

  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 cursor-default"
      style={{
        background: 'rgba(0,255,200,0.03)',
        border: `1px solid rgba(0,255,200,${pulse ? 0.55 : 0.1})`,
        boxShadow: pulse ? '0 0 14px rgba(0,255,200,0.12)' : 'none',
      }}
      data-hover
    >
      <div
        className="w-2 h-2 rounded-full shrink-0 transition-all duration-300"
        style={{
          background: '#00ffcc',
          boxShadow: pulse ? '0 0 10px #00ffcc, 0 0 20px #00ffcc66' : '0 0 4px #00ffcc55',
        }}
      />
      <span className="font-mono text-[11px] text-neural/80 tracking-wide">{skill}</span>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 px-[8vw] py-20">
      <div className="max-w-6xl mx-auto">
        <p className="font-hud text-[11px] text-neural/50 tracking-[3px] mb-3">SKILLS / LIVE NEURAL NODES</p>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-14">
          Capabilities
        </h2>

        <div className="space-y-10">
          {SKILLS.map((group, gi) => (
            <div key={group.category}>
              <div className="font-hud text-[10px] tracking-[3px] text-neural/40 mb-4 flex items-center gap-3">
                <span>{group.category}</span>
                <div className="flex-1 h-px bg-neural/10" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {group.items.map((s, i) => (
                  <SkillNode key={s} skill={s} index={gi * 10 + i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
