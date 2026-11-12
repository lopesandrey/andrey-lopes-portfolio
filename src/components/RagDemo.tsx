import { useId, useMemo, useState } from 'react'
import { makeTranslator, type Locale } from '../i18n'
import { NOTES } from '../demo/corpus'
import { buildIndex, search } from '../demo/search'

const EXAMPLES: readonly string[] = [
  'How do I load data before a page renders?',
  'What runs again after an action finishes?',
  'How do I show a loading spinner?',
  'How do I handle errors in a route?',
]

const MAX_QUERY_LENGTH = 200

export function RagDemo({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  const inputId = useId()
  const [query, setQuery] = useState('')
  const index = useMemo(() => buildIndex(NOTES), [])
  const hits = useMemo(() => search(index, query, 3), [index, query])
  const asked = query.trim().length > 0

  const prompt = [
    t('rag.promptIntro'),
    '',
    ...hits.map((hit, i) => `[${i + 1}] ${hit.note.title}: ${hit.note.text}`),
    '',
    `Question: ${query.trim()}`,
  ].join('\n')

  return (
    <section className="block demo" id="rag" aria-labelledby="rag-title">
      <h2 id="rag-title" className="block-title">
        {t('rag.title')}
      </h2>
      <aside className="explain">
        <h3 className="explain-title">{t('explain.title')}</h3>
        <p>{t('rag.explain')}</p>
      </aside>

      <label className="field-label" htmlFor={inputId}>
        {t('rag.label')}
      </label>
      <input
        id={inputId}
        className="field"
        type="text"
        value={query}
        maxLength={MAX_QUERY_LENGTH}
        placeholder={t('rag.placeholder')}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="examples">
        <span>{t('rag.examples')}</span>
        {EXAMPLES.map((example) => (
          <button key={example} type="button" className="chip-button" onClick={() => setQuery(example)}>
            {example}
          </button>
        ))}
      </div>
      <p className="hint">{t('rag.corpusNote')}</p>

      <div aria-live="polite">
        {!asked ? (
          <p className="hint">{t('rag.empty')}</p>
        ) : hits.length === 0 ? (
          <p className="hint">{t('rag.none')}</p>
        ) : (
          <>
            <h3 className="explain-title">{t('rag.results')}</h3>
            <ol className="hits">
              {hits.map((hit) => (
                <li key={hit.note.id} className="hit">
                  <div className="hit-head">
                    <strong>{hit.note.title}</strong>
                    <span className="hit-score">
                      {t('rag.score', { score: hit.score.toFixed(2) })}
                    </span>
                  </div>
                  <div className="meter" aria-hidden="true">
                    <div className="meter-fill" style={{ width: `${Math.round(hit.score * 100)}%` }} />
                  </div>
                  <p className="hit-text">{hit.note.text}</p>
                  <p className="hint">{t('rag.matched', { terms: hit.matched.join(', ') })}</p>
                </li>
              ))}
            </ol>
            <details className="prompt">
              <summary>{t('rag.promptSummary')}</summary>
              <pre>{prompt}</pre>
            </details>
          </>
        )}
      </div>
    </section>
  )
}
