import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { resetContactRateLimits, sendContactEmail } from '../lib/contact-resend'

const data = { name: 'Jana', email: 'jana@example.com', subject: 'Web', message: 'Nový web', requestId: 'e6e77fba-8e0c-4daf-9f6c-6925c555d000' }
const req = new Request('https://www.linklady.cz/api/poptavka', { headers: { 'x-vercel-forwarded-for': '192.0.2.1' } })

beforeEach(() => {
  resetContactRateLimits()
  vi.stubEnv('RESEND_API_KEY', 'test-key')
  vi.stubEnv('VERCEL', '1')
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

it('sends directly via Resend without requiring Redis', async () => {
  const f = vi.fn().mockResolvedValue(Response.json({ id: 'email-id' }))
  vi.stubGlobal('fetch', f)
  expect(await sendContactEmail(data, req)).toBe('accepted')
  expect(f).toHaveBeenCalledTimes(1)
  expect(f.mock.calls[0][0]).toBe('https://api.resend.com/emails')
  expect(JSON.parse(f.mock.calls[0][1].body)).toMatchObject({
    from: 'Linklady – formulář <formular@linklady.cz>',
    to: ['zimmermannovap@gmail.com'],
    reply_to: data.email,
  })
})

it('blocks exhausted per-email and per-IP limits without calling Resend', async () => {
  const f = vi.fn(() => Promise.resolve(Response.json({ id: 'email-id' })))
  vi.stubGlobal('fetch', f)
  for (let i = 0; i < 5; i++) {
    expect(await sendContactEmail({ ...data, requestId: `00000000-0000-4000-8000-00000000000${i}` }, req)).toBe('accepted')
  }
  expect(await sendContactEmail({ ...data, requestId: '00000000-0000-4000-8000-000000000009' }, req)).toBe('limited')
  expect(f).toHaveBeenCalledTimes(5)
})

it('retries exactly the same content with the same idempotency key without double-counting', async () => {
  const f = vi.fn((_url: string, _init?: { headers?: Record<string, string> }) => Promise.resolve(Response.json({ id: 'id' })))
  vi.stubGlobal('fetch', f)
  expect(await sendContactEmail(data, req)).toBe('accepted')
  expect(await sendContactEmail(data, req)).toBe('accepted')
  expect(f.mock.calls[0]?.[1]?.headers?.['Idempotency-Key']).toBe(f.mock.calls[1]?.[1]?.headers?.['Idempotency-Key'])
})

it('rejects false upstream success', async () => {
  const f = vi.fn().mockResolvedValue(Response.json({ error: 'bad' }))
  vi.stubGlobal('fetch', f)
  expect(await sendContactEmail(data, req)).toBe('unavailable')
})

it('does not accept missing trusted IP on Vercel', async () => {
  const f = vi.fn()
  vi.stubGlobal('fetch', f)
  expect(await sendContactEmail(data, new Request('https://www.linklady.cz/api/poptavka'))).toBe('unavailable')
  expect(f).not.toHaveBeenCalled()
})
