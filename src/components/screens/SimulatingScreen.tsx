import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScreenWrapper } from '../layout/ScreenWrapper'

const MESSAGES = [
  'Planting seeds across your fields…',
  'Monitoring weather patterns…',
  'Calculating nutrient uptake…',
  'Tracking commodity markets…',
  'Your AI advisor is writing your season story…',
]

interface SimulatingScreenProps {
  onComplete: () => void
}

export function SimulatingScreen({ onComplete }: SimulatingScreenProps) {
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length)
    }, 1800)
    const doneTimer = setTimeout(onComplete, 5500)
    return () => {
      clearInterval(msgTimer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <ScreenWrapper className="justify-center items-center text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
        className="text-5xl mb-8"
      >
        🌾
      </motion.div>

      <h2 className="font-serif text-2xl md:text-3xl text-farm-cream mb-4">
        Simulating Your Season
      </h2>

      <div className="h-8 relative w-full max-w-sm">
        <AnimatePresence mode="wait">
          <motion.p
            key={msgIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-farm-muted absolute inset-x-0"
          >
            {MESSAGES[msgIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex gap-2 justify-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-farm-gold"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
          />
        ))}
      </div>
    </ScreenWrapper>
  )
}
