'use client'
import { useEffect, useRef, useState } from 'react'
import { CHAT_RESPONSES } from '@/data/portfolio'

interface Msg { from: 'ai' | 'user'; text: string }

const SUGGESTIONS = ['projects', 'kaggle', 'skills', 'vision', 'job', 'contact']

function getReply(input: string): string {
  const q = input.toLowerCase().trim()
  for (const [key, val] of Object.entries(CHAT_RESPONSES)) {
    if (q.includes(key)) return val
  }
  return CHAT_RESPONSES['default']
}

export default function AIChat() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'ai', text: "Hey 👋 I'm Aman's AI. Ask me about his projects, skills, career goals — anything." }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing])

  const send = (text: string) => {
    if (!text.trim() || typing) return
    setMsgs(prev => [...prev, { from: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMsgs(prev => [...prev, { from: 'ai', text: getReply(text) }])
      setTyping(false)
    }, 600 + Math.random() * 600)
  }

  return (
    <>
      {/* FAB */}
      <button onClick={() => setOpen(o => !o)} data-hover
        className="fixed bottom-8 right-8 z-[200] w-14 h-14 rounded-full flex items-center justify-center text-2xl border border-neural/40 bg-void-2 animate-pulse-glow transition-transform hover:scale-110"
        title="Talk to Aman's AI"
      >
        {open ? '✕' : '🧠'}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-28 right-8 w-[340px] max-h-[480px] z-[200] flex flex-col rounded-2xl overflow-hidden"
          style={{ background: 'rgba(5,15,26,0.97)', border: '1px solid rgba(0,255,200,0.25)', boxShadow: '0 0 40px rgba(0,255,200,0.1)', backdropFilter: 'blur(20px)' }}
        >
          {/* header */}
          <div className="px-5 py-3.5 border-b border-neural/10 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-neural animate-pulse" style={{ boxShadow: '0 0 8px #00ffcc' }} />
            <span className="font-orb text-[10px] text-neural tracking-[2px]">AMAN.AI — LIVE</span>
          </div>

          {/* messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3" style={{ maxHeight: 300 }}>
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[86%] font-mono text-[11px] leading-relaxed px-3.5 py-2.5 ${
                m.from === 'user'
                  ? 'self-end bg-neural/10 border border-neural/25 rounded-2xl rounded-br-sm text-white/90'
                  : 'self-start bg-white/[0.03] border border-neural/10 rounded-2xl rounded-bl-sm text-neural/80'
              }`}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="self-start font-mono text-[11px] text-neural/40 animate-pulse">thinking...</div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* suggestions */}
          <div className="px-4 py-2 flex gap-1.5 flex-wrap border-t border-neural/5">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => send(s)} data-hover
                className="font-orb text-[8px] tracking-[1px] text-neural/50 border border-neural/15 bg-neural/5 px-2 py-1 rounded hover:border-neural/30 hover:text-neural transition-all"
              >
                {s}
              </button>
            ))}
          </div>

          {/* input */}
          <div className="px-4 py-3 border-t border-neural/10 flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send(input)}
              placeholder="Ask anything..."
              className="flex-1 bg-neural/5 border border-neural/15 rounded-lg px-3 py-2 font-mono text-[11px] text-white outline-none placeholder:text-neural/25"
            />
            <button onClick={() => send(input)} data-hover
              className="bg-neural/10 border border-neural/25 text-neural font-orb text-[8px] tracking-[1px] px-3 py-2 rounded-lg hover:bg-neural/20 transition-all"
            >
              SEND
            </button>
          </div>
        </div>
      )}
    </>
  )
}
