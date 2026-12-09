import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { expectNoAxeViolations } from '../test/axe'
import type { AskAnswer, AskEvent, AskResponseBody } from '../shared/ask'
import { makeTranslator } from '../i18n'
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

const NDJSON = { 'content-type': 'application/x-ndjson; charset=utf-8' }
const encodeEvents = (events: AskEvent[]) => new TextEncoder().encode(events.map((event) => `${JSON.stringify(event)}\n`).join(''))

/** A streamed answer: the tool steps, then the answer, the way the server sends them. */
function mockStream(events: AskEvent[]) {
  const fetchMock = vi.fn(async () => new Response(encodeEvents(events), { status: 200, headers: NDJSON }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

const streamed = (value: AskAnswer): AskEvent[] => [...value.steps.map((step): AskEvent => ({ type: 'step', step })), { type: 'answer', answer: value }]

function sentBody(fetchMock: ReturnType<typeof vi.fn>) {
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
  return { url, body: JSON.parse(init.body as string) as unknown }
}

const t = makeTranslator('en')

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('AskPanel', () => {
  it('sends the question and shows the answer, its sources and the trace', async () => {
    const fetchMock = mockStream(streamed(answer))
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
    const fetchMock = mockStream(streamed(answer))
    render(<AskPanel locale="pt" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'O que ele procura agora?' }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalled())
    expect(sentBody(fetchMock).body).toEqual({ question: 'O que ele procura agora?', locale: 'pt' })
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
    fireEvent.click(screen.getByRole('button', { name: 'Which projects show his front-end depth?' }))
    expect(await screen.findByText(/Too many questions/)).toBeTruthy()
  })

  it('renders hostile answer text as plain text', async () => {
    mockStream(streamed({ ...answer, parts: [{ text: '<img src=x onerror=alert(1)>', cites: [] }] }))
    const { container } = render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Which projects show his front-end depth?' }))
    expect(await screen.findByText('<img src=x onerror=alert(1)>')).toBeTruthy()
    expect(container.querySelector('img[src="x"], [onerror]')).toBeNull()
  })

  it('shows the real tool steps while Claude works, then the answer', async () => {
    let push: (events: AskEvent[]) => void = () => {}
    let finish: () => void = () => {}
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        push = (events) => controller.enqueue(encodeEvents(events))
        finish = () => controller.close()
      },
    })
    vi.stubGlobal('fetch', vi.fn(async () => new Response(body, { status: 200, headers: NDJSON })))
    const { container } = render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Which projects show his front-end depth?' }))

    expect(await screen.findByText('Reading the question')).toBeTruthy()
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
    push([{ type: 'step', step: answer.steps[0]! }])
    expect(await screen.findByText('Searched the notes for "gantt chart": 1 found')).toBeTruthy()
    expect(screen.getByText('Checking what it found')).toBeTruthy()
    await expectNoAxeViolations(container)

    push([{ type: 'answer', answer }])
    finish()
    expect(await screen.findByText('He built a Gantt chart from scratch.')).toBeTruthy()
    expect(screen.queryByText('Checking what it found')).toBeNull()
    expect(container.querySelector('[aria-busy="true"]')).toBeNull()
  }, 15000)

  it('shows an error sent inside the stream', async () => {
    mockStream([{ type: 'error', error: 'refused' }])
    render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Which projects show his front-end depth?' }))
    expect(await screen.findByText(t('ask.refused'))).toBeTruthy()
  })

  it('has no accessibility violations with an answer shown', async () => {
    mockStream(streamed(answer))
    const { container } = render(<AskPanel locale="en" onAnswer={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Which projects show his front-end depth?' }))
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
  it('falls back to the flat graph without WebGL and shows a shape legend', () => {
    const { container } = render(<GraphDemo locale="pt" highlighted={new Set()} />)
    expect(container.querySelector('svg.graph')).not.toBeNull()
    expect(container.querySelector('canvas')).toBeNull()
    const legend = screen.getByRole('list', { name: 'Legenda' })
    expect(within(legend).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Andrey', 'Empresa', 'Projeto', 'Tecnologia', 'Hobby'])
  })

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
