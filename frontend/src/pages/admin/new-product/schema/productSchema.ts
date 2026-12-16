import { z } from 'zod'
import { maxFilesPerKind } from '../const/fileLimits'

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
    photos: z.array(z.object({ file: z.file() })).max(maxFilesPerKind),
    attachments: z
      .array(
        z.object({
          file: z.file(),
          title: requiredText(),
          language,
          kind: z.enum(['rules', 'manual', 'other']),
        }),
      )
      .max(maxFilesPerKind),
  })
  .refine((data) => data.minPlayers <= data.maxPlayers, {
    path: ['maxPlayers'],
    message: 'Меньше минимума игроков',
  })
  .refine((data) => data.minDurationMinutes <= data.maxDurationMinutes, {
    path: ['maxDurationMinutes'],
    message: 'Меньше минимума минут',
  })
