import type { CSSProperties } from 'react'
import { makeTranslator, type Locale, type MessageKey } from '../i18n'

// Dates are fractional years: Aug 2019 = 2019 + 7/12. End values are exclusive,
// so a role that ends in November ends at the start of December.
const AXIS_START = 2019
const AXIS_END = 2027
const YEARS = Array.from({ length: AXIS_END - AXIS_START }, (_, i) => AXIS_START + i)

export interface CareerRow {
  label: MessageKey
  period: MessageKey
  start: number
  end: number
  kind: 'employer' | 'project'
}

export const CAREER_ROWS: readonly CareerRow[] = [
  { label: 'chart.mb', period: 'about.mb.period', start: 2019 + 7 / 12, end: 2020 + 2 / 12, kind: 'employer' },
  { label: 'chart.venturus', period: 'about.venturus.period', start: 2020 + 2 / 12, end: 2026 + 11 / 12, kind: 'employer' },
  { label: 'chart.planning', period: 'about.ch4.period', start: 2023, end: 2024, kind: 'project' },
  { label: 'chart.budgeting', period: 'about.ch2.period', start: 2023, end: 2025, kind: 'project' },
  { label: 'chart.supplier', period: 'about.ch1.period', start: 2025 + 11 / 12, end: 2026 + 11 / 12, kind: 'project' },
]

export function toPercent(value: number): number {
  const clamped = Math.min(Math.max(value, AXIS_START), AXIS_END)
  return ((clamped - AXIS_START) / (AXIS_END - AXIS_START)) * 100
}

// A Gantt chart of the career, drawn with plain HTML so every bar is also
// readable text: each row states its label and period, the bar is decoration.
export function CareerChart({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <figure className="career">
      <figcaption className="career-caption">{t('chart.title')}</figcaption>
      <ol className="career-rows">
        {CAREER_ROWS.map((row) => {
          const left = toPercent(row.start)
          const style = {
            '--bar-left': `${left}%`,
            '--bar-width': `${toPercent(row.end) - left}%`,
          } as CSSProperties
          return (
            <li key={row.label} className={`career-row career-${row.kind}`}>
              <span className="career-label">
                {t(row.label)} <span className="career-period">{t(row.period)}</span>
              </span>
              <span className="career-track" aria-hidden="true">
                <span className="career-bar" style={style} />
              </span>
            </li>
          )
        })}
      </ol>
      <div className="career-axis" aria-hidden="true">
        <span className="career-axis-spacer" />
        <span className="career-axis-years">
          {YEARS.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </span>
      </div>
    </figure>
  )
}
