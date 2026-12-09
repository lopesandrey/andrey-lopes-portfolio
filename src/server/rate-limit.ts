// In-memory limits for the ask endpoint. They live in one server instance, so
// they slow down abuse rather than stop it; the hard ceiling is the monthly
// spend limit set on the Anthropic workspace.

export interface RateLimitOptions {
  perClient: number
  windowMs: number
  perDay: number
}

export type RateLimitResult = 'ok' | 'client' | 'daily'

export interface RateLimiter {
  take(clientKey: string, now: number): RateLimitResult
}

export const DEFAULT_LIMITS: RateLimitOptions = { perClient: 8, windowMs: 10 * 60_000, perDay: 300 }

const DAY_MS = 24 * 60 * 60_000
const MAX_TRACKED_CLIENTS = 5_000

export function createRateLimiter(options: RateLimitOptions = DEFAULT_LIMITS): RateLimiter {
  const hits = new Map<string, number[]>()
  let dayStart = 0
  let dayCount = 0

  return {
    take(clientKey, now) {
      if (now - dayStart >= DAY_MS) {
        dayStart = now
        dayCount = 0
      }
      if (dayCount >= options.perDay) return 'daily'

      const recent = (hits.get(clientKey) ?? []).filter((time) => now - time < options.windowMs)
      if (recent.length >= options.perClient) {
        hits.set(clientKey, recent)
        return 'client'
      }
      recent.push(now)
      hits.delete(clientKey)
      hits.set(clientKey, recent)
      // Forget the oldest clients so the map cannot grow without bound.
      while (hits.size > MAX_TRACKED_CLIENTS) {
        const oldest = hits.keys().next().value
        if (oldest === undefined) break
        hits.delete(oldest)
      }
      dayCount += 1
      return 'ok'
    },
  }
}

/** The client address as the platform reports it; Vercel sets x-forwarded-for itself. */
export function clientKeyOf(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || request.headers.get('x-real-ip') || 'unknown'
}
