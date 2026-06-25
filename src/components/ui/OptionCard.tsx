import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface OptionCardProps {
  selected?: boolean
  onClick: () => void
  emoji?: string
  title: string
  subtitle?: string
  description?: string
  badge?: string
  badgeColor?: string
  children?: ReactNode
  delay?: number
}

export function OptionCard({
  selected,
  onClick,
  emoji,
  title,
  subtitle,
  description,
  badge,
  badgeColor = 'bg-farm-green/30 text-farm-light',
  children,
  delay = 0,
}: OptionCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative text-left w-full p-5 md:p-6 rounded-2xl border transition-colors duration-300
        backdrop-blur-sm cursor-pointer group
        ${selected
          ? 'border-farm-gold bg-farm-gold/10 shadow-lg shadow-farm-gold/10'
          : 'border-farm-green/20 bg-farm-mid/40 hover:border-farm-green/50 hover:bg-farm-mid/60'
        }
      `}
    >
      {selected && (
        <motion.div
          layoutId="selection-ring"
          className="absolute inset-0 rounded-2xl ring-2 ring-farm-gold/50 pointer-events-none"
        />
      )}

      <div className="flex items-start gap-4">
        {emoji && (
          <span className="text-3xl md:text-4xl shrink-0 animate-float" style={{ animationDelay: `${delay * 100}ms` }}>
            {emoji}
          </span>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-lg text-farm-cream">{title}</h3>
            {badge && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeColor}`}>
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-farm-gold/90 mt-0.5">{subtitle}</p>
          )}
          {description && (
            <p className="text-sm text-farm-muted mt-2 leading-relaxed">{description}</p>
          )}
          {children}
        </div>
      </div>
    </motion.button>
  )
}
