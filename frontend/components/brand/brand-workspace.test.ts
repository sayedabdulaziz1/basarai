import { describe, expect, it } from 'vitest'

import { onBrandTextColor } from './brand-workspace'

function relativeLuminance(hex: string): number {
  const normalized = hex.replace('#', '')
  const toLinear = (channel: number) =>
    channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4)
  const [red, green, blue] = [0, 2, 4].map((offset) =>
    toLinear(parseInt(normalized.slice(offset, offset + 2), 16) / 255),
  )

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function contrastRatio(foreground: string, background: string): number {
  const [lighter, darker] = [
    relativeLuminance(foreground),
    relativeLuminance(background),
  ].sort((a, b) => b - a)

  return (lighter + 0.05) / (darker + 0.05)
}

describe('onBrandTextColor', () => {
  it.each([
    ['amber', '#F59E0B'],
    ['orange', '#F97316'],
    ['green', '#22C55E'],
  ])('uses readable text on %s', (_name, brand) => {
    const text = onBrandTextColor(brand)

    expect(contrastRatio(text, brand)).toBeGreaterThanOrEqual(4.5)
    expect(text).toBe('#0B1220')
  })
})
