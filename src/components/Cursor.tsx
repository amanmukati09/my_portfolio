'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const isHover = useRef(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
    }
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      isHover.current = !!(el.closest('a,button,[data-hover]'))
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)

    let raf: number
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.1
      pos.current.y += (target.current.y - pos.current.y) * 0.1
      const scale = isHover.current ? 2 : 1
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x - 18}px, ${pos.current.y - 18}px) scale(${scale})`
        ringRef.current.style.borderColor = isHover.current ? '#ff6ec7' : 'rgba(0,255,204,0.6)'
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${target.current.x - 3}px, ${target.current.y - 3}px)`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="fixed top-0 left-0 w-9 h-9 border border-neural/60 rounded-full pointer-events-none z-[9999] transition-colors duration-200" style={{ mixBlendMode: 'screen' }} />
      <div ref={dotRef} className="fixed top-0 left-0 w-[6px] h-[6px] bg-neural rounded-full pointer-events-none z-[9999]" style={{ boxShadow: '0 0 8px #00ffcc' }} />
    </>
  )
}
