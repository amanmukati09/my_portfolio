'use client'
import { useEffect, useState } from 'react'

const LINES = [
  { text: 'AMAN.SYS v2025.1 — NEURAL CORE BOOT', color: '#ffffff' },
  { text: 'Initializing cognitive architecture......... [OK]', color: '#00ffcc' },
  { text: 'Loading ML subsystems...................... [OK]', color: '#00ffcc' },
  { text: 'AWS ML Specialty module.................... [ACTIVE]', color: '#00ffcc' },
  { text: 'Kaggle Expert kernel...................... [VERIFIED]', color: '#00ffcc' },
  { text: 'Java / Spring Boot runtime................. [STANDBY]', color: '#ff9900' },
  { text: 'DeepRL engine............................. [REBUILDING]', color: '#ff9900' },
  { text: 'BT Workflow engine......................... [RUNNING]', color: '#00ffcc' },
  { text: 'AI × Backend fusion project................ [ACTIVE]', color: '#00ffcc' },
  { text: 'Healthcare AI vision (ETA 2035)............ [SCHEDULED]', color: '#ff6ec7' },
  { text: 'Target role: AI/ML Engineer (8–12 LPA)..... [LOCKED]', color: '#00ffcc' },
  { text: '', color: '' },
  { text: '██████████████████████ ALL SYSTEMS ONLINE', color: '#ffffff' },
  { text: 'WELCOME, VISITOR. THE NEURAL INTERFACE IS READY.', color: '#00ffcc' },
]

export default function BootSequence({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState<typeof LINES>([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const tick = () => {
      if (i < LINES.length) {
        setShown(prev => [...prev, LINES[i]])
        i++
        setTimeout(tick, i === LINES.length ? 800 : 90 + Math.random() * 80)
      } else {
        setTimeout(() => { setDone(true); setTimeout(onDone, 700) }, 300)
      }
    }
    setTimeout(tick, 500)
  }, [onDone])

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col justify-center"
      style={{
        background: '#000508',
        padding: '8vw',
        opacity: done ? 0 : 1,
        transition: 'opacity 0.7s ease',
        pointerEvents: done ? 'none' : 'all',
      }}
    >
      <div className="font-mono text-xs leading-loose" style={{ fontSize: 'clamp(10px,1.3vw,14px)' }}>
        {shown.map((l, i) => (
          <div
            key={i}
            style={{
              color: l?.color || 'transparent',
              textShadow: l?.color ? `0 0 10px ${l.color}66` : 'none',
              animation: 'fadeInUp 0.15s ease forwards',
            }}
          >
            {l?.text || '\u00a0'}
          </div>
        ))}
        {!done && (
          <span className="inline-block w-2.5 bg-neural align-bottom animate-blink" style={{ height: '1em' }} />
        )}
      </div>
      <style>{`@keyframes fadeInUp { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:none} }`}</style>
    </div>
  )
}
