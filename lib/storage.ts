import path from 'node:path'
import type { RsvpEntry } from '@/types'
import { createFileStorage } from '@/lib/storage-file'
import { createPostgresStorage } from '@/lib/storage-postgres'

export interface Storage {
  readEntries(): Promise<RsvpEntry[]>
  addEntry(entry: RsvpEntry): Promise<void>
  /** Число записей, которые удалось удалить. */
  deleteEntries(ids: string[]): Promise<number>
}

export type StorageKind = 'file' | 'postgres'

export class StorageConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'StorageConfigError'
  }
}

type Env = Record<string, string | undefined>

export function resolveStorageConfig(env: Env = process.env):
  | { kind: 'file'; file: string }
  | { kind: 'postgres'; url: string } {
  const onVercel = Boolean(env.VERCEL)
  const dbUrl = env.DATABASE_URL || env.POSTGRES_URL

  if (env.RSVP_DATA_FILE && !onVercel) return { kind: 'file', file: env.RSVP_DATA_FILE }
  if (dbUrl) return { kind: 'postgres', url: dbUrl }
  if (onVercel) {
    throw new StorageConfigError(
      'На Vercel не подключена база данных: нет переменной DATABASE_URL. ' +
      'Подключите Neon в разделе Storage проекта и сделайте Redeploy (см. README → «Деплой на Vercel»).',
    )
  }
  return { kind: 'file', file: path.join(process.cwd(), 'data', 'rsvp.json') }
}

let instance: Storage | null = null
let instanceKey = ''

export function getStorage(): Storage {
  const cfg = resolveStorageConfig()
  const key = cfg.kind === 'file' ? `file:${cfg.file}` : `pg:${cfg.url}`
  if (!instance || instanceKey !== key) {
    instance = cfg.kind === 'file' ? createFileStorage(cfg.file) : createPostgresStorage(cfg.url)
    instanceKey = key
  }
  return instance
}
