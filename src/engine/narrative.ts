import type { NarrativeChapter, SimulationChoices, SimulationResult } from '../types'
import { FARM_SIZES, FARM_TYPES, getCropById, getStrategyById, FERTILIZER_STRATEGIES, IRRIGATION_STRATEGIES, MARKET_OPTIONS } from '../data/gameData'
import { formatCurrency } from './simulate'

export function generateNarrative(
  choices: SimulationChoices,
  result: SimulationResult
): NarrativeChapter[] {
  const crop = getCropById(choices.cropId)
  const farmType = FARM_TYPES.find((f) => f.id === choices.profile.farmType)!
  const farmSize = FARM_SIZES.find((s) => s.id === choices.profile.farmSize)!
  const fertilizer = getStrategyById(FERTILIZER_STRATEGIES, choices.fertilizer)
  const irrigation = getStrategyById(IRRIGATION_STRATEGIES, choices.irrigation)
  const market = MARKET_OPTIONS.find((m) => m.id === choices.marketTiming)!

  const profitTone =
    result.grade === 'Excellent' ? 'Your instincts were sharp this season.' :
    result.grade === 'Good' ? 'Solid decisions carried you through a competitive year.' :
    result.grade === 'Fair' ? 'You survived, but margins were tighter than you\'d hoped.' :
    'This season tested your resilience — and your balance sheet.'

  const sustainabilityTone =
    result.sustainabilityScore >= 75 ? 'Your land stewardship choices will pay dividends for years to come.' :
    result.sustainabilityScore >= 50 ? 'There\'s room to improve sustainability without sacrificing profit.' :
    'Heavy input use boosted yields today, but soil health may suffer tomorrow.'

  return [
    {
      title: 'Chapter 1 · The Season Begins',
      content: `You stand at the edge of your ${farmSize.description.toLowerCase()}, a ${farmType.label.toLowerCase()} stretching toward the horizon. This year, you've committed to ${crop.name} — ${crop.emoji} a crop with ${crop.riskLevel.toLowerCase()} market risk but strong regional demand.

Your agronomist nods as you review the plan. "${fertilizer.title} fertility, ${irrigation.title.toLowerCase()} water strategy, and a ${market.title.toLowerCase()} approach." Every choice is locked in. Now, nature and the markets will have their say.`,
    },
    {
      title: 'Chapter 2 · Weather & Growth',
      content: `Spring planting goes smoothly. Weeks pass. Then the season unfolds:

${result.weatherEvent}

Your ${fertilizer.title.toLowerCase()} fertilizer program ${choices.fertilizer === 'aggressive' ? 'pushed plants hard during vegetative growth' : choices.fertilizer === 'conservative' ? 'conserved nutrients early, leaving some yield on the table' : 'delivered steady nutrition when crops needed it most'}. ${irrigation.title === 'Rain-Fed' ? 'Without irrigation, every cloud mattered.' : irrigation.title === 'Full Irrigation' ? 'Your irrigation system ran through the dry stretch without missing a beat.' : 'Supplemental irrigation kicked in at just the right moments.'}

By harvest, your fields averaged ${result.yieldPerAcre} bushels per acre across ${result.acres} acres — ${result.totalYield.toLocaleString()} bushels total.`,
    },
    {
      title: 'Chapter 3 · Market Forces',
      content: `Harvest is in the bins. Now comes the business decision you made months ago:

${result.marketEvent}

You chose to ${market.title.toLowerCase()}. ${choices.marketTiming === 'hold' ? 'Storage fees ate into margins, but patience had its reward.' : choices.marketTiming === 'forward' ? 'The locked price gave you certainty when neighbors were sweating volatility.' : 'Cash flowed quickly, keeping your operation liquid heading into winter.'}

Revenue landed at ${formatCurrency(result.totalRevenue)} against ${formatCurrency(result.totalInputCost)} in input costs.`,
    },
    {
      title: 'Chapter 4 · The Verdict',
      content: `${profitTone}

Your net profit: ${formatCurrency(result.totalProfit)} (${result.profitMargin}% margin) — a ${result.grade.toLowerCase()} season by any measure.

Risk profile: ${result.riskScore}/100. ${result.riskScore > 60 ? 'You played an aggressive hand. High reward potential, but the stress was real.' : result.riskScore > 35 ? 'A balanced risk profile — neither reckless nor overly cautious.' : 'Conservative choices kept volatility low. Sleep came easy this year.'}

${sustainabilityTone} Sustainability score: ${result.sustainabilityScore}/100.

The advisor closes the notebook. "Same land, different choices — completely different story. Want to run another season?"`,
    },
  ]
}

export function generateAdvisorTip(choices: SimulationChoices, result: SimulationResult): string {
  const tips: string[] = []

  if (choices.fertilizer === 'aggressive' && result.profitMargin < 15) {
    tips.push('Aggressive fertility didn\'t pay off this year — consider soil testing before pushing inputs.')
  }
  if (choices.irrigation === 'conservative' && result.riskScore > 50) {
    tips.push('Rain-fed farming amplified weather risk. Supplemental irrigation could stabilize yields.')
  }
  if (choices.marketTiming === 'hold' && result.profitMargin < 10) {
    tips.push('Storage didn\'t beat harvest sales this season. Watch carry costs vs. price outlook.')
  }
  if (result.sustainabilityScore < 50) {
    tips.push('Long-term soil health may decline with current input levels. Explore cover crops or reduced tillage.')
  }
  if (result.grade === 'Excellent') {
    tips.push('Strong season! Document what worked — replicating success starts with good records.')
  }
  if (tips.length === 0) {
    tips.push('Small tweaks to fertilizer timing or marketing strategy could improve next year\'s margins.')
  }

  return tips[0]
}
