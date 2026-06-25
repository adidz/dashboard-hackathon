export type FarmType = 'grain' | 'mixed' | 'vegetable' | 'specialty'
export type FarmSize = 'small' | 'medium' | 'large'
export type StrategyLevel = 'conservative' | 'balanced' | 'aggressive'
export type MarketTiming = 'harvest' | 'hold' | 'forward'

export type Step =
  | 'opening'
  | 'profile'
  | 'farmPreview'
  | 'crop'
  | 'fertilizer'
  | 'irrigation'
  | 'market'
  | 'simulating'
  | 'results'

export interface FarmProfile {
  farmType: FarmType
  farmSize: FarmSize
}

export interface Crop {
  id: string
  name: string
  emoji: string
  expectedYield: string
  avgPrice: string
  riskLevel: 'Low' | 'Medium' | 'High'
  riskScore: number
  baseYieldPerAcre: number
  basePricePerBushel: number
  inputCostPerAcre: number
}

export interface Strategy {
  id: StrategyLevel
  title: string
  subtitle: string
  costMultiplier: number
  yieldMultiplier: number
  riskModifier: number
  description: string
}

export interface SimulationChoices {
  profile: FarmProfile
  cropId: string
  fertilizer: StrategyLevel
  irrigation: StrategyLevel
  marketTiming: MarketTiming
}

export interface SimulationResult {
  acres: number
  yieldPerAcre: number
  totalYield: number
  revenuePerAcre: number
  totalRevenue: number
  inputCostPerAcre: number
  totalInputCost: number
  profitPerAcre: number
  totalProfit: number
  profitMargin: number
  sustainabilityScore: number
  riskScore: number
  weatherEvent: string
  marketEvent: string
  grade: 'Excellent' | 'Good' | 'Fair' | 'Poor'
}

export interface NarrativeChapter {
  title: string
  content: string
}
