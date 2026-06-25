import type { Crop, FarmType, Strategy } from '../types'

export const FARM_TYPES: { id: FarmType; label: string; emoji: string; description: string }[] = [
  { id: 'grain', label: 'Grain Farm', emoji: '🌾', description: 'Wheat, barley, and cereals across open plains' },
  { id: 'mixed', label: 'Mixed Farm', emoji: '🚜', description: 'Diverse crops and livestock integration' },
  { id: 'vegetable', label: 'Vegetable Farm', emoji: '🥬', description: 'Fresh produce for local and regional markets' },
  { id: 'specialty', label: 'Specialty Crop Farm', emoji: '🫐', description: 'High-value niche crops with premium pricing' },
]

export const FARM_SIZES = [
  { id: 'small' as const, label: 'Small', acres: 100, description: '100 acres — family operation' },
  { id: 'medium' as const, label: 'Medium', acres: 500, description: '500 acres — commercial scale' },
  { id: 'large' as const, label: 'Large', acres: 1000, description: '1,000+ acres — enterprise farming' },
]

export const CROPS: Crop[] = [
  {
    id: 'wheat',
    name: 'Wheat',
    emoji: '🌾',
    expectedYield: '45 bu/acre',
    avgPrice: '$7.20/bu',
    riskLevel: 'Low',
    riskScore: 25,
    baseYieldPerAcre: 45,
    basePricePerBushel: 7.2,
    inputCostPerAcre: 180,
  },
  {
    id: 'canola',
    name: 'Canola',
    emoji: '💛',
    expectedYield: '35 bu/acre',
    avgPrice: '$12.50/bu',
    riskLevel: 'Medium',
    riskScore: 45,
    baseYieldPerAcre: 35,
    basePricePerBushel: 12.5,
    inputCostPerAcre: 220,
  },
  {
    id: 'corn',
    name: 'Corn',
    emoji: '🌽',
    expectedYield: '165 bu/acre',
    avgPrice: '$4.80/bu',
    riskLevel: 'Medium',
    riskScore: 40,
    baseYieldPerAcre: 165,
    basePricePerBushel: 4.8,
    inputCostPerAcre: 250,
  },
  {
    id: 'soybeans',
    name: 'Soybeans',
    emoji: '🫘',
    expectedYield: '48 bu/acre',
    avgPrice: '$11.40/bu',
    riskLevel: 'Medium',
    riskScore: 42,
    baseYieldPerAcre: 48,
    basePricePerBushel: 11.4,
    inputCostPerAcre: 200,
  },
  {
    id: 'barley',
    name: 'Barley',
    emoji: '🌿',
    expectedYield: '65 bu/acre',
    avgPrice: '$5.60/bu',
    riskLevel: 'Low',
    riskScore: 30,
    baseYieldPerAcre: 65,
    basePricePerBushel: 5.6,
    inputCostPerAcre: 160,
  },
]

export const FERTILIZER_STRATEGIES: Strategy[] = [
  {
    id: 'conservative',
    title: 'Conservative',
    subtitle: 'Lower cost · Lower yield',
    costMultiplier: 0.75,
    yieldMultiplier: 0.88,
    riskModifier: -5,
    description: 'Minimal inputs, rely on soil reserves. Saves money but caps potential.',
  },
  {
    id: 'balanced',
    title: 'Balanced',
    subtitle: 'Moderate cost · Stable yield',
    costMultiplier: 1.0,
    yieldMultiplier: 1.0,
    riskModifier: 0,
    description: 'Industry-standard nutrient program. Predictable results season after season.',
  },
  {
    id: 'aggressive',
    title: 'Aggressive',
    subtitle: 'High cost · Maximum yield potential',
    costMultiplier: 1.35,
    yieldMultiplier: 1.18,
    riskModifier: 8,
    description: 'Premium fertilizers and split applications. Push every acre to its limit.',
  },
]

export const IRRIGATION_STRATEGIES: Strategy[] = [
  {
    id: 'conservative',
    title: 'Rain-Fed',
    subtitle: 'No irrigation · Weather dependent',
    costMultiplier: 0,
    yieldMultiplier: 0.92,
    riskModifier: 15,
    description: 'Trust the skies. Zero water costs, but drought can devastate your harvest.',
  },
  {
    id: 'balanced',
    title: 'Supplemental',
    subtitle: 'Moderate cost · Stable yields',
    costMultiplier: 45,
    yieldMultiplier: 1.05,
    riskModifier: -5,
    description: 'Irrigate during critical growth stages. Insurance against dry spells.',
  },
  {
    id: 'aggressive',
    title: 'Full Irrigation',
    subtitle: 'High cost · Drought resistant',
    costMultiplier: 95,
    yieldMultiplier: 1.12,
    riskModifier: -12,
    description: 'Complete water control. Maximum yield consistency, even in dry years.',
  },
]

export const MARKET_OPTIONS = [
  {
    id: 'harvest' as const,
    title: 'Sell at Harvest',
    subtitle: 'Immediate cash · Average price',
    emoji: '📦',
    priceMultiplier: 1.0,
    riskModifier: 0,
    description: 'Move grain quickly. Cash in hand, but you miss potential price rallies.',
  },
  {
    id: 'hold' as const,
    title: 'Hold for Spring',
    subtitle: 'Storage costs · Higher potential',
    emoji: '🏦',
    priceMultiplier: 1.12,
    riskModifier: 20,
    description: 'Store and wait for better prices. Reward comes with storage and market risk.',
  },
  {
    id: 'forward' as const,
    title: 'Forward Contract',
    subtitle: 'Locked price · Guaranteed revenue',
    emoji: '📝',
    priceMultiplier: 0.94,
    riskModifier: -15,
    description: 'Lock in a price before harvest. Sleep well, but cap your upside.',
  },
]

export function getCropById(id: string): Crop {
  return CROPS.find((c) => c.id === id) ?? CROPS[0]
}

export function getStrategyById(strategies: Strategy[], id: string): Strategy {
  return strategies.find((s) => s.id === id) ?? strategies[1]
}
