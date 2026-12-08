import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import { About, Contact, Projects, Skills } from './Profile'

describe('Profile sections', () => {
  it('renders every section in both languages without accessibility violations', async () => {
    for (const locale of ['en', 'pt'] as const) {
      const { container, unmount } = render(
        <main>
          <About locale={locale} />
          <Projects locale={locale} />
          <Skills locale={locale} />
          <Contact locale={locale} />
        </main>,
      )
      await expectNoAxeViolations(container)
      unmount()
    }
  }, 15000)

  it('offers a mailto link with the contact email', () => {
    render(<Contact locale="en" />)
    const link = screen.getByRole('link', { name: 'lopesandrey199@gmail.com' })
    expect(link.getAttribute('href')).toBe('mailto:lopesandrey199@gmail.com')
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

  it('links every project to public GitHub repositories', () => {
    render(<Projects locale="en" />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(4)
    for (const link of links) {
      expect(link.getAttribute('href')?.startsWith('https://github.com/lopesandrey/')).toBe(true)
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
    }
  })
})
