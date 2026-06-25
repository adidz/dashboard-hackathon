import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScreenWrapper } from '../layout/ScreenWrapper'
import { TypewriterText } from '../ui/TypewriterText'
import type { NarrativeChapter, SimulationResult } from '../../types'
import { formatCurrency } from '../../engine/simulate'

interface ResultsScreenProps {
  result: SimulationResult
  chapters: NarrativeChapter[]
  advisorTip: string
  onRestart: () => void
}

const gradeColors = {
  Excellent: 'text-farm-light',
  Good: 'text-farm-gold',
  Fair: 'text-farm-wheat',
  Poor: 'text-red-300',
}

export function ResultsScreen({ result, chapters, advisorTip, onRestart }: ResultsScreenProps) {
  const [chapterIndex, setChapterIndex] = useState(0)
  const [typingDone, setTypingDone] = useState(false)
  const isLastChapter = chapterIndex >= chapters.length - 1

  const handleNext = () => {
    if (isLastChapter) return
    setTypingDone(false)
    setChapterIndex((i) => i + 1)
  }

  return (
    <ScreenWrapper>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-8 p-6 rounded-2xl border border-farm-gold/20 bg-farm-mid/30 backdrop-blur-sm"
      >
        <p className="text-xs uppercase tracking-wider text-farm-muted mb-2">Season Outcome</p>
        <div className="flex flex-wrap items-end gap-6">
          <div>
            <p className={`font-serif text-4xl md:text-5xl ${gradeColors[result.grade]}`}>
              {result.grade}
            </p>
            <p className="text-farm-muted text-sm mt-1">Overall Grade</p>
          </div>
          <div>
            <p className="font-serif text-3xl text-farm-cream">{formatCurrency(result.totalProfit)}</p>
            <p className="text-farm-muted text-sm mt-1">Net Profit · {result.profitMargin}% margin</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-farm-green/20">
          {[
            { label: 'Risk', value: `${result.riskScore}/100`, icon: '⚡' },
            { label: 'Sustainability', value: `${result.sustainabilityScore}/100`, icon: '🌍' },
            { label: 'Yield', value: `${result.yieldPerAcre} bu/ac`, icon: '📊' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="text-lg">{stat.icon}</span>
              <p className="text-farm-cream font-semibold text-sm mt-1">{stat.value}</p>
              <p className="text-farm-muted text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={chapterIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
          className="flex-1"
        >
          <p className="text-farm-gold text-sm tracking-wider uppercase mb-3">
            {chapters[chapterIndex].title}
          </p>
          <div className="text-farm-cream/90 text-base md:text-lg">
            <TypewriterText
              text={chapters[chapterIndex].content}
              speed={12}
              onComplete={() => setTypingDone(true)}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {isLastChapter && typingDone && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 rounded-xl border border-farm-green/30 bg-farm-green/10"
        >
          <p className="text-xs uppercase tracking-wider text-farm-light mb-1">💡 AI Advisor Tip</p>
          <p className="text-sm text-farm-cream/90">{advisorTip}</p>
        </motion.div>
      )}

      <div className="mt-8 flex flex-wrap gap-4">
        {!isLastChapter && typingDone && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={handleNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-farm-gold to-farm-wheat text-farm-night"
          >
            Next Chapter →
          </motion.button>
        )}
        {isLastChapter && typingDone && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onRestart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full font-semibold border border-farm-green/40 text-farm-cream hover:bg-farm-mid/60 transition-colors"
          >
            ↺ Run Another Season
          </motion.button>
        )}
      </div>
    </ScreenWrapper>
  )
}
