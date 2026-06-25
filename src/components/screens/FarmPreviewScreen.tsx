import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FarmScene } from '../farm3d/FarmScene'
import { getFarmDimensions, getFarmLabel } from '../farm3d/farmConfig'
import { FARM_TYPES, FARM_SIZES } from '../../data/gameData'
import type { FarmProfile } from '../../types'

interface FarmPreviewScreenProps {
  profile: FarmProfile
  onContinue: () => void
}

export function FarmPreviewScreen({ profile, onContinue }: FarmPreviewScreenProps) {
  const [revealed, setRevealed] = useState(false)
  const dims = getFarmDimensions(profile)
  const labels = getFarmLabel(profile)
  const farmType = FARM_TYPES.find((t) => t.id === profile.farmType)!
  const farmSize = FARM_SIZES.find((s) => s.id === profile.farmSize)!

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-20 flex flex-col"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-farm-night/40 via-transparent to-farm-night/90 pointer-events-none z-10" />

      <div className="flex-1 relative min-h-0">
        <FarmScene profile={profile} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 40 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 px-6 pb-10 pt-6 md:px-12 text-center"
      >
        <p className="text-farm-gold text-sm tracking-[0.25em] uppercase mb-2">
          {farmType.emoji} Farm Generated
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-farm-cream mb-2">
          {labels.title}
        </h2>
        <p className="text-farm-muted max-w-lg mx-auto mb-4">
          {labels.subtitle}
        </p>

        <div className="flex justify-center gap-6 mb-8 text-sm">
          <div className="text-center">
            <p className="text-farm-cream font-semibold">{dims.acres.toLocaleString()}</p>
            <p className="text-farm-muted text-xs">Acres</p>
          </div>
          <div className="w-px bg-farm-green/30" />
          <div className="text-center">
            <p className="text-farm-cream font-semibold">{dims.plotCount}</p>
            <p className="text-farm-muted text-xs">Field Plots</p>
          </div>
          <div className="w-px bg-farm-green/30" />
          <div className="text-center">
            <p className="text-farm-cream font-semibold">{farmSize.label}</p>
            <p className="text-farm-muted text-xs">Scale</p>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={onContinue}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-10 py-4 rounded-full font-semibold text-farm-night text-base
            bg-gradient-to-r from-farm-gold to-farm-wheat shadow-lg shadow-farm-gold/25"
        >
          Explore Your Land →
        </motion.button>

        <p className="text-farm-muted/60 text-xs mt-4">Cinematic flyover · Scene scales to your farm size</p>
      </motion.div>
    </motion.div>
  )
}
