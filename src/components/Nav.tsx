'use client'
import { useEffect, useState } from 'react'

const LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-[6vw] py-5 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(5,15,26,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,255,200,0.08)' : 'none',
      }}
    >
      <div className="font-hud text-[11px] text-neural tracking-[3px]">AMAN.SYS</div>

      <div className="hidden md:flex items-center gap-8">
        {LINKS.map(l => (
          <a
            key={l.href}
            href={l.href}
            onClick={e => go(e, l.href)}
            data-hover
            className="font-hud text-[10px] tracking-[2px] transition-all duration-300"
            style={{
              color: active === l.href.replace('#', '') ? '#00ffcc' : 'rgba(0,255,200,0.45)',
            }}
          >
            {l.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-neural animate-pulse-neural" />
        <span className="font-mono text-[10px] text-neural/50">ONLINE</span>
      </div>
    </nav>
  )
}
