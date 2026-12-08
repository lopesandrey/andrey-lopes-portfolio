import { useState } from 'react'
import { makeTranslator, type Locale, type MessageKey } from '../i18n'
import { GraphDemo } from './GraphDemo'
import { McpDemo } from './McpDemo'
import { RagDemo } from './RagDemo'

// Fine-tuning (FtDemo) stays out of the page until a real, measured run replaces the placeholder numbers.
type LabId = 'rag' | 'graph' | 'mcp'

const LABS: readonly { id: LabId; name: MessageKey; desc: MessageKey; status: MessageKey }[] = [
  { id: 'rag', name: 'lens.rag.name', desc: 'lens.rag.desc', status: 'status.live' },
  { id: 'graph', name: 'lens.graph.name', desc: 'lens.graph.desc', status: 'status.live' },
  { id: 'mcp', name: 'lens.mcp.name', desc: 'lens.mcp.desc', status: 'status.live' },
]

// One lab is shown at a time so the page stays a portfolio, not a long article.
export function Labs({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  const [active, setActive] = useState<LabId>('rag')

  return (
    <section className="block" id="labs" aria-labelledby="labs-title">
      <p className="eyebrow">04 / {t('nav.labs')}</p>
      <h2 id="labs-title" className="block-title">
        {t('lenses.title')}
      </h2>
      <p className="block-lead">{t('lenses.intro')}</p>
      <ul className="lens-grid">
        {LABS.map((lab) => (
          <li key={lab.id}>
            <button
              type="button"
              className={active === lab.id ? 'lens lens-active' : 'lens'}
              aria-pressed={active === lab.id}
              onClick={() => setActive(lab.id)}
            >
              <span className="lens-name">{t(lab.name)}</span>
              <span className="lens-desc">{t(lab.desc)}</span>
              <span className={lab.status === 'status.live' ? 'badge badge-live' : 'badge'}>
                {t(lab.status)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {active === 'rag' ? <RagDemo locale={locale} /> : null}
      {active === 'graph' ? <GraphDemo locale={locale} /> : null}
      {active === 'mcp' ? <McpDemo locale={locale} /> : null}
    </section>
  )
}
