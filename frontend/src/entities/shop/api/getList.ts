import { api } from '@/shared/api'
import type { List } from '../types'

export async function getList<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  const { items } = await api<List<T>>(path, { signal })
  return items
}
