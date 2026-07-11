import type { ModelCommand } from './commands'
import type { BarElement, ModelDocument } from './model'

function updateBar(
  elements: readonly BarElement[],
  barId: string,
  updater: (bar: BarElement) => BarElement,
): readonly BarElement[] {
  return elements.map((element) =>
    element.id === barId ? updater(element) : element,
  )
}

export function applyModelCommand(
  document: ModelDocument,
  command: ModelCommand,
): ModelDocument {
  switch (command.type) {
    case 'addBar': {
      if (command.unitCount < 1) {
        return document
      }

      const bar: BarElement = {
        id: command.barId,
        kind: 'bar',
        unitCount: command.unitCount,
        label: command.label,
      }

      return {
        ...document,
        elements: [...document.elements, bar],
      }
    }
    case 'removeBar':
      return {
        ...document,
        elements: document.elements.filter(
          (element) => element.id !== command.barId,
        ),
      }
    case 'setBarUnits': {
      if (command.unitCount < 1) {
        return document
      }

      return {
        ...document,
        elements: updateBar(document.elements, command.barId, (bar) => ({
          ...bar,
          unitCount: command.unitCount,
        })),
      }
    }
    case 'setBarLabel':
      return {
        ...document,
        elements: updateBar(document.elements, command.barId, (bar) => ({
          ...bar,
          label: command.label,
        })),
      }
    default: {
      const exhaustiveCheck: never = command
      return exhaustiveCheck
    }
  }
}

export function applyModelCommands(
  document: ModelDocument,
  commands: readonly ModelCommand[],
): ModelDocument {
  return commands.reduce(applyModelCommand, document)
}
