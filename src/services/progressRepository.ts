export interface PlayerProgress {
  completedLevelIds: readonly string[]
  schemaVersion: 1
}

export interface ProgressRepository {
  load(): Promise<PlayerProgress>
  save(progress: PlayerProgress): Promise<void>
  reset(): Promise<void>
}

export function createEmptyProgress(): PlayerProgress {
  return {
    completedLevelIds: [],
    schemaVersion: 1,
  }
}
