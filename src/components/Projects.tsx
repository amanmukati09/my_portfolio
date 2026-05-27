'use client'
import { useRef, useState } from 'react'
import { PROJECTS } from '@/lib/data'

type Project = typeof PROJECTS[number]

function HoloCard({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [shimmerPos, setShimmerPos] = useState({ x: 50, y: 50 })

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    setTilt({
      x: ((e.clientY - cy) / r.height) * -20,
      y: ((e.clientX - cx) / r.width) * 20,
    })
    setShimmerPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    })
  }

  return (
    <div ref={ref} style={{ perspective: 900 }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
      data-hover
    >
      <div
        className="holo-card rounded-2xl p-7 h-full"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.03 : 1})`,
          transition: hovered
            ? 'transform 0.06s ease'
            : 'transform 0.7s cubic-bezier(0.23,1,0.32,1)',
          background: hovered
            ? `radial-gradient(ellipse at ${shimmerPos.x}% ${shimmerPos.y}%, rgba(0,255,200,0.08) 0%, rgba(0,30,20,0.12) 60%)`
            : 'rgba(5,15,26,0.6)',
        }}
      >
        {/* Status badge */}
        <div className="flex items-center justify-between mb-5">
          <span className="text-3xl">{p.icon}</span>
          <span
            className="font-hud text-[9px] tracking-[2px] px-3 py-1 rounded-full border"
            style={{ color: p.statusColor, borderColor: p.statusColor + '44', background: p.statusColor + '11' }}
          >
            ● {p.status}
          </span>
        </div>

        <div className="font-hud text-[10px] tracking-[2px] text-neural opacity-60 mb-2">{p.tag}</div>
        <h3 className="font-display text-xl font-bold text-white mb-3 leading-tight">{p.title}</h3>
        <p className="font-mono text-[11px] text-neural/60 leading-relaxed mb-5">{p.desc}</p>

        <div className="flex flex-wrap gap-2">
          {p.stack.map(s => (
            <span key={s} className="tag-pill">{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 px-[8vw] py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="font-hud text-[11px] text-neural/50 tracking-[3px] mb-3">PROJECTS / ACTIVE</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold text-white">
            What I&apos;m{' '}
            <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(0,255,200,0.7)' }}>
              Building
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map(p => <HoloCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}
