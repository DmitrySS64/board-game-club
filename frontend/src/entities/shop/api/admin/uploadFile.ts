import { api } from '@/shared/api'

export async function uploadFile(file: File) {
  const form = new FormData()
  form.append('file', file)
  const { url } = await api<{ url: string }>('/admin/uploads', { method: 'POST', body: form })
  return url
}
