import { motion } from 'framer-motion'

interface ContinueButtonProps {
  onClick: () => void
  disabled?: boolean
  label?: string
}

export function ContinueButton({ onClick, disabled, label = 'Continue →' }: ContinueButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: disabled ? 0.4 : 1, y: 0 }}
      transition={{ delay: 0.3 }}
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      className={`
        mt-8 px-8 py-4 rounded-full font-semibold text-farm-night text-base
        bg-gradient-to-r from-farm-gold to-farm-wheat
        shadow-lg shadow-farm-gold/20
        disabled:cursor-not-allowed disabled:shadow-none
        transition-shadow hover:shadow-farm-gold/40
      `}
    >
      {label}
    </motion.button>
  )
}
