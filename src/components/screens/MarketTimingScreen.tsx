import { useState } from 'react'
import { ScreenWrapper } from '../layout/ScreenWrapper'
import { ProgressBar } from '../ui/ProgressBar'
import { OptionCard } from '../ui/OptionCard'
import { ContinueButton } from '../ui/ContinueButton'
import { MARKET_OPTIONS } from '../../data/gameData'
import type { MarketTiming } from '../../types'

interface MarketTimingScreenProps {
  onContinue: (choice: MarketTiming) => void
  stepIndex: number
  totalSteps: number
}

export function MarketTimingScreen({ onContinue, stepIndex, totalSteps }: MarketTimingScreenProps) {
  const [selected, setSelected] = useState<MarketTiming | null>(null)

  return (
    <ScreenWrapper>
      <ProgressBar current={stepIndex} total={totalSteps} />

      <h2 className="font-serif text-3xl md:text-4xl text-farm-cream mb-2">
        How will you sell?
      </h2>
      <p className="text-farm-muted mb-8 max-w-lg">
        Marketing strategy can make or break a good harvest. When do you move your grain?
      </p>

      <div className="grid gap-4">
        {MARKET_OPTIONS.map((option, i) => (
          <OptionCard
            key={option.id}
            emoji={option.emoji}
            title={option.title}
            subtitle={option.subtitle}
            description={option.description}
            selected={selected === option.id}
            onClick={() => setSelected(option.id)}
            delay={i * 0.1}
          />
        ))}
      </div>

      <ContinueButton
        disabled={!selected}
        label="Run Season →"
        onClick={() => onContinue(selected!)}
      />
    </ScreenWrapper>
  )
}
