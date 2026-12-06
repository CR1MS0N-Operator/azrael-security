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

// Formspree Configuration
export const FORMSPREE_CONFIG = {
  ENDPOINT_ID: process.env.NEXT_PUBLIC_FORMSPREE_ID || 'mjkalgaj',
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
