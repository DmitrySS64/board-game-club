import { z } from 'zod'
import type { Product } from '@/entities/shop'
import { api } from '@/shared/api'

const requiredText = (limit = 160) =>
  z.string().trim().min(1, 'Заполните поле').max(limit, `Не больше ${limit} символов`)

const integer = (max: number, min = 1) =>
  z
    .number({ error: 'Введите число' })
    .int('Нужно целое число')
    .min(min, `Минимум ${min}`)
    .max(max, `Максимум ${max}`)

const language = z.enum(['ru', 'en'])

export const productSchema = z
  .object({
    name: requiredText(),
    categoryId: z.string().min(1, 'Выберите категорию'),
    priceRub: integer(10_000_000),
    manufacturer: requiredText(),
    language,
    minPlayers: integer(100),
    maxPlayers: integer(100),
    minDurationMinutes: integer(1440),
    maxDurationMinutes: integer(1440),
    minAge: integer(99, 0),
    description: requiredText(20_000),
    contents: z.array(z.object({ name: requiredText(), quantity: integer(9999) })).max(100),
    photos: z.array(z.object({ file: z.file() })).max(20),
    attachments: z
      .array(
        z.object({
          file: z.file(),
          title: requiredText(),
          language,
          kind: z.enum(['rules', 'manual', 'other']),
        }),
      )
      .max(20),
  })
  .refine((data) => data.minPlayers <= data.maxPlayers, {
    path: ['maxPlayers'],
    message: 'Меньше минимума игроков',
  })
  .refine((data) => data.minDurationMinutes <= data.maxDurationMinutes, {
    path: ['maxDurationMinutes'],
    message: 'Меньше минимума минут',
  })

export type ProductForm = z.infer<typeof productSchema>

export const acceptedTypes = {
  photos: ['image/jpeg', 'image/png', 'image/webp'],
  attachments: ['application/pdf'],
}

export function checkFiles(files: File[], kind: keyof typeof acceptedTypes, count: number) {
  if (count + files.length > 20) return 'Можно прикрепить до 20 файлов каждого вида.'
  for (const file of files) {
    if (!acceptedTypes[kind].includes(file.type)) return `Неподходящий формат файла «${file.name}».`
    if (file.size === 0) return `Файл «${file.name}» пуст.`
    if (file.size > 10 * 1024 * 1024) return `Файл «${file.name}» больше 10 МБ.`
  }
}

// Отправляем файлы только после проверки всей формы. При повторной попытке
// уже загруженные файлы можно использовать повторно.
export async function saveProduct(data: ProductForm, uploaded: WeakMap<File, string>) {
  async function upload(file: File) {
    const saved = uploaded.get(file)
    if (saved) return saved
    const form = new FormData()
    form.append('file', file)
    const { url } = await api<{ url: string }>('/admin/uploads', { method: 'POST', body: form })
    uploaded.set(file, url)
    return url
  }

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
      url: await upload(file),
      alt: `${data.name}, фото ${index + 1}`,
      sortOrder: index + 1,
    })
  }
  for (const [index, { file, ...metadata }] of attachments.entries()) {
    draft.attachments.push({
      ...metadata,
      id: `f${index + 1}`,
      url: await upload(file),
      mimeType: file.type,
    })
  }
  return api<Product>('/admin/products', { method: 'POST', body: JSON.stringify(draft) })
}
