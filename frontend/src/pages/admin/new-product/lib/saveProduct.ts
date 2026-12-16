import type { Product } from '@/entities/shop'
import { api } from '@/shared/api'
import type { ProductForm } from '../model/ProductForm'
import { uploadProductFile } from './uploadProductFile'

// Отправляем файлы только после проверки всей формы. При повторной попытке
// уже загруженные файлы можно использовать повторно.
export async function saveProduct(data: ProductForm, uploaded: WeakMap<File, string>) {
  const { photos, attachments, ...fields } = data
  const draft: Omit<Product, 'id' | 'imageUrl'> = {
    ...fields,
    status: 'hidden',
    photos: [],
    attachments: [],
  }
  for (const [index, { file }] of photos.entries()) {
    draft.photos.push({
      id: `p${index + 1}`,
      url: await uploadProductFile(file, uploaded),
      alt: `${data.name}, фото ${index + 1}`,
      sortOrder: index + 1,
    })
  }
  for (const [index, { file, ...metadata }] of attachments.entries()) {
    draft.attachments.push({
      ...metadata,
      id: `f${index + 1}`,
      url: await uploadProductFile(file, uploaded),
      mimeType: file.type,
    })
  }
  return api<Product>('/admin/products', { method: 'POST', body: JSON.stringify(draft) })
}
