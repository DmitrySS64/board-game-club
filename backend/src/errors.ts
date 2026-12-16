import type { ErrorRequestHandler } from 'express'
import { MulterError } from 'multer'
import { ZodError } from 'zod'

export class ApiError extends Error {
  status: number
  fields?: Record<string, string>

  constructor(status: number, message: string, fields?: Record<string, string>) {
    super(message)
    this.status = status
    this.fields = fields
  }
}

const codes: Record<number, string> = {
  400: 'VALIDATION_ERROR', 401: 'UNAUTHORIZED', 403: 'FORBIDDEN',
  404: 'NOT_FOUND', 409: 'CONFLICT', 413: 'PAYLOAD_TOO_LARGE', 500: 'INTERNAL_ERROR',
}

function parseError(err: unknown): ApiError {
  if (err instanceof ApiError) return err
  if (err instanceof ZodError) {
    const fields = Object.fromEntries(err.issues.map(issue => [issue.path.join('.'), issue.message]))
    return new ApiError(400, err.issues[0]?.message ?? 'Проверьте введённые данные', fields)
  }
  if (err instanceof MulterError) {
    return err.code === 'LIMIT_FILE_SIZE'
      ? new ApiError(413, 'Размер файла больше 10 МиБ')
      : new ApiError(400, 'Прикрепите один файл')
  }
  if (err && typeof err === 'object' && 'status' in err) {
    if (err.status === 413) return new ApiError(413, 'Запрос слишком большой')
    if (err.status === 404) return new ApiError(404, 'Файл не найден')
    if (err.status === 400) return new ApiError(400, 'Проверьте формат запроса')
  }
  console.error(err)
  return new ApiError(500, 'Сервер не смог обработать запрос')
}

export const handleError: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err)
  const { status, message, fields } = parseError(err)
  res.status(status).json({ error: { code: codes[status], message, fields } })
}
