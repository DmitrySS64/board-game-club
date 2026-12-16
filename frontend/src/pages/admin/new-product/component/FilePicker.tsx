import { ImagePlus, Paperclip } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'
import { acceptedTypes, maxFileSizeMb, maxFilesPerKind } from '../const/fileLimits'
import { checkFiles } from '../lib/checkFiles'

type FilePickerProps = {
  kind: keyof typeof acceptedTypes
  count: number
  onPick: (files: File[]) => void
}

export function FilePicker({ kind, count, onPick }: FilePickerProps) {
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
      <Button
        variant="secondary"
        disabled={count >= maxFilesPerKind}
        onClick={() => ref.current?.click()}
      >
        {photo ? <ImagePlus size={16} aria-hidden /> : <Paperclip size={16} aria-hidden />} {label}
      </Button>
      <p className="text-sm text-slate-600">
        {photo
          ? 'JPG, PNG или WebP. Первое фото станет обложкой.'
          : 'PDF. Укажите название и язык каждого файла.'}{' '}
        До {maxFilesPerKind} файлов по {maxFileSizeMb} МБ.
      </p>
      <FormError message={error} />
    </div>
  )
}
