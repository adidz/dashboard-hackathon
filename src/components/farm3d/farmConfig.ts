import type { FarmProfile } from '../../types'
import { FARM_SIZES, FARM_TYPES } from '../../data/gameData'

export interface FarmDimensions {
  acres: number
  fieldScale: number
  plotCount: number
  rowCount: number
  barnScale: number
  cameraDistance: number
  cameraHeight: number
}

export function getFarmDimensions(profile: FarmProfile): FarmDimensions {
  const size = FARM_SIZES.find((s) => s.id === profile.farmSize)!
  const scale =
    profile.farmSize === 'small' ? 1 :
    profile.farmSize === 'medium' ? 1.55 : 2.2

  return {
    acres: size.acres,
    fieldScale: scale,
    plotCount: profile.farmSize === 'small' ? 3 : profile.farmSize === 'medium' ? 5 : 7,
    rowCount: profile.farmSize === 'small' ? 6 : profile.farmSize === 'medium' ? 10 : 14,
    barnScale: 0.8 + scale * 0.35,
    cameraDistance: 18 + scale * 6,
    cameraHeight: 10 + scale * 2,
  }
}

export function getFarmLabel(profile: FarmProfile): { title: string; subtitle: string } {
  const type = FARM_TYPES.find((t) => t.id === profile.farmType)!
  const size = FARM_SIZES.find((s) => s.id === profile.farmSize)!
  return {
    title: `Your ${size.label} ${type.label}`,
    subtitle: `${size.acres.toLocaleString()} acres · ${type.description}`,
  }
}

export const FARM_COLORS = {
  soil: '#5c4033',
  soilDark: '#3d2b1f',
  grass: '#2d6a4f',
  grassLight: '#52b788',
  cropGold: '#d4a853',
  cropGreen: '#40916c',
  cropYellow: '#e9c46a',
  barnRed: '#8b3a3a',
  barnRoof: '#5c2e2e',
  silo: '#9ca3af',
  water: '#4a90a4',
  greenhouse: '#a8dadc',
  greenhouseFrame: '#6b9080',
  wood: '#6f4e37',
  fence: '#c4a77d',
}
