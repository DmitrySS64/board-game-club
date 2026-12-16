import { uploadFile } from '@/entities/shop/api'

export async function uploadProductFile(file: File, uploaded: WeakMap<File, string>) {
  const saved = uploaded.get(file)
  if (saved) return saved
  const url = await uploadFile(file)
  uploaded.set(file, url)
  return url
}
