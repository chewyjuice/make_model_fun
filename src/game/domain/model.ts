export type ModelId = string

export interface ModelDocument {
  id: ModelId
  version: 1
  elements: readonly ModelElement[]
}

export interface BarElement {
  id: string
  kind: 'bar'
  unitCount: number
  label?: string
}

export type ModelElement = BarElement

export function createEmptyModel(id: ModelId): ModelDocument {
  return { id, version: 1, elements: [] }
}
