import { describe, expect, it } from 'vitest'
import { loadLevel, listLevelIds } from './loadLevel'

describe('loadLevel', () => {
  it('loads and validates the equal-groups fixture level', () => {
    const level = loadLevel('equal-groups-1')

    expect(level).toMatchObject({
      id: 'equal-groups-1',
      title: 'Marble groups',
      initialTools: ['bar'],
    })
    expect(level.prompt).toContain('Amy')
  })

  it('lists available fixture level ids', () => {
    expect(listLevelIds()).toContain('equal-groups-1')
  })
})
