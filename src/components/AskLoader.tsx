import type { AskStep } from '../shared/ask'

export type StepKind = AskStep['tool'] | 'read' | 'write'

export interface LoaderRow {
  key: string
  kind: StepKind
  label: string
}

interface AskLoaderProps {
  /** Finished tool steps, in order, as they arrive from the stream. */
  done: LoaderRow[]
  /** The row for what Claude is doing now. */
  current: LoaderRow
  label: string
}

function StepIcon({ kind }: { kind: StepKind }) {
  // Small line icons; decorative, the row text says what happened.
  switch (kind) {
    case 'search_notes':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5 14 14" />
        </svg>
      )
    case 'get_note':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
          <path d="M6.5 8h4M6.5 11h4" />
        </svg>
      )
    case 'get_neighbors':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="3.5" cy="8" r="2" />
          <circle cx="12.5" cy="3.5" r="2" />
          <circle cx="12.5" cy="12.5" r="2" />
          <path d="M5.3 7.1 10.7 4.4M5.3 8.9l5.4 2.7" />
        </svg>
      )
    case 'read':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 3.5h12v7H7l-3 2.5v-2.5H2z" />
        </svg>
      )
    case 'write':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 13l1-3.5 7-7 2.5 2.5-7 7z" />
        </svg>
      )
  }
}

/**
 * Loading state for the assistant: an orbit of notes around a core, and the
 * real tool steps appearing as Claude takes them. The skeleton reserves the
 * space the answer will take, so nothing jumps when it arrives.
 */
export function AskLoader({ done, current, label }: AskLoaderProps) {
  return (
    <div className="ask-loader">
      <span className="visually-hidden">{label}</span>
      <div className="loader-orbit" aria-hidden="true">
        <span className="orbit-ring orbit-ring-1" />
        <span className="orbit-ring orbit-ring-2" />
        <span className="orbit-core" />
        <span className="orbit-dot orbit-dot-1" />
        <span className="orbit-dot orbit-dot-2" />
        <span className="orbit-dot orbit-dot-3" />
      </div>
      <div className="loader-body">
        <ol className="loader-steps">
          {done.map((row) => (
            <li key={row.key} className="loader-step loader-step-done">
              <span className="loader-icon">
                <StepIcon kind={row.kind} />
              </span>
              <span>{row.label}</span>
            </li>
          ))}
          <li key={current.key} className="loader-step loader-step-current" aria-current="step">
            <span className="loader-icon">
              <StepIcon kind={current.kind} />
            </span>
            <span className="loader-shimmer">{current.label}</span>
          </li>
        </ol>
        <div className="loader-skeleton" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
