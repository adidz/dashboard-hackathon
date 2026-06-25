import { motion } from 'framer-motion'

interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = ((current + 1) / total) * 100

  return (
    <div className="mb-8">
      <div className="flex justify-between text-xs text-farm-muted mb-2 tracking-wider uppercase">
        <span>Season Setup</span>
        <span>Step {current + 1} of {total}</span>
      </div>
      <div className="h-1 bg-farm-mid/60 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-farm-green to-farm-gold rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
