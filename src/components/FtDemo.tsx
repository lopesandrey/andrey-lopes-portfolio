import { makeTranslator, type Locale, type MessageKey } from '../i18n'
import { FT_RESULT, type FineTuneResult } from '../demo/ft'

const STEPS: readonly { title: MessageKey; body: MessageKey }[] = [
  { title: 'ft.step1.title', body: 'ft.step1.body' },
  { title: 'ft.step2.title', body: 'ft.step2.body' },
  { title: 'ft.step3.title', body: 'ft.step3.body' },
]

const percent = (value: number) => `${Math.round(value * 100)}%`

export function FtDemo({ locale, result = FT_RESULT }: { locale: Locale; result?: FineTuneResult }) {
  const t = makeTranslator(locale)
  const illustrative = result.status !== 'measured'

  return (
    <section className="block demo" id="ft" aria-labelledby="ft-title">
      <h2 id="ft-title" className="block-title">
        {t('ft.title')}
      </h2>
      <aside className="explain">
        <h3 className="explain-title">{t('explain.title')}</h3>
        <p>{t('ft.explain')}</p>
      </aside>

      <ol className="steps">
        {STEPS.map((step) => (
          <li key={step.title}>
            <strong>{t(step.title)}</strong>
            <span>{t(step.body)}</span>
          </li>
        ))}
      </ol>

      {illustrative ? (
        <p className="warning" role="note">
          {t('ft.illustrative')}
        </p>
      ) : null}

      <h3 className="explain-title">{t('ft.resultsTitle')}</h3>
      <div className={illustrative ? 'metrics metrics-illustrative' : 'metrics'}>
        {result.metrics.map((metric) => (
          <figure key={metric.id} className="metric">
            <figcaption>
              {t(`ft.metric.${metric.id}`)}{' '}
              <span className="hint">
                {metric.lowerIsBetter ? t('ft.lowerBetter') : t('ft.higherBetter')}
              </span>
            </figcaption>
            {(
              [
                ['base', metric.base],
                ['tuned', metric.tuned],
              ] as const
            ).map(([which, value]) => (
              <div className="bar-row" key={which}>
                <span className="bar-label">{t(which === 'base' ? 'ft.base' : 'ft.tuned')}</span>
                <div className="meter" aria-hidden="true">
                  <div className="meter-fill" style={{ width: percent(value) }} />
                </div>
                <span className="bar-value">{percent(value)}</span>
              </div>
            ))}
          </figure>
        ))}
      </div>
      <p className="hint">{t('ft.honesty')}</p>
    </section>
  )
}
