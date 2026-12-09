import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import type { AskAnswer, AskResponseBody } from '../shared/ask'
import { AskPanel } from './AskPanel'
import { GraphDemo } from './GraphDemo'
import { Labs } from './Labs'

const answer: AskAnswer = {
  parts: [{ text: 'He built a Gantt chart from scratch.', cites: [1] }],
  sources: [{ id: 'gantt', title: 'A Gantt chart built from scratch', text: 'The budgeting system needed a planning view.' }],
  steps: [{ tool: 'search_notes', query: 'gantt chart', noteIds: ['gantt'] }],
  model: 'claude-haiku-5-5',
}

function mockFetch(status: number, body: AskResponseBody) {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify(body), { status }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

function sentBody(fetchMock: ReturnType<typeof mockFetch>) {
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
  return { url, body: JSON.parse(init.body as string) as unknown }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('AskPanel', () => {
  it('sends the question and shows the answer, its sources and the trace', async () => {
    const fetchMock = mockFetch(200, { ok: true, answer })
    const onAnswer = vi.fn()
    render(<AskPanel locale="en" onAnswer={onAnswer} />)
    fireEvent.change(screen.getByLabelText('Your question about Andrey'), { target: { value: 'Has he built charts?' } })
    fireEvent.click(screen.getByRole('button', { name: 'Ask' }))

    expect(await screen.findByText('He built a Gantt chart from scratch.')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Source 1' }).getAttribute('href')).toMatch(/-src-1$/)
    expect(screen.getByText('A Gantt chart built from scratch')).toBeTruthy()
    expect(screen.getByText('Searched the notes for "gantt chart": 1 found')).toBeTruthy()
    expect(onAnswer).toHaveBeenCalledWith(answer)
    expect(sentBody(fetchMock)).toEqual({ url: '/api/ask', body: { question: 'Has he built charts?', locale: 'en' } })
  })

  it('asks a suggested question in the visitor language', async () => {
    const fetchMock = mockFetch(200, { ok: true, answer })
    render(<AskPanel locale="pt" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Como um hobby virou projeto?' }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalled())
    expect(sentBody(fetchMock).body).toEqual({ question: 'Como um hobby virou projeto?', locale: 'pt' })
  })

  it('says when the assistant is offline and still shows matching notes', async () => {
    mockFetch(503, { ok: false, error: 'offline' })
    render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.change(screen.getByLabelText('Your question about Andrey'), { target: { value: 'Gantt chart' } })
    fireEvent.click(screen.getByRole('button', { name: 'Ask' }))
    expect(await screen.findByText('The assistant is offline right now.')).toBeTruthy()
    expect(screen.getByText('A Gantt chart built from scratch')).toBeTruthy()
  })

  it('explains the rate limit', async () => {
    mockFetch(429, { ok: false, error: 'rate_limited' })
    render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'What has he built from scratch?' }))
    expect(await screen.findByText(/Too many questions/)).toBeTruthy()
  })

  it('renders hostile answer text as plain text', async () => {
    mockFetch(200, { ok: true, answer: { ...answer, parts: [{ text: '<img src=x onerror=alert(1)>', cites: [] }] } })
    const { container } = render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'What has he built from scratch?' }))
    expect(await screen.findByText('<img src=x onerror=alert(1)>')).toBeTruthy()
    expect(container.querySelector('img[src="x"], [onerror]')).toBeNull()
  })

  it('has no accessibility violations with an answer shown', async () => {
    mockFetch(200, { ok: true, answer })
    const { container } = render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'What has he built from scratch?' }))
    await screen.findByText('He built a Gantt chart from scratch.')
    await expectNoAxeViolations(container)
  }, 15000)
})

describe('Labs', () => {
  it('explains how the assistant works and shows the graph', () => {
    render(<Labs locale="en" highlighted={new Set()} />)
    expect(screen.getByRole('heading', { name: 'How the assistant works' })).toBeTruthy()
    expect(screen.getByText(/Claude searches 37 notes/)).toBeTruthy()
    expect(screen.getByRole('group', { name: 'Pick a concept' })).toBeTruthy()
  })

  it('has no accessibility violations in either language', async () => {
    const { container, rerender } = render(<Labs locale="en" highlighted={new Set()} />)
    await expectNoAxeViolations(container)
    rerender(<Labs locale="pt" highlighted={new Set(['simracing'])} />)
    await expectNoAxeViolations(container)
  }, 15000)
})

describe('GraphDemo', () => {
  it('shows connections and notes for the selected concept, and clears on a second click', () => {
    render(<GraphDemo locale="en" highlighted={new Set()} />)
    const picker = screen.getByRole('group', { name: 'Pick a concept' })
    fireEvent.click(within(picker).getByRole('button', { name: 'Sim racing' }))
    expect(screen.getByText('Connections')).toBeTruthy()
    expect(screen.getByText('Notes that mention it')).toBeTruthy()
    expect(screen.getAllByText('BR Setups').length).toBeGreaterThan(0)
    fireEvent.click(within(picker).getByRole('button', { name: 'Sim racing' }))
    expect(screen.getByText('Pick a concept to see its connections and the notes that mention it.')).toBeTruthy()
  })

  it('highlights the concepts of the last answer and uses Portuguese labels', () => {
    const { container } = render(<GraphDemo locale="pt" highlighted={new Set(['movies', 'interstellar'])} />)
    expect(container.querySelectorAll('.node-hit')).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Interestelar' })).toBeTruthy()
    expect(screen.getByText(/Em destaque/)).toBeTruthy()
  })
})
