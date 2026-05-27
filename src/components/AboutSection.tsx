'use client'
import { useReveal } from '@/hooks/useReveal'
import { STATS } from '@/data/portfolio'

export default function AboutSection() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" ref={ref as React.Ref<HTMLElement>} className={`section-reveal px-[8vw] py-24 max-w-[1100px] mx-auto ${visible ? 'visible' : ''}`}>
      <div className="font-orb text-[10px] text-neural/40 tracking-[3px] mb-8">01 / ABOUT — IDENTITY</div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display font-extrabold leading-[1.05] mb-6 text-white" style={{ fontSize: 'clamp(36px,4.5vw,58px)' }}>
            Engineer.<br />
            <span className="text-neural">Researcher.</span><br />
            Builder.
          </h2>
          <p className="font-mono text-[13px] text-neural/60 leading-[1.95] mb-6">
            CS graduate from IIIT Pune (2024 batch), currently at TCS while relentlessly building
            toward AI/ML engineering roles. I don't just study ML — I compete on Kaggle every
            weekend to stay sharp and prove it with results.
          </p>
          <p className="font-mono text-[13px] text-neural/60 leading-[1.95]">
            AWS ML Specialty certified. Java/Spring Boot grounded. Obsessed with the intersection
            of deep learning and real-world systems. The end goal: a Healthcare AI startup by 2035
            that makes intelligent diagnostics available to everyone.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {STATS.map(stat => (
            <div key={stat.label} className="flex justify-between items-center px-5 py-3.5 rounded-lg border border-neural/10 bg-neural/[0.03] hover:border-neural/20 transition-colors">
              <span className="font-orb text-[9px] tracking-[1px] text-neural/35">{stat.label}</span>
              <span className="font-mono text-[13px]" style={{ color: stat.color }}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
