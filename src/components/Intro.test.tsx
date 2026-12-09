import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import html from '../../index.html?raw'
import { describeAdaptations } from '../signals/deriveSignals'
import type { VisitorSignals } from '../signals/types'
import { expectNoAxeViolations } from '../test/axe'
import { Intro } from './Intro'

function makeSignals(overrides: Partial<VisitorSignals> = {}): VisitorSignals {
  return {
    locale: 'en',
    timeZone: 'UTC',
    dayPart: 'morning',
    deviceClass: 'desktop',
    theme: 'light',
    reducedMotion: false,
    referrerHost: null,
    forCompany: null,
    tier: 'full',
    ...overrides,
  }
}

describe('Intro', () => {
  it('greets the company by name as text', () => {
    render(<Intro signals={makeSignals({ forCompany: 'Acme' })} locale="en" onLocaleChange={vi.fn()} />)
    expect(screen.getByText('Hello, Acme.')).toBeTruthy()
  })

  it('shows no greeting without a company', () => {
    const { container } = render(<Intro signals={makeSignals()} locale="en" onLocaleChange={vi.fn()} />)
    expect(container.querySelector('.intro-greeting')).toBeNull()
  })

  it('renders a hostile company value as literal text, not markup', () => {
    const hostile = '<img src=x onerror=alert(1)>'
    const { container } = render(
      <Intro signals={makeSignals({ forCompany: hostile })} locale="en" onLocaleChange={vi.fn()} />,
    )
    expect(container.querySelector('img[src="x"], [onerror]')).toBeNull()
    expect(container.textContent).toContain(hostile)
  })

  it('renders a hostile referrer host as literal text, not markup', () => {
    const hostile = '<img src=x onerror=alert(1)>'
    const { container } = render(
      <Intro signals={makeSignals({ referrerHost: hostile })} locale="en" onLocaleChange={vi.fn()} />,
    )
    expect(container.querySelector('img[src="x"], [onerror]')).toBeNull()
    expect(container.textContent).toContain(hostile)
  })

  it('shows the name, the role and the privacy line', () => {
    render(<Intro signals={makeSignals()} locale="en" onLocaleChange={vi.fn()} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Andrey Lopes' })).toBeTruthy()
    expect(screen.getByText(/Front-end engineer with 7 years/)).toBeTruthy()
    expect(screen.getByText('These signals are read in your browser. Only the questions you type in the assistant are sent to a server.')).toBeTruthy()
  })

  it('renders one caption per adaptation', () => {
    const signals = makeSignals({
      forCompany: 'Acme',
      referrerHost: 'example.com',
      reducedMotion: true,
      tier: 'poster',
    })
    render(<Intro signals={signals} locale="en" onLocaleChange={vi.fn()} />)
    const region = screen.getByRole('region', { name: 'What your browser told me' })
    expect(within(region).getAllByRole('listitem')).toHaveLength(describeAdaptations(signals).length)
    expect(within(region).getByText(/arrived from example\.com/)).toBeTruthy()
  })

  it('renders captions in the chosen locale', () => {
    render(<Intro signals={makeSignals()} locale="pt" onLocaleChange={vi.fn()} />)
    expect(screen.getByRole('region', { name: 'O que o seu navegador me contou' })).toBeTruthy()
  })

  it('marks the active language and reports a change', () => {
    const onLocaleChange = vi.fn()
    render(<Intro signals={makeSignals()} locale="en" onLocaleChange={onLocaleChange} />)
    const group = screen.getByRole('group', { name: 'Language' })
    const english = within(group).getByRole('button', { name: 'English' })
    const portuguese = within(group).getByRole('button', { name: 'Português' })
    expect(english.getAttribute('aria-pressed')).toBe('true')
    expect(portuguese.getAttribute('aria-pressed')).toBe('false')
    fireEvent.click(portuguese)
    expect(onLocaleChange).toHaveBeenCalledWith('pt')
  })

  it('has no inline style attributes', () => {
    const { container } = render(
      <Intro signals={makeSignals({ forCompany: 'Acme' })} locale="en" onLocaleChange={vi.fn()} />,
    )
    expect(container.querySelector('[style]')).toBeNull()
  })

  describe('motion', () => {
    function motionElements(container: HTMLElement): Element[] {
      return [...container.querySelectorAll('*')].filter((el) =>
        [...el.classList].some((name) => name.startsWith('motion-')),
      )
    }

    it('carries no motion classes when reduced motion is requested', () => {
      const { container } = render(
        <Intro signals={makeSignals({ reducedMotion: true })} locale="en" onLocaleChange={vi.fn()} />,
      )
      expect(motionElements(container)).toHaveLength(0)
    })

    it('carries motion classes otherwise', () => {
      const { container } = render(
        <Intro signals={makeSignals({ reducedMotion: false })} locale="en" onLocaleChange={vi.fn()} />,
      )
      expect(motionElements(container).length).toBeGreaterThan(0)
    })
  })

  describe('accessibility', () => {
    const cases: [string, VisitorSignals, 'en' | 'pt'][] = [
      ['en without a company', makeSignals(), 'en'],
      ['pt without a company', makeSignals({ locale: 'pt' }), 'pt'],
      ['en with a company', makeSignals({ forCompany: 'Acme' }), 'en'],
      ['pt with a company', makeSignals({ locale: 'pt', forCompany: 'Acme' }), 'pt'],
      ['en with a referrer host', makeSignals({ referrerHost: 'example.com' }), 'en'],
      ['en with reduced motion', makeSignals({ reducedMotion: true, tier: 'poster' }), 'en'],
    ]
    it.each(cases)('has no axe violations: %s', async (_name, signals, locale) => {
      const { container } = render(
        <Intro signals={signals} locale={locale} onLocaleChange={vi.fn()} />,
      )
      await expectNoAxeViolations(container)
    })
  })
})

describe('index.html', () => {
  const doc = new DOMParser().parseFromString(html, 'text/html')

  it('has a static fallback with the name and a role line inside the root', () => {
    const root = doc.querySelector('#root')
    expect(root).not.toBeNull()
    expect(root?.querySelector('h1')?.textContent).toBe('Andrey Lopes')
    expect(root?.querySelector('p')?.textContent ?? '').toMatch(/engineer/i)
  })

  it('does not depend on a noscript block', () => {
    expect(doc.querySelector('noscript')).toBeNull()
  })

  it('has no inline script and no style attributes', () => {
    const inline = [...doc.querySelectorAll('script')].filter((s) => !s.hasAttribute('src'))
    expect(inline).toHaveLength(0)
    expect(html).not.toMatch(/\sstyle\s*=/i)
    expect(doc.querySelector('style')).toBeNull()
  })
})
