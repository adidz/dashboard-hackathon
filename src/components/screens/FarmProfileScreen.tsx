import { useState } from 'react'
import { ScreenWrapper } from '../layout/ScreenWrapper'
import { ProgressBar } from '../ui/ProgressBar'
import { OptionCard } from '../ui/OptionCard'
import { ContinueButton } from '../ui/ContinueButton'
import { FARM_SIZES, FARM_TYPES } from '../../data/gameData'
import type { FarmProfile } from '../../types'

interface FarmProfileScreenProps {
  onContinue: (profile: FarmProfile) => void
  stepIndex: number
  totalSteps: number
}

export function FarmProfileScreen({ onContinue, stepIndex, totalSteps }: FarmProfileScreenProps) {
  const [farmType, setFarmType] = useState<FarmProfile['farmType'] | null>(null)
  const [farmSize, setFarmSize] = useState<FarmProfile['farmSize'] | null>(null)

  return (
    <ScreenWrapper>
      <ProgressBar current={stepIndex} total={totalSteps} />

      <h2 className="font-serif text-3xl md:text-4xl text-farm-cream mb-2">
        Tell us about your farm
      </h2>
      <p className="text-farm-muted mb-8 max-w-lg">
        Your operation's scale and focus shape every decision that follows.
      </p>

      <p className="text-xs uppercase tracking-wider text-farm-muted mb-3">Farm Type</p>
      <div className="grid gap-3 md:grid-cols-2 mb-8">
        {FARM_TYPES.map((type, i) => (
          <OptionCard
            key={type.id}
            emoji={type.emoji}
            title={type.label}
            description={type.description}
            selected={farmType === type.id}
            onClick={() => setFarmType(type.id)}
            delay={i * 0.08}
          />
        ))}
      </div>

      <p className="text-xs uppercase tracking-wider text-farm-muted mb-3">Farm Size</p>
      <div className="grid gap-3 md:grid-cols-3">
        {FARM_SIZES.map((size, i) => (
          <OptionCard
            key={size.id}
            title={size.label}
            subtitle={size.description}
            selected={farmSize === size.id}
            onClick={() => setFarmSize(size.id)}
            delay={0.3 + i * 0.08}
          />
        ))}
      </div>

      <ContinueButton
        disabled={!farmType || !farmSize}
        onClick={() => onContinue({ farmType: farmType!, farmSize: farmSize! })}
      />
    </ScreenWrapper>
  )
}
