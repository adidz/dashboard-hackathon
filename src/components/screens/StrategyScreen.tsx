import { useState } from 'react'
import { ScreenWrapper } from '../layout/ScreenWrapper'
import { ProgressBar } from '../ui/ProgressBar'
import { OptionCard } from '../ui/OptionCard'
import { ContinueButton } from '../ui/ContinueButton'
import { FERTILIZER_STRATEGIES } from '../../data/gameData'
import type { StrategyLevel } from '../../types'

interface StrategyScreenProps {
  title: string
  subtitle: string
  strategies: typeof FERTILIZER_STRATEGIES
  onContinue: (choice: StrategyLevel) => void
  stepIndex: number
  totalSteps: number
}

export function StrategyScreen({
  title,
  subtitle,
  strategies,
  onContinue,
  stepIndex,
  totalSteps,
}: StrategyScreenProps) {
  const [selected, setSelected] = useState<StrategyLevel | null>(null)

  const icons: Record<StrategyLevel, string> = {
    conservative: '🌱',
    balanced: '⚖️',
    aggressive: '🚀',
  }

  return (
    <ScreenWrapper>
      <ProgressBar current={stepIndex} total={totalSteps} />

      <h2 className="font-serif text-3xl md:text-4xl text-farm-cream mb-2">{title}</h2>
      <p className="text-farm-muted mb-8 max-w-lg">{subtitle}</p>

      <div className="grid gap-4">
        {strategies.map((strategy, i) => (
          <OptionCard
            key={strategy.id}
            emoji={icons[strategy.id]}
            title={strategy.title}
            subtitle={strategy.subtitle}
            description={strategy.description}
            selected={selected === strategy.id}
            onClick={() => setSelected(strategy.id)}
            delay={i * 0.1}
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
