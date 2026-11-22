'use client'

import { useState, useCallback, useSyncExternalStore } from 'react'
import SequentialIntro from '@/components/SequentialIntro'
import HomepageVideoBackground from '@/components/HomepageVideoBackground'
import SignatureHero from '@/components/SignatureHero'
import FeaturedProjectSpotlight from '@/components/FeaturedProjectSpotlight'
import Terminal from '@/components/Terminal/ClientTerminal'
import { TerminalErrorBoundary } from '@/components/Terminal/TerminalErrorBoundary'
import CallToAction from '@/components/CallToAction'
import AboutSection from '@/components/AboutSection'
import ResearchSection from '@/components/ResearchSection'
import ToolsSection from '@/components/ToolsSection'
import ContactSection from '@/components/ContactSection'

const subscribeToNothing = () => () => {}
const readHasSeenIntro = () => sessionStorage.getItem('hasSeenIntro') === 'true'
const serverHasSeenIntro = () => false

export default function Home() {
  // The server cannot read sessionStorage: hydrate with its value (false), then use the stored flag
  const hasSeenIntro = useSyncExternalStore(subscribeToNothing, readHasSeenIntro, serverHasSeenIntro)
  const [introCompleted, setIntroCompleted] = useState(false)
  const showMainContent = hasSeenIntro || introCompleted

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem('hasSeenIntro', 'true')
    localStorage.setItem('introLastSeen', Date.now().toString())
    setIntroCompleted(true)
  }, [])

  return (
    <>
      {!showMainContent && <SequentialIntro onComplete={handleIntroComplete} />}
      {showMainContent && (
        <>
          <HomepageVideoBackground />
          <SignatureHero />
          
          {/* Interactive Terminal Section */}
          <section id="terminal" className="scroll-mt-20 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Explore Our <span className="text-[#8B6FEF]">Research</span>
                </h2>
                <p className="text-gray-400 text-lg">
                  Use the terminal below to explore Azrael Security's research areas and projects
                </p>
              </div>
              
              {/* Prominent Tour Callout */}
              <div className="mb-8 flex justify-center">
                <div className="bg-gradient-to-r from-[#8B6FEF]/20 to-[#C8D0DC]/20 border border-[#8B6FEF]/30 rounded-lg p-4 max-w-md">
                  <div className="flex items-center justify-center space-x-3">
                    <span className="text-2xl">🎯</span>
                    <div className="text-center">
                      <p className="text-white font-semibold text-lg">
                        New here?
                      </p>
                      <p className="text-gray-300 text-sm">
                        Type <code className="bg-gray-800 px-2 py-1 rounded text-[#8B6FEF]">tour</code> for a guided experience!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <TerminalErrorBoundary>
                <Terminal />
              </TerminalErrorBoundary>
              <p className="text-center text-gray-400 mt-4 text-sm">
                <span className="text-[#8B6FEF]">Hint:</span> Type <code className="bg-gray-800 px-2 py-1 rounded text-[#8B6FEF]">help</code> to see available commands
              </p>
            </div>
          </section>
          
          <FeaturedProjectSpotlight />
          <CallToAction />
          <AboutSection />
          <ResearchSection />
          <ToolsSection />
          <ContactSection />
        </>
      )}
    </>
  )
}
