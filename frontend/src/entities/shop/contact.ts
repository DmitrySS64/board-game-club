import { z } from 'zod'

export const nameSchema = z.string().trim().min(1, 'Введите имя').max(100, 'До 100 символов')
export const emailSchema = z
  .string()
  .trim()
  .max(254, 'До 254 символов')
  .pipe(z.email('Введите адрес в формате ivan@example.com'))
export const phoneSchema = z
  .string()
  .trim()
  .max(32, 'До 32 символов')
  .regex(/^\+?[\d\s()-]+$/, 'Введите номер телефона')
  .refine((value) => {
    const digits = value.replace(/\D/g, '').length
    return digits >= 10 && digits <= 15
  }, 'В номере должно быть от 10 до 15 цифр')
