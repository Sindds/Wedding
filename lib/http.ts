import { NextRequest, NextResponse } from 'next/server'
import { checkAdminToken } from '@/lib/auth'
import { StorageConfigError } from '@/lib/storage'

export function requireAdmin(req: NextRequest): NextResponse | null {
  const result = checkAdminToken(req.headers.get('x-admin-token'))
  if (result === 'misconfigured') {
    console.error('[admin] ADMIN_TOKEN не задан — доступ к админке закрыт')
    return NextResponse.json({ error: 'Админка не настроена: задайте переменную ADMIN_TOKEN на сервере' }, { status: 503 })
  }
  if (result === 'unauthorized') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return null
}

export async function readJsonBody(
  req: NextRequest,
  maxBytes: number,
): Promise<{ ok: true; data: unknown } | { ok: false; status: 400 | 413 }> {
  const text = await req.text()
  if (Buffer.byteLength(text, 'utf-8') > maxBytes) return { ok: false, status: 413 }
  try {
    return { ok: true, data: JSON.parse(text) }
  } catch {
    return { ok: false, status: 400 }
  }
}

export function storageErrorResponse(err: unknown, context: string): NextResponse {
  console.error(`[${context}]`, err)
  if (err instanceof StorageConfigError) {
    return NextResponse.json({ error: err.message }, { status: 503 })
  }
  return NextResponse.json({ error: 'Ошибка базы данных — подробности в логах сервера' }, { status: 500 })
}
