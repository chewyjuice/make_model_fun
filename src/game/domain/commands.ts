export type ModelCommand =
  | {
      type: 'addBar'
      barId: string
      unitCount: number
      label?: string
    }
  | { type: 'removeBar'; barId: string }
  | { type: 'setBarUnits'; barId: string; unitCount: number }
  | { type: 'setBarLabel'; barId: string; label: string | undefined }

export function createAddBarCommand(
  barId: string,
  unitCount: number,
  label?: string,
): ModelCommand {
  return { type: 'addBar', barId, unitCount, label }
}
