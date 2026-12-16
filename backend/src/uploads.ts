import { randomUUID } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Router } from 'express'
import multer from 'multer'
import { ApiError } from './errors.ts'

function extension(file: Express.Multer.File) {
  const bytes = file.buffer
  const prefix = (n: number) => bytes.subarray(0, n)
  switch (file.mimetype) {
    case 'image/png':
      if (prefix(8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'png'
      break
    case 'image/jpeg':
      if (prefix(3).equals(Buffer.from('ffd8ff', 'hex'))) return 'jpg'
      break
    case 'image/webp':
      if (prefix(4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP') return 'webp'
      break
    case 'application/pdf':
      if (prefix(5).toString() === '%PDF-') return 'pdf'
  }
  throw new ApiError(400, 'Выберите изображение PNG, JPEG, WebP или документ PDF')
}

export function createUploads(directory: string) {
  const router = Router()
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024, files: 1, fields: 0 },
  })

  router.post('/admin/uploads', upload.single('file'), (req, res) => {
    if (!req.file) throw new ApiError(400, 'Прикрепите файл')
    const name = randomUUID() + '.' + extension(req.file)
    writeFileSync(join(directory, name), req.file.buffer, { flag: 'wx' })
    res.status(201).json({ url: '/assets/uploads/' + name })
  })

  return router
}
