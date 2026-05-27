'use client'
import { useEffect, useState } from 'react'

const SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

export default function KonamiEgg() {
  const [buf, setBuf] = useState<string[]>([])
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      setBuf(prev => {
        const next = [...prev, e.key].slice(-10)
        if (next.join(',') === SEQ.join(',')) {
          setShow(true); setTimeout(() => setShow(false), 6000)
        }
        return next
      })
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  if (!show) return null
  return (
    <div className="fixed inset-0 z-[500] flex flex-col items-center justify-center gap-5"
      style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(12px)' }}
      onClick={() => setShow(false)}
    >
      <div className="text-7xl animate-float">🧬</div>
      <div className="font-orb text-neural text-2xl tracking-[6px]">CHEAT CODE ACCEPTED</div>
      <div className="font-mono text-neural/60 text-sm text-center max-w-sm leading-loose">
        You found the easter egg.<br />
        Aman appreciates your curiosity.<br />
        <span className="text-[#ff6ec7]">👾 The curious ones build the future.</span>
      </div>
      <div className="font-orb text-neural/30 text-[10px] tracking-[2px] mt-4">
        [ Healthcare AI startup: loading... ETA 2035 ]
      </div>
      <div className="font-orb text-neural/20 text-[9px] mt-8">click anywhere to close</div>
    </div>
  )
}
