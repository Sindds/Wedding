import { timingSafeEqual } from 'node:crypto'

export type AuthResult = 'ok' | 'unauthorized' | 'misconfigured'

export function checkAdminToken(
  provided: string | null | undefined,
  expected: string | undefined = process.env.ADMIN_TOKEN,
): AuthResult {
  if (!expected) return 'misconfigured'
  if (!provided) return 'unauthorized'
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return 'unauthorized'
  return timingSafeEqual(a, b) ? 'ok' : 'unauthorized'
}
