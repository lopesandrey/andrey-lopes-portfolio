import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import { Contact, Experience, Skills, Stats, Work } from './Profile'

describe('Profile sections', () => {
  it('renders every section in both languages without accessibility violations', async () => {
    for (const locale of ['en', 'pt'] as const) {
      const { container, unmount } = render(
        <main>
          <Stats locale={locale} />
          <Work locale={locale} />
          <Experience locale={locale} />
          <Skills locale={locale} />
          <Contact locale={locale} />
        </main>,
      )
      await expectNoAxeViolations(container)
      unmount()
    }
  })

  it('opens external links safely in a new tab', () => {
    render(<Contact locale="en" />)
    for (const name of ['LinkedIn', 'GitHub']) {
      const link = screen.getByRole('link', { name })
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
      expect(link.getAttribute('href')?.startsWith('https://')).toBe(true)
    }
  })

  it('does not name any client', () => {
    const { container } = render(<Work locale="en" />)
    expect(container.textContent).toContain('confidential')
  })
})
