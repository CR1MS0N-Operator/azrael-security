/**
 * Application Constants
 * 
 * Centralized configuration values for maintainability and consistency.
 * All magic numbers and configuration values should be defined here.
 */

// Terminal Configuration
export const TERMINAL_CONFIG = {
  WIDTH: 75,
  TYPEWRITER_DELAY: 50,
  PROMPT_DELAY: 100,
} as const

// Tour Mode Configuration
export const TOUR_CONFIG = {
  STEP_DELAY: 500,
  TOTAL_STEPS: 9,
  TYPEWRITER_SPEED: 30,
} as const

// GitHub Integration
export const GITHUB_CONFIG = {
  USERNAME: 'CR1MS0N-Operator',
  REFRESH_INTERVAL: 5 * 60 * 1000, // 5 minutes in milliseconds
  API_BASE_URL: 'https://api.github.com',
} as const

// Formspree Configuration
export const FORMSPREE_CONFIG = {
  ENDPOINT_ID: process.env.NEXT_PUBLIC_FORMSPREE_ID || 'mjkalgaj',
} as const

// Animation Durations
export const ANIMATION_CONFIG = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  INTRO_DELAY: 800,
} as const

// Layout Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const

// Color Themes
export const THEME_COLORS = {
  PRIMARY: '#F03553', // azrael-brand-crimson
  SECONDARY: '#8B6FEF', // azrael-brand-purple
  SUCCESS: '#3FA66F', // azrael-brand-forest
  WARNING: '#9B7FF5', // azrael-brand-purple-light
  ERROR: '#F03553', // azrael-brand-crimson
} as const

// Content Configuration
export const CONTENT_CONFIG = {
  ACHIEVEMENTS: {
    PROJECTS: 6,
    WRITEUPS: 4,
    CERTIFICATIONS: 3,
  },
  SOCIAL_LINKS: {
    GITHUB: 'https://github.com/CR1MS0N-Operator',
    LINKEDIN: 'https://www.linkedin.com/in/darrius-grate',
    EMAIL: 'Darrius.G@proton.me',
  },
} as const

// Security Headers Configuration
export const SECURITY_HEADERS = {
  CSP: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://api.github.com https://formspree.io https://azraelsecurity.vercel.app;",
  FRAME_OPTIONS: 'DENY',
  CONTENT_TYPE_OPTIONS: 'nosniff',
  REFERRER_POLICY: 'strict-origin-when-cross-origin',
  PERMISSIONS_POLICY: 'camera=(), microphone=(), geolocation=()',
} as const
