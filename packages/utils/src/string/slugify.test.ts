import { describe, expect, it } from 'vitest'
import { slugify } from './slugify'

describe('slugify', () => {
  it('lowercases and replaces spaces with hyphens', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('removes diacritics', () => {
    expect(slugify('Café au lait')).toBe('cafe-au-lait')
  })

  it('collapses multiple spaces into one hyphen', () => {
    expect(slugify('Hello   World')).toBe('hello-world')
  })

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  Hello  ')).toBe('hello')
  })

  it('handles special characters', () => {
    expect(slugify('Paris 15e')).toBe('paris-15e')
  })
})
