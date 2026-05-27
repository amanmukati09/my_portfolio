'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import BootSequence from '@/components/BootSequence'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'
import SkillsSection from '@/components/SkillsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import AIChat from '@/components/AIChat'
import KonamiEgg from '@/components/KonamiEgg'
import Navbar from '@/components/Navbar'

// Dynamic import canvas (client-only, heavy)
const NeuralCanvas = dynamic(() => import('@/components/NeuralCanvas'), { ssr: false })
const Cursor = dynamic(() => import('@/components/Cursor'), { ssr: false })

export default function Home() {
  const [booted, setBooted] = useState(false)

  return (
    <main className="relative min-h-screen">
      <Cursor />
      <KonamiEgg />
      {!booted && <BootSequence onDone={() => setBooted(true)} />}
      <NeuralCanvas />

      {booted && (
        <div className="relative z-10">
          <Navbar />
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
          <Footer />
          <AIChat />
        </div>
      )}
    </main>
  )
}
