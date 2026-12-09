import { useId, useState } from 'react'
import { makeTranslator, type Locale } from '../i18n'
import { handleRequest } from '../demo/mcp'

const MAX_REQUEST_LENGTH = 2000

const TEMPLATES: readonly { label: string; body: object }[] = [
  { label: 'initialize', body: { jsonrpc: '2.0', id: 1, method: 'initialize' } },
  { label: 'tools/list', body: { jsonrpc: '2.0', id: 2, method: 'tools/list' } },
  {
    label: 'search_notes',
    body: {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: { name: 'search_notes', arguments: { query: 'Gantt chart', limit: 2 } },
    },
  },
  {
    label: 'get_note',
    body: { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_note', arguments: { id: 'simracing' } } },
  },
  {
    label: 'get_neighbors',
    body: {
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: { name: 'get_neighbors', arguments: { concept: 'Movies' } },
    },
  },
]

const pretty = (value: unknown) => JSON.stringify(value, null, 2)

export function McpDemo({ locale }: { locale: Locale }) {
  const t = makeTranslator(locale)
  const requestId = useId()
  const [request, setRequest] = useState(() => pretty(TEMPLATES[1]!.body))
  const [response, setResponse] = useState<string | null>(null)

  const send = () => {
    try {
      setResponse(pretty(handleRequest(JSON.parse(request) as unknown)))
    } catch {
      setResponse(pretty({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }))
    }
  }

  return (
    <section className="block demo" id="mcp" aria-labelledby="mcp-title">
      <h2 id="mcp-title" className="block-title">
        {t('mcp.title')}
      </h2>
      <aside className="explain">
        <h3 className="explain-title">{t('explain.title')}</h3>
        <p>{t('mcp.explain')}</p>
      </aside>

      <div className="examples" role="group" aria-label={t('mcp.templates')}>
        {TEMPLATES.map((template) => (
          <button
            key={template.label}
            type="button"
            className="chip-button"
            onClick={() => {
              setRequest(pretty(template.body))
              setResponse(null)
            }}
          >
            {template.label}
          </button>
        ))}
      </div>

      <div className="mcp-layout">
        <div>
          <label className="field-label" htmlFor={requestId}>
            {t('mcp.request')}
          </label>
          <textarea
            id={requestId}
            className="field code"
            rows={12}
            spellCheck={false}
            maxLength={MAX_REQUEST_LENGTH}
            value={request}
            onChange={(event) => setRequest(event.target.value)}
          />
          <button type="button" className="cta cta-small" onClick={send}>
            {t('mcp.send')}
          </button>
        </div>
        <div aria-live="polite">
          <h3 className="field-label">{t('mcp.response')}</h3>
          <pre className="code-out">{response ?? t('mcp.waiting')}</pre>
        </div>
      </div>
    </section>
  )
}
