import { useFieldArray, useFormContext } from 'react-hook-form'
import type { ProductForm } from '../model/ProductForm'
import { AttachmentFields } from './AttachmentFields'
import { FilePicker } from './FilePicker'

export function ProductAttachments() {
  const { control } = useFormContext<ProductForm>()
  const attachments = useFieldArray({ control, name: 'attachments' })

  return (
    <>
      <h2 className="border-t border-slate-200 pt-4 text-xl font-bold">Приложения к игре</h2>
      {attachments.fields.map(({ file, id }, index) => (
        <AttachmentFields
          key={id}
          file={file}
          index={index}
          onRemove={() => attachments.remove(index)}
        />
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
    </>
  )
}
