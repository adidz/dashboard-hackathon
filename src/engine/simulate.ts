import type { SimulationChoices, SimulationResult } from '../types'
import {
  FARM_SIZES,
  FERTILIZER_STRATEGIES,
  getCropById,
  getStrategyById,
  IRRIGATION_STRATEGIES,
  MARKET_OPTIONS,
} from '../data/gameData'

const WEATHER_EVENTS = [
  { text: 'A mild spring gave way to ideal summer conditions — your crops thrived.', yieldMod: 1.05, riskMod: -5 },
  { text: 'Late-season drought stressed your fields during the critical grain-fill period.', yieldMod: 0.88, riskMod: 15 },
  { text: 'An unexpected early frost caught the region off guard, damaging late-maturing fields.', yieldMod: 0.82, riskMod: 20 },
  { text: 'Perfect rainfall timing throughout the season — nature cooperated beautifully.', yieldMod: 1.08, riskMod: -8 },
  { text: 'Heavy spring rains delayed planting, shortening your growing window.', yieldMod: 0.93, riskMod: 10 },
  { text: 'A heat dome settled over the region in July, testing every crop\'s resilience.', yieldMod: 0.9, riskMod: 12 },
]

const MARKET_EVENTS = [
  { text: 'Global demand surged, pushing commodity prices above seasonal averages.', priceMod: 1.1 },
  { text: 'A bumper crop across the region flooded local markets, softening prices.', priceMod: 0.92 },
  { text: 'Export disruptions created supply tightness — buyers paid premium prices.', priceMod: 1.08 },
  { text: 'Markets remained steady, trading within expected seasonal ranges.', priceMod: 1.0 },
  { text: 'Trade policy shifts introduced uncertainty, widening price volatility.', priceMod: 0.96 },
]

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function runSimulation(choices: SimulationChoices): SimulationResult {
  const crop = getCropById(choices.cropId)
  const fertilizer = getStrategyById(FERTILIZER_STRATEGIES, choices.fertilizer)
  const irrigation = getStrategyById(IRRIGATION_STRATEGIES, choices.irrigation)
  const market = MARKET_OPTIONS.find((m) => m.id === choices.marketTiming) ?? MARKET_OPTIONS[0]
  const size = FARM_SIZES.find((s) => s.id === choices.profile.farmSize) ?? FARM_SIZES[1]

  const weather = pickRandom(WEATHER_EVENTS)
  const marketEvent = pickRandom(MARKET_EVENTS)

  const farmTypeYieldMod =
    choices.profile.farmType === 'specialty' ? 0.95 :
    choices.profile.farmType === 'vegetable' ? 1.02 :
    choices.profile.farmType === 'mixed' ? 1.0 : 1.0

  const scaleEfficiency =
    choices.profile.farmSize === 'large' ? 0.97 :
    choices.profile.farmSize === 'small' ? 1.03 : 1.0

  const yieldPerAcre =
    crop.baseYieldPerAcre *
    fertilizer.yieldMultiplier *
    irrigation.yieldMultiplier *
    weather.yieldMod *
    farmTypeYieldMod *
    scaleEfficiency

  const pricePerUnit =
    crop.basePricePerBushel *
    market.priceMultiplier *
    marketEvent.priceMod

  const inputCostPerAcre =
    crop.inputCostPerAcre * fertilizer.costMultiplier +
    irrigation.costMultiplier +
    (choices.marketTiming === 'hold' ? 25 : 0)

  const revenuePerAcre = yieldPerAcre * pricePerUnit
  const profitPerAcre = revenuePerAcre - inputCostPerAcre
  const totalProfit = profitPerAcre * size.acres
  const totalRevenue = revenuePerAcre * size.acres
  const totalInputCost = inputCostPerAcre * size.acres
  const totalYield = yieldPerAcre * size.acres
  const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0

  let riskScore =
    crop.riskScore +
    fertilizer.riskModifier +
    irrigation.riskModifier +
    market.riskModifier +
    weather.riskMod
  riskScore = Math.max(5, Math.min(95, riskScore))

  const sustainabilityScore = Math.round(
    100 -
    (fertilizer.costMultiplier - 0.75) * 30 -
    (irrigation.costMultiplier / 95) * 25 -
    (choices.fertilizer === 'aggressive' ? 15 : 0) +
    (choices.irrigation === 'conservative' ? 10 : 0) +
    (choices.profile.farmType === 'mixed' ? 8 : 0)
  )

  const grade: SimulationResult['grade'] =
    profitMargin >= 35 ? 'Excellent' :
    profitMargin >= 20 ? 'Good' :
    profitMargin >= 5 ? 'Fair' : 'Poor'

  return {
    acres: size.acres,
    yieldPerAcre: Math.round(yieldPerAcre * 10) / 10,
    totalYield: Math.round(totalYield),
    revenuePerAcre: Math.round(revenuePerAcre),
    totalRevenue: Math.round(totalRevenue),
    inputCostPerAcre: Math.round(inputCostPerAcre),
    totalInputCost: Math.round(totalInputCost),
    profitPerAcre: Math.round(profitPerAcre),
    totalProfit: Math.round(totalProfit),
    profitMargin: Math.round(profitMargin * 10) / 10,
    sustainabilityScore: Math.max(20, Math.min(100, sustainabilityScore)),
    riskScore: Math.round(riskScore),
    weatherEvent: weather.text,
    marketEvent: marketEvent.text,
    grade,
  }
}

export function formatCurrency(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}
