'use client'

import { motion } from 'framer-motion'

interface CalloutProps {
  type: 'info' | 'warning' | 'success' | 'error'
  title?: string
  children: React.ReactNode
  icon?: React.ReactNode
}

export default function Callout({ type, title, children, icon }: CalloutProps) {
  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'info':
        return {
          container: 'bg-brand-platinum-500/10 border-brand-platinum-500/30',
          icon: 'text-brand-platinum-400',
          title: 'text-brand-platinum-300',
          defaultIcon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        }
      case 'warning':
        return {
          container: 'bg-brand-purple-500/10 border-brand-purple-500/30',
          icon: 'text-brand-purple-400',
          title: 'text-brand-purple-300',
          defaultIcon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          )
        }
      case 'success':
        return {
          container: 'bg-brand-forest-500/10 border-brand-forest-500/30',
          icon: 'text-brand-forest-400',
          title: 'text-brand-forest-300',
          defaultIcon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        }
      case 'error':
        return {
          container: 'bg-brand-crimson-500/10 border-brand-crimson-500/30',
          icon: 'text-brand-crimson-400',
          title: 'text-brand-crimson-300',
          defaultIcon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        }
      default:
        return {
          container: 'bg-brand-platinum-500/10 border-brand-platinum-500/30',
          icon: 'text-brand-platinum-400',
          title: 'text-brand-platinum-300',
          defaultIcon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        }
    }
  }

  const styles = getTypeStyles(type)

  return (
    <motion.div
      className={`relative rounded-lg border p-4 ${styles.container}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start space-x-3">
        <div className={`flex-shrink-0 ${styles.icon}`}>
          {icon || styles.defaultIcon}
        </div>
        
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={`text-sm font-medium mb-2 ${styles.title}`}>
              {title}
            </h4>
          )}
          <div className="text-sm text-gray-300 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  )
}




