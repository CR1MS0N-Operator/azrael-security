'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface DetailPageLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  breadcrumb?: {
    label: string
    href: string
  }
}

export default function DetailPageLayout({ 
  children, 
  title, 
  subtitle, 
  breadcrumb 
}: DetailPageLayoutProps) {
  const router = useRouter()

  // ESC key handler to go back
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        router.push('/')
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [router])

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Main Content */}
      <main className="pt-20">
        {/* Page Header */}
        <motion.section 
          className={title ? 'py-16 px-6' : 'pt-16 px-6'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="max-w-4xl mx-auto text-center">
            {breadcrumb && (
              <Link
                href={breadcrumb.href}
                className="mb-6 inline-flex items-center space-x-2 text-sm text-gray-400 hover:text-red-500 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>{breadcrumb.label}</span>
              </Link>
            )}
            {title && (
              <motion.h1 
                className="text-4xl md:text-6xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <span className="bg-gradient-to-r from-red-500 via-purple-600 to-red-500 bg-clip-text text-transparent">
                  {title}
                </span>
              </motion.h1>
            )}
            {subtitle && (
              <motion.p 
                className="text-xl text-gray-300 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </motion.section>

        {/* Page Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {children}
        </motion.div>
      </main>

      {/* ESC Key Hint: only where a keyboard is likely (mouse/trackpad devices) */}
      <motion.div 
        className="hidden [@media(hover:hover)_and_(pointer:fine)]:block fixed bottom-6 right-6 bg-black/80 backdrop-blur-sm border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-400"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        Press <kbd className="bg-gray-700 px-2 py-1 rounded text-xs">ESC</kbd> to return home
      </motion.div>
    </div>
  )
}




