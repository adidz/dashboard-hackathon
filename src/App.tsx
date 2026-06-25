import { useState, useCallback, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { AmbientBackground } from './components/layout/ScreenWrapper'
import { OpeningScreen } from './components/screens/OpeningScreen'
import { FarmProfileScreen } from './components/screens/FarmProfileScreen'
import { FarmPreviewScreen } from './components/screens/FarmPreviewScreen'
import { CropSelectionScreen } from './components/screens/CropSelectionScreen'
import { StrategyScreen } from './components/screens/StrategyScreen'
import { MarketTimingScreen } from './components/screens/MarketTimingScreen'
import { SimulatingScreen } from './components/screens/SimulatingScreen'
import { ResultsScreen } from './components/screens/ResultsScreen'
import { FERTILIZER_STRATEGIES, IRRIGATION_STRATEGIES } from './data/gameData'
import { runSimulation } from './engine/simulate'
import { generateNarrative, generateAdvisorTip } from './engine/narrative'
import type { FarmProfile, MarketTiming, SimulationChoices, Step, StrategyLevel } from './types'

const SETUP_STEPS = 5

export default function App() {
  const [step, setStep] = useState<Step>('opening')
  const [profile, setProfile] = useState<FarmProfile | null>(null)
  const [cropId, setCropId] = useState<string | null>(null)
  const [fertilizer, setFertilizer] = useState<StrategyLevel | null>(null)
  const [irrigation, setIrrigation] = useState<StrategyLevel | null>(null)
  const [marketTiming, setMarketTiming] = useState<MarketTiming | null>(null)

  const choices = useMemo<SimulationChoices | null>(() => {
    if (!profile || !cropId || !fertilizer || !irrigation || !marketTiming) return null
    return { profile, cropId, fertilizer, irrigation, marketTiming }
  }, [profile, cropId, fertilizer, irrigation, marketTiming])

  const simulation = useMemo(() => {
    if (!choices) return null
    return runSimulation(choices)
  }, [choices])

  const chapters = useMemo(() => {
    if (!choices || !simulation) return []
    return generateNarrative(choices, simulation)
  }, [choices, simulation])

  const advisorTip = useMemo(() => {
    if (!choices || !simulation) return ''
    return generateAdvisorTip(choices, simulation)
  }, [choices, simulation])

  const reset = useCallback(() => {
    setStep('opening')
    setProfile(null)
    setCropId(null)
    setFertilizer(null)
    setIrrigation(null)
    setMarketTiming(null)
  }, [])

  const handleSimulationComplete = useCallback(() => {
    setStep('results')
  }, [])

  return (
    <>
      <AmbientBackground />
      <AnimatePresence mode="wait">
        {step === 'opening' && (
          <OpeningScreen key="opening" onStart={() => setStep('profile')} />
        )}
        {step === 'profile' && (
          <FarmProfileScreen
            key="profile"
            stepIndex={0}
            totalSteps={SETUP_STEPS}
            onContinue={(p) => { setProfile(p); setStep('farmPreview') }}
          />
        )}
        {step === 'farmPreview' && profile && (
          <FarmPreviewScreen
            key="farmPreview"
            profile={profile}
            onContinue={() => setStep('crop')}
          />
        )}
        {step === 'crop' && (
          <CropSelectionScreen
            key="crop"
            stepIndex={1}
            totalSteps={SETUP_STEPS}
            onContinue={(id) => { setCropId(id); setStep('fertilizer') }}
          />
        )}
        {step === 'fertilizer' && (
          <StrategyScreen
            key="fertilizer"
            title="Fertilizer Strategy"
            subtitle="How aggressively will you feed your crops? More inputs mean higher costs — and higher potential."
            strategies={FERTILIZER_STRATEGIES}
            stepIndex={2}
            totalSteps={SETUP_STEPS}
            onContinue={(c) => { setFertilizer(c); setStep('irrigation') }}
          />
        )}
        {step === 'irrigation' && (
          <StrategyScreen
            key="irrigation"
            title="Irrigation Strategy"
            subtitle="Water is your insurance policy. How much control do you want over moisture?"
            strategies={IRRIGATION_STRATEGIES}
            stepIndex={3}
            totalSteps={SETUP_STEPS}
            onContinue={(c) => { setIrrigation(c); setStep('market') }}
          />
        )}
        {step === 'market' && (
          <MarketTimingScreen
            key="market"
            stepIndex={4}
            totalSteps={SETUP_STEPS}
            onContinue={(c) => { setMarketTiming(c); setStep('simulating') }}
          />
        )}
        {step === 'simulating' && (
          <SimulatingScreen key="simulating" onComplete={handleSimulationComplete} />
        )}
        {step === 'results' && simulation && (
          <ResultsScreen
            key="results"
            result={simulation}
            chapters={chapters}
            advisorTip={advisorTip}
            onRestart={reset}
          />
        )}
      </AnimatePresence>
    </>
  )
}
