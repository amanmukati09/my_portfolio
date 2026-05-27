'use client'
import { useEffect, useState } from 'react'

const LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[6vw] py-4 transition-all duration-500"
      style={{ background: scrolled ? 'rgba(5,15,26,0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(0,255,200,0.08)' : 'none' }}
    >
      <div className="font-orb text-neural text-[11px] tracking-[3px]">AMAN.SYS</div>
      <div className="flex items-center gap-8">
        {LINKS.map(l => (
          <a key={l.label} href={l.href} data-hover
            className="font-orb text-[9px] tracking-[2px] text-neural/50 hover:text-neural transition-colors duration-200"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
