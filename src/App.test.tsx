import { createRoot } from 'react-dom/client'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import html from '../index.html?raw'
import { App } from './App'
import * as collect from './signals/collectEnv'
import { expectNoAxeViolations } from './test/axe'

describe('App', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.lang = ''
  })

  afterEach(() => {
    vi.restoreAllMocks()
    window.history.pushState({}, '', '/')
  })

  it('renders the landmarks: banner and navigation before main, footer after it, and a skip link', () => {
    render(<App />)
    const main = screen.getByRole('main')
    expect(main.id).toBe('main')
    expect(main.contains(screen.getByRole('banner'))).toBe(false)
    expect(main.contains(screen.getByRole('contentinfo'))).toBe(false)
    expect(screen.getByRole('link', { name: 'Skip to content' }).getAttribute('href')).toBe('#main')
  })

  it('sets the document language and theme from the derived signals', () => {
    vi.spyOn(collect, 'collectEnv').mockReturnValue({
      ...collect.SAFE_ENV,
      languages: ['pt-BR'],
      prefersDark: true,
    })
    render(<App />)
    expect(document.documentElement.lang).toBe('pt')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('switches the visible language and the document language on toggle', () => {
    vi.spyOn(collect, 'collectEnv').mockReturnValue({ ...collect.SAFE_ENV, languages: ['en-US'] })
    render(<App />)
    expect(screen.getByText('See my work')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Português' }))
    expect(screen.queryByText('See my work')).toBeNull()
    expect(document.documentElement.lang).toBe('pt')
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByText('See my work')).toBeTruthy()
    expect(document.documentElement.lang).toBe('en')
  })

  it('falls back to safe defaults when collection throws', () => {
    vi.spyOn(collect, 'collectEnv').mockImplementation(() => {
      throw new Error('blocked')
    })
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Andrey Lopes' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('greets the company from the real ?for= parameter, taking the first value', () => {
    window.history.pushState({}, '', '/?for=Acme%20Corp&for=x')
    render(<App />)
    expect(screen.getByText('Hello, Acme Corp.')).toBeTruthy()
  })

  it('shows no greeting and no markup for a hostile ?for= value', () => {
    window.history.pushState({}, '', '/?for=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E')
    const { container } = render(<App />)
    expect(container.querySelector('.intro-greeting')).toBeNull()
    expect(container.querySelector('img[src="x"], [onerror]')).toBeNull()
  })

  // axe walks the whole page, including the graph concept picker, so it needs more than the default 5 s.
  it('has no axe violations on the full page', { timeout: 20000 }, async () => {
    const { container } = render(<App />)
    await expectNoAxeViolations(container)
  })

  it('replaces the static fallback markup inside the root when it mounts', () => {
    const doc = new DOMParser().parseFromString(html, 'text/html')
    const staticRoot = doc.querySelector('#root')
    const container = document.createElement('div')
    container.innerHTML = staticRoot?.innerHTML ?? ''
    expect(container.querySelector('p')).not.toBeNull()
    document.body.append(container)
    const root = createRoot(container)
    act(() => {
      root.render(<App />)
    })
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    expect(container.textContent).not.toContain(
      'Front-end engineer with 7 years of experience building React and TypeScript applications.',
    )
    expect(container.querySelector('main')).not.toBeNull()
    act(() => {
      root.unmount()
    })
    container.remove()
  })

  it('collects the environment only once across re-renders', () => {
    const spy = vi.spyOn(collect, 'collectEnv')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Português' }))
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('links the résumé in the visitor language and changes the link with the language', () => {
    render(<App />)
    const link = () => screen.getAllByRole('link', { name: /résumé|currículo/i }).map((a) => a.getAttribute('href'))
    expect(link()).toEqual(['/Andrey-Lopes-Resume.pdf', '/Andrey-Lopes-Resume.pdf'])
    fireEvent.click(screen.getByRole('button', { name: 'Português' }))
    expect(link()).toEqual(['/Andrey-Lopes-Curriculo.pdf', '/Andrey-Lopes-Curriculo.pdf'])
  })
})
