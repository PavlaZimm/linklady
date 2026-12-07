import { createHmac, createHash } from 'node:crypto'
import type { ContactInput } from './contact-validation'

const HOUR_MS = 3_600_000
const DAY_MS = 86_400_000

type BucketRule = {
  key: string
  windowMs: number
  limit: number
}

// In-memory sliding windows per serverless instance. No contact text or raw
// email/IP is stored; expired entries are pruned on every check. Resend's own
// daily quota and Idempotency-Key provide the upstream safety net.
const buckets = new Map<string, Map<string, number>>()

export function resetContactRateLimits(): void {
  buckets.clear()
}

function checkAndRecordLimit(rules: BucketRule[], member: string, now: number): boolean {
  for (const { key, windowMs, limit } of rules) {
    const entries = buckets.get(key)
    if (!entries) continue
    entries.forEach((ts, entryMember) => {
      if (now - ts >= windowMs) entries.delete(entryMember)
    })
    if (entries.size === 0) {
      buckets.delete(key)
      continue
    }
    if (!entries.has(member) && entries.size >= limit) return false
  }

  for (const { key } of rules) {
    let entries = buckets.get(key)
    if (!entries) {
      entries = new Map<string, number>()
      buckets.set(key, entries)
    }
    if (!entries.has(member)) entries.set(member, now)
  }
  return true
}

export async function sendContactEmail(data: ContactInput, request: Request): Promise<'accepted' | 'limited' | 'unavailable'> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey || !data.requestId) return 'unavailable'
  const sender = 'Linklady – formulář <formular@linklady.cz>'
  const recipient = 'zimmermannovap@gmail.com'
  const text = [`Jméno: ${data.name}`, `E-mail: ${data.email}`, `Telefon: ${data.phone || ''}`, `Služba: ${data.service || ''}`, '', data.message].join('\n')
  const payload = { from: sender, to: [recipient], reply_to: data.email, subject: `Poptávka z Linklady: ${data.subject.replace(/[\r\n]/g, ' ')}`, text }
  const fingerprint = createHash('sha256').update(JSON.stringify(payload)).digest('hex')
  const member = `${data.requestId}-${fingerprint}`
  const hash = (value: string) => createHmac('sha256', apiKey).update(value).digest('hex')
  // Vercel overwrites this header; never use an arbitrary client-supplied IP header.
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()
  if (process.env.VERCEL && !ip) return 'unavailable'

  const allowed = checkAndRecordLimit(
    [
      { key: `email:${hash(data.email)}`, windowMs: HOUR_MS, limit: 5 },
      { key: `ip:${hash(ip || 'local')}`, windowMs: HOUR_MS, limit: 5 },
      { key: 'daily', windowMs: DAY_MS, limit: 90 },
    ],
    member,
    Date.now(),
  )
  if (!allowed) return 'limited'

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': `contact-${member}` },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    })
    const result: unknown = await response.json()
    if (response.ok && typeof result === 'object' && result !== null && 'id' in result && typeof result.id === 'string' && result.id.length > 0) {
      return 'accepted'
    }
    console.error('Resend contact delivery failed', { status: response.status })
    return 'unavailable'
  } catch (error) {
    console.error('Resend contact delivery error', { name: error instanceof Error ? error.name : 'unknown' })
    return 'unavailable'
  }
}
