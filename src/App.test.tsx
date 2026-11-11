import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import * as collect from './signals/collectEnv'

describe('App', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.lang = ''
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders a main landmark', () => {
    render(<App />)
    expect(screen.getByRole('main')).toBeTruthy()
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
    expect(screen.getByText("This page's code sends nothing about you anywhere.")).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Português' }))
    expect(screen.queryByText("This page's code sends nothing about you anywhere.")).toBeNull()
    expect(document.documentElement.lang).toBe('pt')
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByText("This page's code sends nothing about you anywhere.")).toBeTruthy()
    expect(document.documentElement.lang).toBe('en')
  })

  it('falls back to safe defaults when collection throws', () => {
    vi.spyOn(collect, 'collectEnv').mockImplementation(() => {
      throw new Error('blocked')
    })
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Andrey Lopes' })).toBeTruthy()
  })

  it('collects the environment only once across re-renders', () => {
    const spy = vi.spyOn(collect, 'collectEnv')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Português' }))
    expect(spy).toHaveBeenCalledTimes(1)
  })
})
