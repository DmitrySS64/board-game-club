import { useFieldArray, useFormContext } from 'react-hook-form'
import { Button, cn } from '@/shared/ui'
import type { ProductForm } from '../model/ProductForm'
import { FilePicker } from './FilePicker'
import { PhotoPreview } from './PhotoPreview'

export function ProductPhotos() {
  const { control } = useFormContext<ProductForm>()
  const photos = useFieldArray({ control, name: 'photos' })

  return (
    <>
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
    </>
  )
}
