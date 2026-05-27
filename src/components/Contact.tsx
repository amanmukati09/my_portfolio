'use client'
import { PERSON } from '@/lib/data'

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 px-[8vw] py-24">
      <div className="max-w-6xl mx-auto">
        {/* Big CTA */}
        <div
          className="rounded-3xl p-12 md:p-20 text-center mb-16 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,255,200,0.05) 0%, rgba(0,40,30,0.12) 100%)',
            border: '1px solid rgba(0,255,200,0.15)',
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 100%, rgba(0,255,200,0.15) 0%, transparent 70%)',
            }}
          />

          <p className="font-hud text-[11px] text-neural/50 tracking-[3px] mb-4 relative z-10">
            OPEN TO OPPORTUNITIES
          </p>
          <h2 className="font-display text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight relative z-10">
            Let&apos;s Build<br />
            <span className="text-neural">Something</span><br />
            Real.
          </h2>
          <p className="font-mono text-neural/50 text-sm max-w-md mx-auto mb-10 relative z-10">
            Looking for AI/ML engineering roles. Available for full-time positions across India.
          </p>
          <div className="flex flex-wrap gap-4 justify-center relative z-10">
            <a
              href={`mailto:${PERSON.email}`}
              data-hover
              className="font-hud text-[11px] tracking-[2px] px-8 py-4 rounded-xl transition-all duration-300 animate-pulse-neural"
              style={{
                background: 'rgba(0,255,200,0.12)',
                border: '1px solid rgba(0,255,200,0.5)',
                color: '#00ffcc',
              }}
            >
              ✉ SEND MESSAGE
            </a>
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noreferrer"
              data-hover
              className="font-hud text-[11px] tracking-[2px] px-8 py-4 rounded-xl transition-all duration-300"
              style={{
                border: '1px solid rgba(0,255,200,0.2)',
                color: '#00ffcc',
              }}
            >
              ↗ LINKEDIN
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-neural/10">
          <div>
            <div className="font-hud text-sm text-neural tracking-[3px] mb-1">AMAN GUPTA</div>
            <div className="font-mono text-[11px] text-neural/30">Built with neurons. Powered by obsession.</div>
          </div>

          <div className="flex gap-6">
            {[
              { label: 'GITHUB', href: PERSON.github },
              { label: 'KAGGLE', href: PERSON.kaggle },
              { label: 'LINKEDIN', href: PERSON.linkedin },
            ].map(l => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                data-hover
                className="font-hud text-[9px] tracking-[2px] text-neural/40 hover:text-neural transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="font-mono text-[10px] text-neural/20 tracking-wide">
            ↑↑↓↓←→←→BA
          </div>
        </div>
      </div>
    </section>
  )
}
