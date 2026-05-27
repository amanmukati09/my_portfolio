'use client'
import { PERSON, STATS, EXPERIENCE } from '@/lib/data'

export default function About() {
  return (
    <section id="about" className="relative z-10 px-[8vw] py-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-hud text-[11px] text-neural/50 tracking-[3px] mb-3">ABOUT / IDENTITY</p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: bio */}
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Engineer.<br />
              <span className="text-neural">Researcher.</span><br />
              Builder.
            </h2>
            <p className="font-mono text-neural/60 text-sm leading-8 mb-8">
              {PERSON.bio}
            </p>

            {/* Experience timeline */}
            <div className="space-y-5">
              {EXPERIENCE.map((e, i) => (
                <div
                  key={i}
                  className="relative pl-5 border-l border-neural/20"
                >
                  <div className="absolute -left-1 top-1 w-2 h-2 rounded-full bg-neural/60" />
                  <div className="font-hud text-[9px] text-neural/40 tracking-widest mb-1">{e.period}</div>
                  <div className="font-display text-base font-bold text-white">{e.role}</div>
                  <div className="font-mono text-xs text-neural/50 mb-1">{e.company}</div>
                  <div className="font-mono text-xs text-neural/40 leading-relaxed">{e.desc}</div>
                  <div className="font-mono text-[11px] text-neural/70 mt-1">→ {e.highlight}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: stats */}
          <div className="space-y-3">
            {STATS.map(s => (
              <div
                key={s.label}
                className="flex justify-between items-center px-5 py-4 rounded-xl transition-all duration-300"
                style={{
                  background: 'rgba(0,255,200,0.03)',
                  border: '1px solid rgba(0,255,200,0.10)',
                }}
                data-hover
              >
                <span className="font-hud text-[10px] text-neural/40 tracking-widest">{s.label}</span>
                <span className="font-mono text-sm" style={{ color: s.color }}>{s.value}</span>
              </div>
            ))}

            {/* Vision card */}
            <div
              className="mt-6 p-6 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255,105,180,0.06), rgba(0,255,200,0.04))',
                border: '1px solid rgba(255,105,180,0.2)',
              }}
            >
              <div className="font-hud text-[9px] text-pink-400/60 tracking-widest mb-2">NORTH STAR</div>
              <div className="font-display text-2xl font-bold text-white mb-1">2035 Mission</div>
              <div className="font-mono text-sm text-pink-300/70">
                Launch a Healthcare AI startup that makes intelligent diagnosis, triage, and care accessible to everyone — not just the privileged.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
