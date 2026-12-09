// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { clientKeyOf, createRateLimiter } from './rate-limit'

describe('rate limiter', () => {
  it('limits each client inside the window and frees it afterwards', () => {
    const limiter = createRateLimiter({ perClient: 2, windowMs: 1_000, perDay: 100 })
    expect(limiter.take('a', 0)).toBe('ok')
    expect(limiter.take('a', 10)).toBe('ok')
    expect(limiter.take('a', 20)).toBe('client')
    expect(limiter.take('b', 20)).toBe('ok')
    expect(limiter.take('a', 1_500)).toBe('ok')
  })

  it('stops everyone after the daily cap and resets the next day', () => {
    const limiter = createRateLimiter({ perClient: 10, windowMs: 1_000, perDay: 2 })
    expect(limiter.take('a', 0)).toBe('ok')
    expect(limiter.take('b', 0)).toBe('ok')
    expect(limiter.take('c', 0)).toBe('daily')
    expect(limiter.take('c', 24 * 60 * 60_000)).toBe('ok')
  })

  it('reads the first forwarded address', () => {
    const request = new Request('http://localhost', { headers: { 'x-forwarded-for': '203.0.113.1, 10.0.0.1' } })
    expect(clientKeyOf(request)).toBe('203.0.113.1')
    expect(clientKeyOf(new Request('http://localhost'))).toBe('unknown')
  })
})
