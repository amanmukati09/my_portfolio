'use client'
import { useEffect, useRef } from 'react'

interface Node {
  x: number; y: number; vx: number; vy: number
  r: number; pulse: number; pulseSpeed: number; type: 'hub' | 'node'
}

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const mouse = { x: W / 2, y: H / 2 }

    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove)

    const N = 100
    const nodes: Node[] = Array.from({ length: N }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2, pulseSpeed: 0.008 + Math.random() * 0.015,
      type: i < 10 ? 'hub' : 'node',
    }))

    let t = 0, raf: number
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      t += 0.006

      nodes.forEach(n => {
        n.x += n.vx + Math.sin(t + n.pulse) * 0.12
        n.y += n.vy + Math.cos(t + n.pulse * 0.7) * 0.12
        n.pulse += n.pulseSpeed
        const dx = n.x - mouse.x, dy = n.y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 130) { n.x += dx / d * 1.4; n.y += dy / d * 1.4 }
        if (n.x < -10) n.x = W + 10; if (n.x > W + 10) n.x = -10
        if (n.y < -10) n.y = H + 10; if (n.y > H + 10) n.y = -10
      })

      // edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          const max = (a.type === 'hub' || b.type === 'hub') ? 210 : 130
          if (d < max) {
            const alpha = (1 - d / max) * 0.5
            const pulse = (Math.sin(t * 3 + a.pulse) + 1) / 2
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(0,255,200,${alpha * (0.35 + pulse * 0.3)})`
            ctx.lineWidth = a.type === 'hub' && b.type === 'hub' ? 1.2 : 0.5
            ctx.stroke()
          }
        }
      }

      // mouse connections
      nodes.forEach(n => {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        if (d < 90) {
          ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(n.x, n.y)
          ctx.strokeStyle = `rgba(255,110,199,${(1 - d / 90) * 0.65})`
          ctx.lineWidth = 0.8; ctx.stroke()
        }
      })

      // nodes
      nodes.forEach(n => {
        const g = (Math.sin(n.pulse * 2) + 1) / 2
        const size = n.type === 'hub' ? n.r * 2.8 : n.r
        if (n.type === 'hub') {
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, size * 7)
          grad.addColorStop(0, `rgba(0,255,200,${0.25 + g * 0.25})`)
          grad.addColorStop(1, 'rgba(0,255,200,0)')
          ctx.beginPath(); ctx.arc(n.x, n.y, size * 7, 0, Math.PI * 2)
          ctx.fillStyle = grad; ctx.fill()
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, size, 0, Math.PI * 2)
        ctx.shadowBlur = n.type === 'hub' ? 18 : 6; ctx.shadowColor = '#00ffcc'
        ctx.fillStyle = n.type === 'hub' ? `rgba(0,255,200,${0.8 + g * 0.2})` : `rgba(100,255,218,${0.45 + g * 0.3})`
        ctx.fill(); ctx.shadowBlur = 0
      })

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className="fixed inset-0 z-0" style={{ background: 'radial-gradient(ellipse at 35% 35%, #050f1a 0%, #000508 100%)' }} />
  )
}
