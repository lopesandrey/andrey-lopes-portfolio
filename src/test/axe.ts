import axe from 'axe-core'
import { expect } from 'vitest'

// The color-contrast rule is disabled because it needs real layout and
// computed colors, which jsdom cannot provide. Contrast is checked by hand in
// the stylesheet instead.
export async function expectNoAxeViolations(container: HTMLElement): Promise<void> {
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
  const summary = results.violations.map((v) => `${v.id}: ${v.help}`)
  expect(summary).toEqual([])
}
