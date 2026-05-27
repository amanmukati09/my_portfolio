'use client'
import { useRef, useState } from 'react'

interface Project {
  id: string; icon: string; tag: string; title: string
  desc: string; stack: string[]; status: string; statusColor: string; link: string
}

export default function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [shine, setShine] = useState({ x: 50, y: 50 })

  const onMove = (e: React.MouseEvent) => {
    const rect = cardRef.current!.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setTilt({ x: ((e.clientY - cy) / rect.height) * -16, y: ((e.clientX - cx) / rect.width) * 16 })
    setShine({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 })
  }

  const onLeave = () => { setHovered(false); setTilt({ x: 0, y: 0 }) }

  return (
    <div ref={cardRef} onMouseMove={onMove} onMouseEnter={() => setHovered(true)} onMouseLeave={onLeave} data-hover style={{ perspective: 900 }}>
      <div
        className="holo-card rounded-2xl p-7 relative overflow-hidden"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.03 : 1})`,
          transition: hovered ? 'transform 0.06s ease' : 'transform 0.7s cubic-bezier(0.23,1,0.32,1)',
          background: 'linear-gradient(135deg, rgba(0,255,200,0.04) 0%, rgba(0,60,45,0.1) 100%)',
          border: `1px solid rgba(0,255,200,${hovered ? 0.35 : 0.15})`,
          boxShadow: hovered ? '0 0 40px rgba(0,255,200,0.12), inset 0 0 20px rgba(0,255,200,0.04)' : '0 4px 24px rgba(0,0,0,0.4)',
          animationDelay: `${delay}ms`,
        }}
      >
        {/* holographic shimmer */}
        {hovered && (
          <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{
            background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(0,255,200,0.1) 0%, transparent 60%)`,
          }} />
        )}

        {/* status badge */}
        <div className="absolute top-5 right-5 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: project.statusColor }} />
          <span className="font-orb text-[8px] tracking-[1.5px]" style={{ color: project.statusColor }}>
            {project.status}
          </span>
        </div>

        <div className="text-3xl mb-4">{project.icon}</div>
        <div className="font-orb text-[9px] tracking-[2px] text-neural/60 mb-2 uppercase">{project.tag}</div>
        <h3 className="font-display font-bold text-white mb-3" style={{ fontSize: 'clamp(17px,1.5vw,21px)' }}>
          {project.title}
        </h3>
        <p className="font-mono text-[11px] text-neural/50 leading-[1.9] mb-5">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map(s => (
            <span key={s} className="font-orb text-[8px] tracking-[1px] text-neural bg-neural/8 border border-neural/20 px-2 py-1 rounded">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
