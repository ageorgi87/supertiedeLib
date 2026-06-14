import { describe, expect, it } from 'vitest'
import { formatDate } from './formatDate'

describe('formatDate', () => {
  const date = new Date(2024, 0, 15) // 15 janvier 2024, heure locale

  it('formate en français par défaut', () => {
    const result = formatDate(date)
    expect(result).toMatch(/janvier/i)
    expect(result).toMatch(/2024/)
    expect(result).toMatch(/15/)
  })

  it('formate en anglais avec le locale en-US', () => {
    const result = formatDate(date, 'en-US')
    expect(result).toMatch(/January/i)
    expect(result).toMatch(/2024/)
    expect(result).toMatch(/15/)
  })

  it('accepte une date différente', () => {
    const result = formatDate(new Date(2024, 5, 21), 'fr-FR')
    expect(result).toMatch(/juin/i)
    expect(result).toMatch(/21/)
  })
})
