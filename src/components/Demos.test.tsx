import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import { GraphDemo } from './GraphDemo'
import { FtDemo } from './FtDemo'
import { Labs } from './Labs'
import { McpDemo } from './McpDemo'
import { RagDemo } from './RagDemo'

describe('Labs', () => {
  it('offers three labs, shows one at a time and switches on click', () => {
    render(<Labs locale="en" />)
    expect(screen.getAllByRole('button', { pressed: false }).length).toBe(2)
    expect(screen.getByRole('heading', { name: 'RAG: retrieve before you answer' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /MCP server/ }))
    expect(screen.getByRole('heading', { name: 'MCP: let any assistant use the data' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'RAG: retrieve before you answer' })).toBeNull()
  })

  it('keeps the fine-tuning preview with placeholder numbers off the page', () => {
    render(<Labs locale="en" />)
    expect(screen.queryByText('Preview with sample numbers')).toBeNull()
    expect(screen.queryByRole('button', { name: /Fine-tuning/ })).toBeNull()
    expect(screen.getAllByText('Runs in your browser now')).toHaveLength(3)
  })

  it('has no accessibility violations in either language', async () => {
    const { container, rerender } = render(<Labs locale="en" />)
    await expectNoAxeViolations(container)
    rerender(<Labs locale="pt" />)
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

describe('McpDemo', () => {
  it('sends a request and shows the JSON-RPC response', () => {
    render(<McpDemo locale="en" />)
    fireEvent.click(screen.getByRole('button', { name: 'search_notes' }))
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }))
    expect(screen.getByText(/\\"id\\": \\"error\\"/)).toBeTruthy()
  })

  it('reports a parse error for invalid JSON instead of throwing', () => {
    render(<McpDemo locale="en" />)
    fireEvent.change(screen.getByLabelText('Request (JSON-RPC)'), { target: { value: '{nope' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }))
    expect(screen.getByText(/Parse error/)).toBeTruthy()
  })

  it('has no accessibility violations after a response', async () => {
    const { container } = render(<McpDemo locale="pt" />)
    fireEvent.click(screen.getByRole('button', { name: 'Enviar requisição' }))
    await expectNoAxeViolations(container)
  })
})

describe('FtDemo', () => {
  it('says plainly that the numbers are illustrative while the status is illustrative', () => {
    render(<FtDemo locale="en" />)
    expect(screen.getByRole('note').textContent).toContain('not a measured result')
  })

  it('drops the warning only for a measured result', () => {
    render(
      <FtDemo
        locale="en"
        result={{ status: 'measured', metrics: [{ id: 'correct', base: 0.2, tuned: 0.5, lowerIsBetter: false }] }}
      />,
    )
    expect(screen.queryByRole('note')).toBeNull()
    expect(screen.getByText('50%')).toBeTruthy()
  })

  it('has no accessibility violations in either language', async () => {
    const { container, rerender } = render(<FtDemo locale="en" />)
    await expectNoAxeViolations(container)
    rerender(<FtDemo locale="pt" />)
    await expectNoAxeViolations(container)
  })
})
