import { describe, expect, it } from 'vitest'
import { formatCityName } from './formatCityName'

describe('formatCityName', () => {
  it('capitalise un mot simple', () => {
    expect(formatCityName('paris')).toBe('Paris')
  })

  it('capitalise chaque mot séparé par des espaces', () => {
    expect(formatCityName('new york')).toBe('New York')
  })

  it('capitalise chaque mot séparé par des tirets', () => {
    expect(formatCityName('saint-étienne')).toBe('Saint-Étienne')
  })

  it('normalise une entrée tout en majuscules', () => {
    expect(formatCityName('PARIS')).toBe('Paris')
  })

  it('gère les combinaisons espaces et tirets', () => {
    expect(formatCityName('aix-en-provence')).toBe('Aix-En-Provence')
  })
})
