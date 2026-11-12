import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import { GraphDemo } from './GraphDemo'
import { Lenses } from './Lenses'
import { RagDemo } from './RagDemo'

describe('Lenses', () => {
  it('lists four lenses and marks only two as running', () => {
    render(<Lenses locale="en" />)
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getAllByText('Runs in your browser now')).toHaveLength(2)
    expect(screen.getAllByText('Planned next')).toHaveLength(2)
  })

  it('has no accessibility violations in either language', async () => {
    const { container, rerender } = render(<Lenses locale="en" />)
    await expectNoAxeViolations(container)
    rerender(<Lenses locale="pt" />)
    await expectNoAxeViolations(container)
  })
})

describe('RagDemo', () => {
  it('shows ranked notes and the assembled prompt for an example question', () => {
    render(<RagDemo locale="en" />)
    fireEvent.click(screen.getByRole('button', { name: 'How do I load data before a page renders?' }))
    expect(screen.getByText('Top matches')).toBeTruthy()
    expect(screen.getAllByText(/^similarity \d\.\d\d$/).length).toBeGreaterThan(0)
    expect(screen.getByText('Show the prompt a language model would receive')).toBeTruthy()
  })

  it('explains when nothing matches', () => {
    render(<RagDemo locale="en" />)
    fireEvent.change(screen.getByLabelText('Ask about React Router'), { target: { value: 'zzzz qqqq' } })
    expect(screen.getByText(/No note shares a meaningful word/)).toBeTruthy()
  })

  it('renders hostile input as text and caps its length', () => {
    const { container } = render(<RagDemo locale="en" />)
    const input = screen.getByLabelText('Ask about React Router') as HTMLInputElement
    fireEvent.change(input, { target: { value: '<img src=x onerror=alert(1)> route' } })
    expect(container.querySelector('img')).toBeNull()
    expect(input.maxLength).toBe(200)
  })

  it('has no accessibility violations with results shown', async () => {
    const { container } = render(<RagDemo locale="pt" />)
    fireEvent.click(screen.getByRole('button', { name: 'How do I handle errors in a route?' }))
    await expectNoAxeViolations(container)
  })
})

describe('GraphDemo', () => {
  it('shows connections and notes for the selected concept, and clears on a second click', () => {
    render(<GraphDemo locale="en" />)
    const picker = screen.getByRole('group', { name: 'Pick a concept' })
    fireEvent.click(within(picker).getByRole('button', { name: 'Action' }))
    expect(screen.getByText('Connections')).toBeTruthy()
    expect(screen.getByText('Notes that mention it')).toBeTruthy()
    expect(screen.getAllByText('Form').length).toBeGreaterThan(0)
    fireEvent.click(within(picker).getByRole('button', { name: 'Action' }))
    expect(screen.getByText('Select a concept to see its connections.')).toBeTruthy()
  })

  it('has no accessibility violations with a concept selected', async () => {
    const { container } = render(<GraphDemo locale="en" />)
    fireEvent.click(screen.getByRole('button', { name: 'Route' }))
    await expectNoAxeViolations(container)
  })
})
