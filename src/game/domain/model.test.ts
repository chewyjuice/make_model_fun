import { describe, expect, it } from 'vitest'
import { createEmptyModel } from './model'

describe('createEmptyModel', () => {
  it('creates a versioned document with no elements', () => {
    expect(createEmptyModel('practice-1')).toEqual({
      id: 'practice-1',
      version: 1,
      elements: [],
    })
  })
})
