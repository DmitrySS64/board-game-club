import { FileText, ImagePlus, Paperclip } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { Button, Card, Input, Select, cn } from '@/shared/ui'
import { FormError } from './common'
import { acceptedTypes, checkFiles, type ProductForm } from './product-form'

export function LanguageOptions() {
  return (
    <>
      <option value="ru">Русский</option>
      <option value="en">Английский</option>
    </>
  )
}

function FilePicker({
  kind,
  count,
  onPick,
}: {
  kind: keyof typeof acceptedTypes
  count: number
  onPick: (files: File[]) => void
}) {
  const ref = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string>()
  const photo = kind === 'photos'
  const label = photo ? 'Добавить фотографии' : 'Прикрепить файлы'

  return (
    <div className="space-y-2">
      <input
        ref={ref}
        type="file"
        multiple
        hidden
        aria-label={label}
        accept={acceptedTypes[kind].join(',')}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
          event.target.value = ''
          const warning = checkFiles(files, kind, count)
          setError(warning)
          if (files.length && !warning) onPick(files)
        }}
      />
      <Button variant="secondary" disabled={count >= 20} onClick={() => ref.current?.click()}>
        {photo ? <ImagePlus size={16} aria-hidden /> : <Paperclip size={16} aria-hidden />} {label}
      </Button>
      <p className="text-sm text-slate-600">
        {photo
          ? 'JPG, PNG или WebP. Первое фото станет обложкой.'
          : 'PDF. Укажите название и язык каждого файла.'}{' '}
        До 20 файлов по 10 МБ.
      </p>
      <FormError message={error} />
    </div>
  )
}

function PhotoPreview({ file, first }: { file: File; first: boolean }) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    const source = URL.createObjectURL(file)
    setUrl(source)
    return () => URL.revokeObjectURL(source)
  }, [file])

  return (
    <img
      alt={file.name}
      src={url}
      className={cn(
        'rounded-lg bg-slate-100 object-cover',
        first ? 'aspect-5/3 w-full' : 'size-16 shrink-0',
      )}
    />
  )
}

export function ProductMedia() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()
  const photos = useFieldArray({ control, name: 'photos' })
  const attachments = useFieldArray({ control, name: 'attachments' })

  return (
    <Card className="min-w-0 space-y-4">
      <h2 className="text-xl font-bold">Фото товара</h2>
      {photos.fields.map(({ file, id }, index) => (
        <div key={id} className={cn('flex gap-2', index === 0 ? 'flex-col' : 'items-center')}>
          <PhotoPreview file={file} first={index === 0} />
          <div className="flex min-w-0 grow items-center gap-2">
            <span className="grow truncate text-sm" title={file.name}>
              {file.name}
            </span>
            {index > 0 && (
              <Button variant="ghost" size="sm" onClick={() => photos.move(index, 0)}>
                На обложку
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              aria-label={`Убрать фото ${file.name}`}
              onClick={() => photos.remove(index)}
            >
              Убрать
            </Button>
          </div>
        </div>
      ))}
      <FilePicker
        kind="photos"
        count={photos.fields.length}
        onPick={(files) =>
          photos.append(
            files.map((file) => ({ file })),
            { shouldFocus: false },
          )
        }
      />
      <h2 className="border-t border-slate-200 pt-4 text-xl font-bold">Приложения к игре</h2>
      {attachments.fields.map(({ file, id }, index) => (
        <div key={id} className="space-y-2 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <FileText size={18} className="shrink-0 text-blue-700" aria-hidden />
            <span className="grow truncate text-sm" title={file.name}>
              {file.name}
            </span>
            <Button
              variant="ghost"
              size="sm"
              aria-label={`Убрать приложение ${file.name}`}
              onClick={() => attachments.remove(index)}
            >
              Убрать
            </Button>
          </div>
          <Input
            {...register(`attachments.${index}.title`)}
            aria-label={`Название файла ${index + 1}`}
            placeholder="Название для покупателя"
            aria-invalid={Boolean(errors.attachments?.[index]?.title)}
          />
          <FormError message={errors.attachments?.[index]?.title?.message} />
          <div className="grid grid-cols-2 gap-3">
            <Select
              {...register(`attachments.${index}.language`)}
              aria-label={`Язык файла ${index + 1}`}
            >
              <LanguageOptions />
            </Select>
            <Select {...register(`attachments.${index}.kind`)} aria-label={`Тип файла ${index + 1}`}>
              <option value="rules">Правила</option>
              <option value="manual">Инструкция</option>
              <option value="other">Другое</option>
            </Select>
          </div>
        </div>
      ))}
      <FilePicker
        kind="attachments"
        count={attachments.fields.length}
        onPick={(files) =>
          attachments.append(
            files.map((file) => ({
              file,
              title: file.name.replace(/\.pdf$/i, '').slice(0, 160),
              language: 'ru' as const,
              kind: 'rules' as const,
            })),
            { shouldFocus: false },
          )
        }
      />
    </Card>
  )
}
