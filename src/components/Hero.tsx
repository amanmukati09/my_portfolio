'use client'
import { useEffect, useState } from 'react'
import { PERSON } from '@/lib/data'

const ROLES = [
  'AI/ML Engineer',
  'Kaggle Expert',
  'Backend Architect',
  'Deep RL Researcher',
  'Future Founder',
]

function Typewriter() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = ROLES[roleIdx]
    let timeout: NodeJS.Timeout

    if (!deleting && text.length < target.length) {
      timeout = setTimeout(() => setText(target.slice(0, text.length + 1)), 80)
    } else if (!deleting && text.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, roleIdx])

  return (
    <span className="text-neural">
      {text}
      <span className="animate-blink">█</span>
    </span>
  )
}

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative z-10 min-h-screen flex flex-col justify-center px-[8vw]">
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 1.4s cubic-bezier(0.23,1,0.32,1)',
        }}
      >
        {/* HUD label */}
        <div className="font-hud text-[10px] md:text-xs text-neural/60 tracking-[4px] mb-6 flex items-center gap-3">
          <span className="w-6 h-px bg-neural/40 inline-block" />
          AMAN.SYS — NEURAL PORTFOLIO v2025
          <span className="w-6 h-px bg-neural/40 inline-block" />
        </div>

        {/* Main name */}
        <h1 className="font-display font-extrabold leading-[0.9] mb-6">
          <span
            className="block text-white glitch"
            data-text="AMAN"
            style={{ fontSize: 'clamp(64px,11vw,150px)' }}
          >
            AMAN
          </span>
          <span
            className="block glitch"
            data-text="MUKATI"
            style={{
              fontSize: 'clamp(64px,11vw,150px)',
              WebkitTextStroke: '2px rgba(0,255,200,0.55)',
              color: 'transparent',
            }}
          >
            MUKATI
          </span>
        </h1>

        {/* Typewriter role */}
        <div className="font-mono text-lg md:text-2xl mb-4 h-8 flex items-center">
          <Typewriter />
        </div>

        {/* Tagline */}
        <p className="font-mono text-neural/50 text-sm md:text-base max-w-xl mb-10 leading-relaxed">
          Building AI that doesn&apos;t just demo well — building AI that ships.
          <br />
          IIIT Pune &rsquo;24 · TCS · Kaggle Expert · AWS ML Certified
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => scrollTo('projects')}
            data-hover
            className="font-hud text-[11px] tracking-[2px] px-7 py-4 rounded-lg transition-all duration-300"
            style={{
              border: '1px solid rgba(0,255,200,0.7)',
              background: 'rgba(0,255,200,0.08)',
              color: '#00ffcc',
            }}
          >
            ↓ EXPLORE PROJECTS
          </button>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noreferrer"
            data-hover
            className="font-hud text-[11px] tracking-[2px] px-7 py-4 rounded-lg transition-all duration-300"
            style={{
              border: '1px solid rgba(0,255,200,0.2)',
              color: '#00ffcc',
            }}
          >
            ↗ GITHUB
          </a>
          <a
            href={PERSON.kaggle}
            target="_blank"
            rel="noreferrer"
            data-hover
            className="font-hud text-[11px] tracking-[2px] px-7 py-4 rounded-lg transition-all duration-300"
            style={{
              border: '1px solid rgba(0,255,200,0.2)',
              color: '#00ffcc',
            }}
          >
            ↗ KAGGLE
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float opacity-30">
        <span className="font-hud text-[9px] text-neural tracking-[3px]">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-neural to-transparent" />
      </div>

      {/* Corner HUD decorations */}
      <div className="absolute top-8 right-[8vw] font-mono text-[10px] text-neural/20 text-right space-y-1">
        <div>LAT 18.5204°N</div>
        <div>LON 73.8567°E</div>
        <div>PUNE, INDIA</div>
      </div>
    </section>
  )
}
