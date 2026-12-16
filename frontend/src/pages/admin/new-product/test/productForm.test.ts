import { describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api'
import { checkFiles } from '../lib/checkFiles'
import { saveProduct } from '../lib/saveProduct'
import type { ProductForm } from '../model/ProductForm'
import { productSchema } from '../schema/productSchema'

vi.mock('@/shared/api', () => ({ api: vi.fn() }))

const game: ProductForm = {
  name: 'Мачи Коро',
  priceRub: 1490,
  categoryId: 'c1',
  manufacturer: 'Hobby World',
  language: 'ru',
  minPlayers: 2,
  maxPlayers: 5,
  minDurationMinutes: 30,
  maxDurationMinutes: 45,
  minAge: 7,
  description: 'Стройте город и первыми откройте все достопримечательности.',
  contents: [],
  photos: [],
  attachments: [],
}

describe('Добавление настольной игры', () => {
  it('проверяет цену, название и обе границы диапазонов', () => {
    const result = productSchema.safeParse({
      ...game,
      name: '   ',
      priceRub: 0,
      maxPlayers: 1,
      maxDurationMinutes: 20,
    })
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(
      expect.arrayContaining(['name', 'priceRub', 'maxPlayers', 'maxDurationMinutes']),
    )
    expect(productSchema.safeParse({ ...game, maxDurationMinutes: 30, minAge: 0 }).success).toBe(true)
  })

  it('отклоняет чужой формат, пустой файл и превышение числа приложений', () => {
    const rules = new File(['PDF'], 'rules.pdf', { type: 'application/pdf' })
    expect(checkFiles([rules], 'photos', 0)).toMatch(/формат/)
    expect(checkFiles([new File([], 'empty.pdf', { type: rules.type })], 'attachments', 0)).toMatch(
      /пуст/,
    )
    expect(checkFiles([rules], 'attachments', 20)).toMatch(/до 20/)
    expect(checkFiles([rules], 'attachments', 19)).toBeUndefined()
  })

  it('сохраняет порядок фото, язык файла и скрытый статус, при повторе не загружает файлы заново', async () => {
    const photos = ['a', 'b'].map((name) => ({
      file: new File([name], name + '.png', { type: 'image/png' }),
    }))
    const file = new File(['PDF'], 'rules.pdf', { type: 'application/pdf' })
    const form = productSchema.parse({
      ...game,
      photos,
      attachments: [{ title: 'Rules', kind: 'rules', language: 'en', file }],
    })
    const mock = vi.mocked(api)
    mock
      .mockResolvedValueOnce({ url: '/assets/uploads/a.png' })
      .mockResolvedValueOnce({ url: '/assets/uploads/b.png' })
      .mockResolvedValueOnce({ url: '/assets/uploads/rules.pdf' })
      .mockRejectedValueOnce(new Error('Сервер недоступен'))
      .mockResolvedValueOnce({ id: 'machi-koro' })
    const uploaded = new WeakMap<File, string>()
    await expect(saveProduct(form, uploaded)).rejects.toThrow('Сервер недоступен')
    await saveProduct(form, uploaded)
    expect(mock).toHaveBeenCalledTimes(5)
    expect(mock.mock.calls[0][1]?.body).toBeInstanceOf(FormData)
    expect(mock.mock.calls[4][0]).toBe('/admin/products')
    expect(JSON.parse(String(mock.mock.calls[4][1]?.body))).toMatchObject({
      status: 'hidden',
      photos: [
        { url: '/assets/uploads/a.png', sortOrder: 1 },
        { url: '/assets/uploads/b.png', sortOrder: 2 },
      ],
      attachments: [{ url: '/assets/uploads/rules.pdf', title: 'Rules', language: 'en', kind: 'rules' }],
    })
  })
})
