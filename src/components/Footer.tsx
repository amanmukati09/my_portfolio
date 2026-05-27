export default function Footer() {
  return (
    <footer className="px-[8vw] py-12 border-t border-neural/5 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div>
        <div className="font-orb text-neural text-[10px] tracking-[3px] mb-1">AMAN MUKATI</div>
        <div className="font-mono text-[10px] text-neural/20">Built with neurons. Powered by obsession.</div>
      </div>
      <div className="font-mono text-[10px] text-neural/15 text-right">
        <div>© 2026 — Aman Mukati</div>
        <div className="mt-0.5">Next.js · Tailwind · Three.js</div>
      </div>
    </footer>
  )
}
