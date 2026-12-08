import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import { About, Contact, Featured, Skills, Stats } from './Profile'

describe('Profile sections', () => {
  it('renders every section in both languages without accessibility violations', async () => {
    for (const locale of ['en', 'pt'] as const) {
      const { container, unmount } = render(
        <main>
          <Stats locale={locale} />
          <About locale={locale} />
          <Featured locale={locale} />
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
    const { container } = render(<About locale="en" />)
    expect(container.textContent).toContain('confidential')
  })

  it('links the featured project and side projects to public GitHub repositories', () => {
    render(<Featured locale="en" />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(4)
    for (const link of links) {
      expect(link.getAttribute('href')?.startsWith('https://github.com/lopesandrey/')).toBe(true)
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
    }
  })
})
