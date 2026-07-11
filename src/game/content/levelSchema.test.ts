import { describe, expect, it } from 'vitest'
import { levelSchema } from './levelSchema'

describe('levelSchema', () => {
  it('accepts a minimal data-defined level', () => {
    expect(
      levelSchema.parse({
        id: 'equal-groups-1',
        title: 'Marble groups',
        prompt: 'Amy has three times as many marbles as Ben.',
        learningObjective: 'Represent equal groups with bars.',
        initialTools: ['bar'],
      }),
    ).toMatchObject({ id: 'equal-groups-1' })
  })
})
