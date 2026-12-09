import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { notesFor } from '../demo/corpus'
import { buildIndex, search, type Hit } from '../demo/search'
import { makeTranslator, type Locale, type MessageKey } from '../i18n'
import { askAndrey } from '../lib/ask'
import { AskLoader, type LoaderRow } from './AskLoader'
import { MAX_QUESTION_LENGTH, type AskAnswer, type AskErrorCode, type AskStep } from '../shared/ask'

const SUGGESTIONS: readonly MessageKey[] = ['ask.suggest1', 'ask.suggest2', 'ask.suggest3', 'ask.suggest4']

const ERROR_MESSAGES: Record<AskErrorCode, MessageKey> = {
  offline: 'ask.offline',
  rate_limited: 'ask.limited',
  invalid: 'ask.invalid',
  refused: 'ask.refused',
  failed: 'ask.failed',
}

type State =
  | { kind: 'idle' }
  | { kind: 'loading'; question: string; steps: AskStep[] }
  | { kind: 'answer'; question: string; answer: AskAnswer }
  | { kind: 'error'; question: string; error: AskErrorCode; fallback: Hit[] }

interface AskPanelProps {
  locale: Locale
  onAnswer: (answer: AskAnswer | null) => void
}

export function AskPanel({ locale, onAnswer }: AskPanelProps) {
  const t = makeTranslator(locale)
  const baseId = useId()
  const [question, setQuestion] = useState('')
  const [state, setState] = useState<State>({ kind: 'idle' })
  const pending = useRef<AbortController | null>(null)

  useEffect(() => () => pending.current?.abort(), [])

  const ask = async (text: string) => {
    const trimmed = text.trim().slice(0, MAX_QUESTION_LENGTH)
    if (trimmed === '') return
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    setQuestion(trimmed)
    setState({ kind: 'loading', question: trimmed, steps: [] })
    try {
      const result = await askAndrey(trimmed, locale, {
        signal: controller.signal,
        onStep: (step) => {
          if (controller.signal.aborted) return
          setState((previous) => (previous.kind === 'loading' ? { ...previous, steps: [...previous.steps, step] } : previous))
        },
      })
      if (controller.signal.aborted) return
      if (result.ok) {
        setState({ kind: 'answer', question: trimmed, answer: result.answer })
        onAnswer(result.answer)
      } else {
        // When the assistant is off, keyword matches still point to the right notes.
        const fallback = result.error === 'offline' ? search(buildIndex(notesFor(locale)), trimmed, 3) : []
        setState({ kind: 'error', question: trimmed, error: result.error, fallback })
        onAnswer(null)
      }
    } catch {
      // Aborted by a newer question.
    }
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    void ask(question)
  }

  const describeStep = (step: AskStep) => {
    const notes = notesFor(locale)
    switch (step.tool) {
      case 'search_notes':
        return t('ask.step.search', { query: step.query, count: String(step.noteIds.length) })
      case 'get_note':
        return t('ask.step.note', { title: notes.find((note) => note.id === step.noteId)?.title ?? step.noteId })
      case 'get_neighbors':
        return t('ask.step.graph', { concept: step.concept, count: String(step.relations) })
    }
  }

  return (
    <section className="ask" id="ask" aria-labelledby={`${baseId}-title`}>
      <h2 id={`${baseId}-title`} className="ask-title">
        {t('ask.title')}
      </h2>
      <p className="ask-lead">{t('ask.lead')}</p>
      <form className="ask-form" onSubmit={onSubmit} role="search">
        <label className="visually-hidden" htmlFor={`${baseId}-input`}>
          {t('ask.label')}
        </label>
        <input
          id={`${baseId}-input`}
          className="ask-input"
          type="text"
          value={question}
          maxLength={MAX_QUESTION_LENGTH}
          placeholder={t('ask.placeholder')}
          aria-describedby={`${baseId}-limit`}
          autoComplete="off"
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button type="submit" className="cta" disabled={state.kind === 'loading' || question.trim() === ''}>
          {t('ask.submit')}
        </button>
      </form>
      <div className="examples" role="group" aria-label={t('ask.suggestions')}>
        {SUGGESTIONS.map((key) => (
          <button key={key} type="button" className="chip-button" onClick={() => void ask(t(key))}>
            {t(key)}
          </button>
        ))}
      </div>

      <p className="ask-privacy">
        <span id={`${baseId}-limit`}>{t('ask.limit')}</span> {t('ask.privacy')}
      </p>

      <div className="ask-result" aria-live="polite" aria-busy={state.kind === 'loading'}>
        {state.kind === 'loading' ? (
          <AskLoader
            label={t('ask.loading')}
            done={state.steps.map((step, index): LoaderRow => ({ key: `step-${index}`, kind: step.tool, label: describeStep(step) }))}
            current={
              state.steps.length === 0
                ? { key: 'read', kind: 'read', label: t('ask.reading') }
                : { key: 'write', kind: 'write', label: t('ask.writing') }
            }
          />
        ) : null}

        {state.kind === 'error' ? (
          <div className="ask-error">
            <p>{t(ERROR_MESSAGES[state.error])}</p>
            {state.fallback.length > 0 ? (
              <>
                <p className="hint">{t('ask.fallbackTitle')}</p>
                <ul className="ask-sources">
                  {state.fallback.map((hit) => (
                    <li key={hit.note.id}>
                      <strong>{hit.note.title}</strong>
                      <p>{hit.note.text}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        ) : null}

        {state.kind === 'answer' ? (
          <div className="ask-answer">
            <p className="ask-text">
              {state.answer.parts.map((part, index) => (
                <span key={index}>
                  {part.text}
                  {part.cites.map((cite) => (
                    <a key={cite} className="cite" href={`#${baseId}-src-${cite}`} aria-label={t('ask.citeLabel', { n: String(cite) })}>
                      {cite}
                    </a>
                  ))}
                </span>
              ))}
            </p>
            {state.answer.sources.length > 0 ? (
              <>
                <h3 className="ask-subtitle">{t('ask.sources')}</h3>
                <ol className="ask-sources">
                  {state.answer.sources.map((source, index) => (
                    <li key={source.id} id={`${baseId}-src-${index + 1}`}>
                      <details>
                        <summary>{source.title}</summary>
                        <p>{source.text}</p>
                      </details>
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            <details className="ask-trace">
              <summary>{t('ask.trace')}</summary>
              <ol>
                {state.answer.steps.map((step, index) => (
                  <li key={index}>{describeStep(step)}</li>
                ))}
              </ol>
              <p className="hint">{t('ask.meta', { model: state.answer.model })}</p>
            </details>
          </div>
        ) : null}
      </div>
    </section>
  )
}
