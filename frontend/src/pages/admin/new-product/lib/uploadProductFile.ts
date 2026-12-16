import { api } from '@/shared/api'

export async function uploadProductFile(file: File, uploaded: WeakMap<File, string>) {
  const saved = uploaded.get(file)
  if (saved) return saved
  const form = new FormData()
  form.append('file', file)
  const { url } = await api<{ url: string }>('/admin/uploads', { method: 'POST', body: form })
  uploaded.set(file, url)
  return url
}
