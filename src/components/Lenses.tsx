import { makeTranslator, type Locale, type MessageKey } from '../i18n'

interface Lens {
  id: string
  name: MessageKey
  desc: MessageKey
  live: boolean
  href: string | null
  statusKey?: MessageKey
}

const LENSES: readonly Lens[] = [
  { id: 'rag', name: 'lens.rag.name', desc: 'lens.rag.desc', live: true, href: '#rag' },
  { id: 'graph', name: 'lens.graph.name', desc: 'lens.graph.desc', live: true, href: '#graph' },
  { id: 'mcp', name: 'lens.mcp.name', desc: 'lens.mcp.desc', live: true, href: '#mcp' },
  { id: 'ft', name: 'lens.ft.name', desc: 'lens.ft.desc', live: false, href: '#ft', statusKey: 'status.preview' },
]

export function Lenses({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  return (
    <section className="block" id="demos" aria-labelledby="lenses-title">
      <h2 id="lenses-title" className="block-title">
        {t('lenses.title')}
      </h2>
      <p className="block-lead">{t('lenses.intro')}</p>
      <ul className="lens-grid">
        {LENSES.map((lens) => (
          <li key={lens.id} className={lens.live ? 'lens lens-live' : 'lens'}>
            <h3 className="lens-name">
              {lens.href === null ? t(lens.name) : <a href={lens.href}>{t(lens.name)}</a>}
            </h3>
            <p className="lens-desc">{t(lens.desc)}</p>
            <span className={lens.live ? 'badge badge-live' : 'badge'}>
              {t(lens.statusKey ?? (lens.live ? 'status.live' : 'status.next'))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
