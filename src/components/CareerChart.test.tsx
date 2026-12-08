import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import { CAREER_ROWS, CareerChart, toPercent } from './CareerChart'

describe('CareerChart', () => {
  it('maps years onto the 2019 to 2027 axis and clamps outside values', () => {
    expect(toPercent(2019)).toBe(0)
    expect(toPercent(2023)).toBe(50)
    expect(toPercent(2027)).toBe(100)
    expect(toPercent(2010)).toBe(0)
    expect(toPercent(2030)).toBe(100)
  })

  it('keeps every row inside the axis with a positive length', () => {
    for (const row of CAREER_ROWS) {
      expect(row.end).toBeGreaterThan(row.start)
      expect(toPercent(row.start)).toBeGreaterThanOrEqual(0)
      expect(toPercent(row.end)).toBeLessThanOrEqual(100)
    }
  })

  it('states each row as text, so the bars are not the only carrier of the dates', () => {
    render(<CareerChart locale="en" />)
    expect(screen.getAllByRole('listitem')).toHaveLength(CAREER_ROWS.length)
    expect(screen.getByText(/Supplier and contract platform/)).toBeTruthy()
    expect(screen.getByText('Dec 2025 to Nov 2026')).toBeTruthy()
  })

  it('has no accessibility violations in either language', async () => {
    for (const locale of ['en', 'pt'] as const) {
      const { container, unmount } = render(<CareerChart locale={locale} />)
      await expectNoAxeViolations(container)
      unmount()
    }
  })
})
