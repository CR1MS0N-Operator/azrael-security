'use client'

import { useId } from 'react'
import { motion } from 'framer-motion'

interface TwoTreesLogoProps {
  variant?: 'transparent' | 'gradient' | 'ground'
  size?: 'hero' | 'navigation' | 'favicon'
  className?: string
}

export default function TwoTreesLogo({ 
  variant = 'transparent', 
  size = 'navigation',
  className = '' 
}: TwoTreesLogoProps) {
  // The logo renders several times per page (nav, footer, home hero), so its SVG ids must be per instance
  const id = useId()
  const gradientId = `${id}-gradient`
  const glowId = `${id}-glow`
  const shadowId = `${id}-shadow`

  // Size configurations
  const sizeConfig = {
    hero: { box: 'w-[600px] h-20', textSize: 'text-4xl' },
    navigation: { box: 'w-[350px] h-[60px]', textSize: 'text-2xl' },
    favicon: { box: 'w-8 h-8', textSize: 'text-xs' }
  }

  const config = sizeConfig[size]
  const showText = size !== 'favicon' // Hide text on favicon

  // Background variants
  const backgroundVariants = {
    transparent: '',
    gradient: 'bg-gradient-to-r from-red-900/20 via-purple-900/20 to-blue-900/20 rounded-lg p-4',
    ground: 'relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gradient-to-r after:from-red-500 after:via-purple-500 after:to-blue-500'
  }
  
  return (
        <motion.div 
      className={`flex flex-col items-center justify-center ${config.box} ${backgroundVariants[variant]} ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Enhanced "Below the abstraction" Text */}
      {showText && (
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <svg 
            width={size === 'hero' ? 600 : size === 'navigation' ? 180 : 30} 
            height={size === 'hero' ? 80 : size === 'navigation' ? 40 : 8} 
            viewBox="0 0 600 80"
            className="drop-shadow-2xl max-w-full"
          >
            <defs>
              {/* Enhanced gradient with more color stops for richer effect */}
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff0000" />
                <stop offset="15%" stopColor="#ff4500" />
                <stop offset="30%" stopColor="#ff6b35" />
                <stop offset="45%" stopColor="#dc2626" />
                <stop offset="60%" stopColor="#9333ea" />
                <stop offset="75%" stopColor="#7c3aed" />
                <stop offset="90%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              
              {/* Glow effect */}
              <filter id={glowId}>
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              
              {/* Shadow effect */}
              <filter id={shadowId} x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="2" dy="2" stdDeviation="4" floodColor="#000000" floodOpacity="0.3"/>
              </filter>
            </defs>
            
            {/* Main text with enhanced gradient */}
            <text 
              x="300" 
              y={size === 'hero' ? 50 : size === 'navigation' ? 40 : 6} 
              textAnchor="middle" 
              fill={`url(#${gradientId})`} 
              fontSize={size === 'hero' ? 36 : size === 'navigation' ? 28 : 8} 
              fontFamily="serif" 
              fontWeight="600"
              filter={`url(#${shadowId})`}
              className="select-none"
            >
              Below the abstraction
            </text>
            
            {/* Subtle glow layer */}
            <text 
              x="300" 
              y={size === 'hero' ? 50 : size === 'navigation' ? 40 : 6} 
              textAnchor="middle" 
              fill={`url(#${gradientId})`} 
              fontSize={size === 'hero' ? 36 : size === 'navigation' ? 28 : 8} 
              fontFamily="serif" 
              fontWeight="600"
              filter={`url(#${glowId})`}
              opacity="0.3"
              className="select-none"
            >
        Below the abstraction
            </text>
          </svg>
        </motion.div>
      )}
    </motion.div>
  )
}