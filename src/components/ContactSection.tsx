'use client'
import { useReveal } from '@/hooks/useReveal'
import { PERSONAL } from '@/data/portfolio'

const LINKS = [
  { label: 'GITHUB', href: PERSONAL.github, icon: '⌥' },
  { label: 'LINKEDIN', href: PERSONAL.linkedin, icon: '◈' },
  { label: 'KAGGLE', href: PERSONAL.kaggle, icon: '◉' },
  { label: 'EMAIL', href: `mailto:${PERSONAL.email}`, icon: '◎' },
]

export default function ContactSection() {
  const { ref, visible } = useReveal()

  return (
    <section id="contact" ref={ref as React.Ref<HTMLElement>} className={`section-reveal px-[8vw] py-24 max-w-[1100px] mx-auto ${visible ? 'visible' : ''}`}>
      <div className="font-orb text-[10px] text-neural/40 tracking-[3px] mb-10">04 / CONTACT — CONNECT</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-display font-extrabold text-white mb-6 leading-[1.1]" style={{ fontSize: 'clamp(36px,4vw,52px)' }}>
            Let's build<br />
            <span className="text-neural">something</span><br />
            that matters.
          </h2>
          <p className="font-mono text-[13px] text-neural/50 leading-[1.9] mb-8">
            Open to AI/ML Engineering roles (8–12 LPA). 3-month notice period.
            If you're building something interesting in ML, AI systems, or healthcare tech —
            I want to hear from you.
          </p>
          <div className="font-orb text-[9px] tracking-[2px] text-neural/25">
            ↑↑↓↓←→←→BA — try it.
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {LINKS.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener" data-hover
              className="flex items-center justify-between px-6 py-4 rounded-xl border border-neural/12 bg-neural/[0.03] hover:border-neural/35 hover:bg-neural/[0.06] transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-neural/40 text-lg group-hover:text-neural transition-colors">{l.icon}</span>
                <span className="font-orb text-[10px] tracking-[2px] text-neural/50 group-hover:text-neural transition-colors">{l.label}</span>
              </div>
              <span className="font-mono text-neural/25 group-hover:text-neural group-hover:translate-x-1 transition-all">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
