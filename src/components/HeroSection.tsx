'use client'
import { useEffect, useState } from 'react'
import { PERSONAL } from '@/data/portfolio'

const ROLES = ['AI/ML Engineer', 'Kaggle Expert', 'Backend Developer', 'Deep Learning Researcher', 'Future Founder']

export default function HeroSection() {
  const [visible, setVisible] = useState(false)
  const [roleIdx, setRoleIdx] = useState(0)
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  // typewriter
  useEffect(() => {
    const role = ROLES[roleIdx]
    let timeout: NodeJS.Timeout
    if (!deleting && typed.length < role.length) {
      timeout = setTimeout(() => setTyped(role.slice(0, typed.length + 1)), 80)
    } else if (!deleting && typed.length === role.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && typed.length > 0) {
      timeout = setTimeout(() => setTyped(typed.slice(0, -1)), 40)
    } else if (deleting && typed.length === 0) {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timeout)
  }, [typed, deleting, roleIdx])

  return (
    <section className="relative min-h-screen flex flex-col justify-center z-10 px-[8vw]">
      <div
        className="transition-all duration-[1200ms]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(40px)',
          transitionTimingFunction: 'cubic-bezier(0.23,1,0.32,1)',
        }}
      >
        {/* eyebrow */}
        <div className="font-orb text-neural text-[11px] tracking-[4px] mb-4 opacity-70">
          AMAN.SYS — NEURAL PORTFOLIO v2025
        </div>

        {/* name */}
        <h1
          className="font-display font-extrabold leading-[0.92] mb-6 glitch-text"
          data-text="AMAN MUKATI"
          style={{ fontSize: 'clamp(56px,9vw,120px)', color: '#fff', textShadow: '0 0 80px rgba(0,255,200,0.12)' }}
        >
          AMAN
          <br />
          <span style={{ WebkitTextStroke: '2px rgba(0,255,200,0.55)', color: 'transparent' }}>
            MUKATI
          </span>
        </h1>

        {/* typewriter role */}
        <div className="font-mono mb-6" style={{ fontSize: 'clamp(14px,1.8vw,20px)', color: '#00ffcc' }}>
          <span style={{ color: '#ffffff66' }}>{'> '}</span>
          {typed}
          <span className="animate-blink inline-block w-[2px] h-[1em] bg-neural align-bottom ml-0.5" />
        </div>

        {/* bio line */}
        <p className="font-mono mb-10 max-w-xl leading-[2]" style={{ fontSize: 'clamp(12px,1.3vw,15px)', color: '#7affdf' }}>
          CS grad from IIIT Pune. AWS ML Associate certified.{' '}
          <span className="text-neural">Kaggle Expert.</span>{' '}
          Building toward{' '}
          <span className="text-[#ff6ec7]">Healthcare AI by 2035.</span>
        </p>

        {/* CTAs */}
        <div className="flex gap-4 flex-wrap">
          <a href="#projects" data-hover
            className="font-orb text-[10px] tracking-[2px] px-7 py-3.5 border border-neural/70 bg-neural/10 text-neural rounded hover:bg-neural/20 transition-all duration-300"
          >
            ↓ SEE PROJECTS
          </a>
          <a href="#contact" data-hover
            className="font-orb text-[10px] tracking-[2px] px-7 py-3.5 border border-neural/25 text-neural/70 rounded hover:border-neural/50 hover:text-neural transition-all duration-300"
          >
            CONTACT ME
          </a>
          <a href={PERSONAL.github} target="_blank" rel="noopener" data-hover
            className="font-orb text-[10px] tracking-[2px] px-7 py-3.5 border border-white/10 text-white/40 rounded hover:border-white/30 hover:text-white/60 transition-all duration-300"
          >
            GITHUB ↗
          </a>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 animate-float">
        <span className="font-orb text-[8px] text-neural tracking-[3px]">SCROLL</span>
        <div className="w-px h-10" style={{ background: 'linear-gradient(#00ffcc, transparent)' }} />
      </div>
    </section>
  )
}
