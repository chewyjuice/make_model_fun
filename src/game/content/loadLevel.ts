import { levelSchema, type Level } from './levelSchema'
import equalGroups1 from '@content/levels/equal-groups-1.json'

const levelRegistry = {
  'equal-groups-1': equalGroups1,
} as const

export type LevelId = keyof typeof levelRegistry

export function loadLevel(levelId: LevelId): Level {
  const raw = levelRegistry[levelId]
  return levelSchema.parse(raw)
}

export function listLevelIds(): LevelId[] {
  return Object.keys(levelRegistry) as LevelId[]
}
