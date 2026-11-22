'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type IntroPhase = 'azrael' | 'transition' | 'security' | 'complete'

interface SequentialIntroProps {
  onComplete: () => void
}

export default function SequentialIntro({ onComplete }: SequentialIntroProps) {
  const [currentPhase, setCurrentPhase] = useState<IntroPhase>('azrael')
  const [showSkipButton, setShowSkipButton] = useState(false)
  const [useDramaticTransition, setUseDramaticTransition] = useState(true)
  const [fps, setFps] = useState(60)
  const [isMounted, setIsMounted] = useState(false)
  const [videoErrors, setVideoErrors] = useState<{ sunrise: boolean; sunset: boolean }>({
    sunrise: false,
    sunset: false
  })
  const [showTagline, setShowTagline] = useState(false)

  const azraelVideoRef = useRef<HTMLVideoElement>(null)
  const securityVideoRef = useRef<HTMLVideoElement>(null)
  const fpsRef = useRef<number>(60)
  const frameCountRef = useRef<number>(0)
  const lastTimeRef = useRef<number>(performance.now())
  
  // Stable reference to onComplete callback
  const onCompleteRef = useRef(onComplete)
  
  // Update ref when onComplete changes
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  // Set mounted state for client-only rendering
  useEffect(() => {
    setIsMounted(true)
    
    // Check if user has already seen intro recently (within last 5 minutes)
    const lastSeen = localStorage.getItem('introLastSeen')
    const now = Date.now()
    if (lastSeen && (now - parseInt(lastSeen)) < 300000) { // 5 minutes
      console.log('🔄 Intro seen recently, skipping to main content')
      const skipTimer = setTimeout(() => onCompleteRef.current(), 1000)
      return () => clearTimeout(skipTimer)
    }
  }, [])

  // Safety timeout - if intro doesn't complete within 20 seconds, force complete
  useEffect(() => {
    const safetyTimeout = setTimeout(() => {
      console.log('🚨 Safety timeout reached, forcing intro completion')
      onCompleteRef.current()
    }, 20000)

    return () => clearTimeout(safetyTimeout)
  }, [])

  // Performance monitoring
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return

    const measureFPS = () => {
      frameCountRef.current++
      const now = performance.now()
      
      if (now - lastTimeRef.current >= 1000) {
        fpsRef.current = Math.round((frameCountRef.current * 1000) / (now - lastTimeRef.current))
        setFps(fpsRef.current)
        frameCountRef.current = 0
        lastTimeRef.current = now
      }
      
      requestAnimationFrame(measureFPS)
    }
    
    measureFPS()
  }, [])

  // Skip button timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkipButton(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // Video playback rate control
  useEffect(() => {
    if (azraelVideoRef.current) {
      azraelVideoRef.current.playbackRate = 0.85
    }
    if (securityVideoRef.current) {
      securityVideoRef.current.playbackRate = 0.85
    }
  }, [currentPhase])

  // Phase timing (adjusted for slower videos)
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🎬 Setting up phase timers')
    }
    const timers: NodeJS.Timeout[] = []

    // DARRIUS phase: 5 seconds (slower, more cinematic)
    timers.push(setTimeout(() => {
      if (process.env.NODE_ENV === 'development') {
        console.log('⚡ Transitioning to TRANSITION phase')
      }
      setCurrentPhase('transition')
      // Show "Below the abstraction." tagline when transition starts
      setShowTagline(true)
    }, 5000))

    // Transition phase: 0.7 seconds
    timers.push(setTimeout(() => {
      if (process.env.NODE_ENV === 'development') {
        console.log('🌇 Transitioning to SECURITY phase')
      }
      setCurrentPhase('security')
    }, 5700))

    // Hide tagline ~3s after transition start (2.3s into security phase)
    timers.push(setTimeout(() => {
      setShowTagline(false)
    }, 8000))

    // SECURITY phase: 5 seconds
    timers.push(setTimeout(() => {
      if (process.env.NODE_ENV === 'development') {
        console.log('✅ Transitioning to COMPLETE phase')
      }
      setCurrentPhase('complete')
    }, 10700))

    // Complete: 0.5 seconds
    timers.push(setTimeout(() => {
      if (process.env.NODE_ENV === 'development') {
        console.log('🏁 Calling onComplete()')
      }
      onCompleteRef.current()
    }, 11200))

    return () => {
      if (process.env.NODE_ENV === 'development') {
        console.log('🧹 Cleaning up phase timers')
      }
      timers.forEach(clearTimeout)
    }
  }, []) // Empty dependency array - run once on mount only

  // ESC key handler
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCompleteRef.current()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  // Check for reduced motion preference
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setUseDramaticTransition(false)
    }
  }, [])

  const handleVideoError = (video: 'sunrise' | 'sunset') => {
    console.error(`❌ Video error for ${video}:`, video)
    setVideoErrors(prev => ({ ...prev, [video]: true }))
    
    // If both videos fail, skip to complete after a short delay
    setTimeout(() => {
      setVideoErrors(prev => {
        if (prev.sunrise && prev.sunset) {
          console.log('🚨 Both videos failed, skipping to complete')
          setTimeout(() => onCompleteRef.current(), 1000)
        }
        return prev
      })
    }, 2000)
  }

  const handleSkip = () => {
    // Remember skip preference
    localStorage.setItem('skipIntro', 'true')
    onCompleteRef.current()
  }

  const renderVideoMask = (text: string, id: string) => (
    <svg width="0" height="0" className="absolute">
      <defs>
        <mask id={id}>
          <rect width="100%" height="100%" fill="white" />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="clamp(3rem, 8vw, 8rem)"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            fill="black"
          >
            {text}
          </text>
        </mask>
      </defs>
    </svg>
  )

  const renderPhase = (phase: IntroPhase) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🎬 SequentialIntro: Rendering phase:', phase)
    }
    
    if (phase === 'azrael') {
      if (process.env.NODE_ENV === 'development') {
        console.log('🌅 Rendering DARRIUS phase - BASIC VIDEO')
      }
      return (
        <div className="absolute inset-0">
          {/* JUST the background video, nothing else */}
          <video
            ref={azraelVideoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            onError={() => {
              console.error('❌ Sunrise video error')
              handleVideoError('sunrise')
            }}
            onLoadedData={() => {
              console.log('🌅 Sunrise video loaded successfully')
              if (azraelVideoRef.current) {
                azraelVideoRef.current.playbackRate = 0.85
              }
            }}
          >
            <source src="/videos/sunrise.mp4" type="video/mp4" />
          </video>
          
          {/* Simple text overlay with purple gradient */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 
              className="text-8xl font-black z-10 text-center drop-shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #8B6FEF 0%, #C8D0DC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              AZRAEL
            </h1>
          </div>
        </div>
      )
    }

        if (phase === 'transition') {
          if (process.env.NODE_ENV === 'development') {
            console.log('⚡ Rendering TRANSITION phase')
          }
      return (
        <motion.div
          key="transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="absolute inset-0"
        >
          {/* Azrael Security purple-themed transition */}
          <div className="absolute inset-0 bg-black">
            {/* Purple radial gradient expanding from center */}
            <motion.div 
              className="absolute inset-0"
              style={{background: 'radial-gradient(circle at center, rgba(139,111,239,0.3) 0%, transparent 70%)'}}
              animate={{ scale: [0.8, 1.2, 0.8, 1.1, 0.9], opacity: [0.3, 0.6, 0.3, 0.5, 0.2] }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
            
            {/* Floating purple particles */}
            <motion.div 
              className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full"
              style={{ background: '#8B6FEF', boxShadow: '0 0 6px #8B6FEF' }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5], x: [0, 20, -10], y: [0, -15, 10] }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute top-3/4 right-1/3 w-3 h-3 rounded-full"
              style={{ background: '#8B6FEF', boxShadow: '0 0 8px #8B6FEF' }}
              animate={{ opacity: [0, 0.8, 0], scale: [0.3, 1.8, 0.3], x: [0, -25, 15], y: [0, 20, -10] }}
              transition={{ duration: 0.7, ease: "easeInOut", delay: 0.1 }}
            />
            <motion.div 
              className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full"
              style={{ background: '#8B6FEF', boxShadow: '0 0 5px #8B6FEF' }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.4, 2, 0.4], x: [0, 15, -20], y: [0, -25, 15] }}
              transition={{ duration: 0.7, ease: "easeInOut", delay: 0.2 }}
            />
            <motion.div 
              className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 rounded-full"
              style={{ background: '#8B6FEF', boxShadow: '0 0 7px #8B6FEF' }}
              animate={{ opacity: [0, 0.7, 0], scale: [0.2, 1.6, 0.2], x: [0, -18, 12], y: [0, 22, -18] }}
              transition={{ duration: 0.7, ease: "easeInOut", delay: 0.15 }}
            />
            <motion.div 
              className="absolute top-2/3 left-2/3 w-1.8 h-1.8 rounded-full"
              style={{ background: '#8B6FEF', boxShadow: '0 0 6px #8B6FEF' }}
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.4, 0.6], x: [0, 22, -14], y: [0, -18, 20] }}
              transition={{ duration: 0.7, ease: "easeInOut", delay: 0.05 }}
            />

            {/* "Below the abstraction." tagline - kept visible during transition */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0, 0.8, 0.6] }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              <div 
                className="text-lg font-light tracking-[0.15em] uppercase"
                style={{ color: '#C8D0DC' }}
              >
                Below the abstraction.
              </div>
            </motion.div>
          </div>
        </motion.div>
      )
    }

        if (phase === 'security') {
          if (process.env.NODE_ENV === 'development') {
            console.log('🌇 Rendering SECURITY phase - BASIC VIDEO')
          }
      return (
        <div className="absolute inset-0">
          {/* JUST the background video, nothing else */}
          <video
            ref={securityVideoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            onError={() => {
              console.error('❌ Sunset video error')
              handleVideoError('sunset')
            }}
            onLoadedData={() => {
              console.log('🌇 Sunset video loaded successfully')
              if (securityVideoRef.current) {
                securityVideoRef.current.playbackRate = 0.85
              }
            }}
          >
            <source src="/videos/sunset.mp4" type="video/mp4" />
          </video>
          
          {/* Simple text overlay with purple gradient */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 
              className="text-8xl font-black z-10 text-center drop-shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #8B6FEF 0%, #C8D0DC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              SECURITY
            </h1>
          </div>

          {/* Tagline continues into security phase, fading out over ~2.5s */}
          {showTagline && (
            <motion.div 
              className="absolute inset-0 flex items-end justify-center pb-24"
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            >
              <div 
                className="text-lg font-light tracking-[0.15em] uppercase"
                style={{ color: '#C8D0DC' }}
              >
                Below the abstraction.
              </div>
            </motion.div>
          )}
        </div>
      )
    }

    return null
  }

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Performance monitor (dev only) */}
      {process.env.NODE_ENV === 'development' && isMounted && (
        <div className="absolute top-4 left-4 z-50 bg-black/50 text-white px-2 py-1 rounded text-sm">
          FPS: {fps}
        </div>
      )}

      {/* Skip button */}
      <AnimatePresence>
        {showSkipButton && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={handleSkip}
            className="absolute bottom-6 right-6 z-50 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-200 text-sm font-medium"
            aria-label="Skip intro"
          >
            Skip Intro
          </motion.button>
        )}
      </AnimatePresence>

      {/* Phase content */}
      {renderPhase(currentPhase)}
    </div>
  )
}
