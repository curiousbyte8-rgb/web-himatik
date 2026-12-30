import crypto from 'node:crypto'

const WINDOW_MS = 15 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 5

const requestLog = new Map<string, number[]>()

export function hashClientIp(ip: string): string {
  const salt =
    process.env.CONTACT_RATE_LIMIT_SALT ||
    process.env.PAYLOAD_SECRET ||
    'himatik-contact-default-salt'

  return crypto.createHash('sha256').update(`${salt}:${ip}`).digest('hex')
}

export function checkMemoryRateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const cutoff = now - WINDOW_MS
  const existing = (requestLog.get(key) ?? []).filter((ts) => ts > cutoff)

  if (existing.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = existing[0] ?? now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000))
    requestLog.set(key, existing)
    return { allowed: false, retryAfterSeconds }
  }

  existing.push(now)
  requestLog.set(key, existing)
  return { allowed: true, retryAfterSeconds: 0 }
}
