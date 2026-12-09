import { makeTranslator, type Locale, type MessageKey } from '../i18n'
import { NOTES } from '../demo/corpus'
import { GraphDemo } from './GraphDemo'

const STEPS: readonly MessageKey[] = ['how.step1', 'how.step2', 'how.step3']

interface LabsProps {
  locale: Locale
  /** Graph concepts used by the last answer. */
  highlighted: ReadonlySet<string>
}

// How the assistant in the hero works, with the knowledge graph it searches.
export function Labs({ locale, highlighted }: LabsProps) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="labs" aria-labelledby="labs-title">
      <h2 id="labs-title" className="block-title">
        {t('how.title')}
      </h2>
      <p className="block-lead">{t('how.lead')}</p>
      <ol className="how-steps">
        {STEPS.map((step) => (
          <li key={step}>{t(step, { count: String(NOTES.length) })}</li>
        ))}
      </ol>
      <div className="demo">
        <h3 className="block-subtitle">{t('graph.title')}</h3>
        <p className="block-lead">{t('graph.explain')}</p>
        <GraphDemo locale={locale} highlighted={highlighted} />
      </div>
    </section>
  )
}
