import { describe, expect, it } from 'vitest'
import { createAddBarCommand } from './commands'
import { createEmptyModel } from './model'
import { applyModelCommand, applyModelCommands } from './reducer'

describe('applyModelCommand', () => {
  it('adds a bar to the model document', () => {
    const document = createEmptyModel('practice-1')
    const next = applyModelCommand(
      document,
      createAddBarCommand('bar-a', 3, 'Amy'),
    )

    expect(next.elements).toEqual([
      { id: 'bar-a', kind: 'bar', unitCount: 3, label: 'Amy' },
    ])
  })

  it('ignores invalid addBar commands', () => {
    const document = createEmptyModel('practice-1')
    const next = applyModelCommand(document, createAddBarCommand('bar-a', 0))

    expect(next).toEqual(document)
  })

  it('removes a bar by id', () => {
    const document = applyModelCommand(
      createEmptyModel('practice-1'),
      createAddBarCommand('bar-a', 2),
    )
    const next = applyModelCommand(document, {
      type: 'removeBar',
      barId: 'bar-a',
    })

    expect(next.elements).toEqual([])
  })

  it('updates bar units and labels', () => {
    const document = applyModelCommand(
      createEmptyModel('practice-1'),
      createAddBarCommand('bar-a', 2),
    )

    const resized = applyModelCommand(document, {
      type: 'setBarUnits',
      barId: 'bar-a',
      unitCount: 4,
    })
    const labelled = applyModelCommand(resized, {
      type: 'setBarLabel',
      barId: 'bar-a',
      label: 'Ben',
    })

    expect(labelled.elements[0]).toEqual({
      id: 'bar-a',
      kind: 'bar',
      unitCount: 4,
      label: 'Ben',
    })
  })

  it('applies a sequence of commands', () => {
    const document = applyModelCommands(createEmptyModel('practice-1'), [
      createAddBarCommand('bar-a', 3, 'Amy'),
      createAddBarCommand('bar-b', 1, 'Ben'),
    ])

    expect(document.elements).toHaveLength(2)
  })
})
