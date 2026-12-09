import Anthropic from '@anthropic-ai/sdk'
import { createAskHandler } from '../src/server/ask.js'

// Vercel function for POST /api/ask. The key stays on the server; without it
// the endpoint answers 503 and the page explains that the assistant is off.
const apiKey = process.env.ANTHROPIC_API_KEY ?? process.env.CLAUDE_API

const handleAsk = createAskHandler({
  client: apiKey ? new Anthropic({ apiKey, maxRetries: 1, timeout: 30_000 }) : null,
  log: (entry) => console.log(JSON.stringify(entry)),
})

export default {
  fetch: handleAsk,
}
