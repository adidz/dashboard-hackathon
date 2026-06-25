import { useState } from 'react'
import { ScreenWrapper } from '../layout/ScreenWrapper'
import { ProgressBar } from '../ui/ProgressBar'
import { OptionCard } from '../ui/OptionCard'
import { ContinueButton } from '../ui/ContinueButton'
import { CROPS } from '../../data/gameData'

interface CropSelectionScreenProps {
  onContinue: (cropId: string) => void
  stepIndex: number
  totalSteps: number
}

const riskColors = {
  Low: 'bg-farm-green/30 text-farm-light',
  Medium: 'bg-farm-gold/20 text-farm-wheat',
  High: 'bg-red-500/20 text-red-300',
}

export function CropSelectionScreen({ onContinue, stepIndex, totalSteps }: CropSelectionScreenProps) {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <ScreenWrapper>
      <ProgressBar current={stepIndex} total={totalSteps} />

      <h2 className="font-serif text-3xl md:text-4xl text-farm-cream mb-2">
        Choose your crop
      </h2>
      <p className="text-farm-muted mb-8 max-w-lg">
        Each crop carries its own yield potential, market price, and risk profile.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {CROPS.map((crop, i) => (
          <OptionCard
            key={crop.id}
            emoji={crop.emoji}
            title={crop.name}
            subtitle={`${crop.expectedYield} · ${crop.avgPrice}`}
            badge={`${crop.riskLevel} Risk`}
            badgeColor={riskColors[crop.riskLevel]}
            selected={selected === crop.id}
            onClick={() => setSelected(crop.id)}
            delay={i * 0.07}
          />
        ))}
      </div>

      <ContinueButton
        disabled={!selected}
        onClick={() => onContinue(selected!)}
      />
    </ScreenWrapper>
  )
}
