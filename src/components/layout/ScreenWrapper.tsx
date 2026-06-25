import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ScreenWrapperProps {
  children: ReactNode
  className?: string
}

export function ScreenWrapper({ children, className = '' }: ScreenWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`min-h-full flex flex-col px-6 py-10 md:px-12 md:py-14 max-w-5xl mx-auto w-full ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-farm-night via-farm-dark to-farm-mid" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-farm-green/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-farm-gold/8 blur-[100px]" />
      <div className="absolute inset-0 grain-overlay opacity-60" />
    </div>
  )
}
