import Anthropic from '@anthropic-ai/sdk'
import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import { createAskHandler } from './src/server/ask'

const MAX_BODY_BYTES = 4_000

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.setEncoding('utf8')
    req.on('data', (chunk: string) => {
      body += chunk
      if (body.length > MAX_BODY_BYTES) req.destroy()
    })
    req.on('end', () => resolve(body))
    req.on('error', reject)
  })
}

// Serves the same /api/ask handler that runs on Vercel, so `npm run dev` and
// `npm run preview` answer questions too. The key comes from .env (never bundled).
function askApi(apiKey: string | undefined): Plugin {
  const handleAsk = createAskHandler({
    client: apiKey ? new Anthropic({ apiKey, maxRetries: 1, timeout: 30_000 }) : null,
    log: (entry) => console.log('[api/ask]', JSON.stringify(entry)),
  })
  const middleware: Connect.NextHandleFunction = (req, res: ServerResponse, next) => {
    if (req.url?.split('?')[0] !== '/api/ask') return next()
    void (async () => {
      const headers = new Headers()
      for (const [key, value] of Object.entries(req.headers)) {
        if (typeof value === 'string') headers.set(key, value)
      }
      headers.set('x-forwarded-for', req.socket.remoteAddress ?? 'local')
      const method = req.method ?? 'GET'
      const body = method === 'POST' ? await readBody(req) : undefined
      // Closing the tab aborts the request, which stops the model call too.
      const abort = new AbortController()
      res.on('close', () => abort.abort())
      const response = await handleAsk(
        new Request(`http://${req.headers.host ?? 'localhost'}${req.url}`, { method, headers, body, signal: abort.signal }),
      )
      res.statusCode = response.status
      response.headers.forEach((value, key) => res.setHeader(key, value))
      if (response.body === null) return void res.end()
      const reader = response.body.getReader()
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        res.write(value)
      }
      res.end()
    })().catch(next)
  }
  return {
    name: 'ask-api',
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react(), askApi(env.ANTHROPIC_API_KEY || env.CLAUDE_API)],
    // The 3D graph chunk (three.js) is about 580 KB minified but loads lazily,
    // outside the initial budget that check:budget enforces.
    // Two entry pages: the English root and the Portuguese /pt/ twin.
    build: {
      chunkSizeWarningLimit: 650,
      rollupOptions: {
        input: { main: resolve(import.meta.dirname, 'index.html'), pt: resolve(import.meta.dirname, 'pt/index.html') },
      },
    },
  }
})
