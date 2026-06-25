import { motion } from 'framer-motion'
import { ScreenWrapper } from '../layout/ScreenWrapper'

interface OpeningScreenProps {
  onStart: () => void
}

export function OpeningScreen({ onStart }: OpeningScreenProps) {
  return (
    <ScreenWrapper className="justify-center items-center text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 text-6xl md:text-7xl"
      >
        🌾
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-farm-gold text-sm tracking-[0.3em] uppercase mb-4"
      >
        AI Farm Profit Simulator
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="font-serif text-4xl md:text-6xl text-farm-cream leading-tight mb-6"
      >
        Welcome to Your<br />Farm Season
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="text-farm-muted text-lg md:text-xl max-w-md leading-relaxed mb-10"
      >
        Every decision changes your harvest.
        <br />
        <span className="text-farm-cream/80 italic font-serif">Choose wisely.</span>
      </motion.p>

      <motion.button
        type="button"
        onClick={onStart}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="group flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-lg
          bg-gradient-to-r from-farm-gold to-farm-wheat text-farm-night
          shadow-xl shadow-farm-gold/25 hover:shadow-farm-gold/40 transition-shadow"
      >
        <span className="text-xl group-hover:translate-x-0.5 transition-transform">▶</span>
        Start Simulation
      </motion.button>
    </ScreenWrapper>
  )
}
