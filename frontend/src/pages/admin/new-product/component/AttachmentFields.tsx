import { FileText } from 'lucide-react'
import { useFormContext } from 'react-hook-form'
import { Button, Input, Select } from '@/shared/ui'
import { FormError } from '../../common/component/FormError'
import type { ProductForm } from '../model/ProductForm'
import { LanguageOptions } from './LanguageOptions'

type AttachmentFieldsProps = {
  file: File
  index: number
  onRemove: () => void
}

export function AttachmentFields({ file, index, onRemove }: AttachmentFieldsProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductForm>()
  const error = errors.attachments?.[index]?.title

  return (
    <div className="space-y-2 border-b border-slate-200 pb-4">
      <div className="flex items-center gap-2">
        <FileText size={18} className="shrink-0 text-blue-700" aria-hidden />
        <span className="grow truncate text-sm" title={file.name}>
          {file.name}
        </span>
        <Button
          variant="ghost"
          size="sm"
          aria-label={`Убрать приложение ${file.name}`}
          onClick={onRemove}
        >
          Убрать
        </Button>
      </div>
      <Input
        {...register(`attachments.${index}.title`)}
        aria-label={`Название файла ${index + 1}`}
        placeholder="Название для покупателя"
        aria-invalid={Boolean(error)}
      />
      <FormError message={error?.message} />
      <div className="grid grid-cols-2 gap-3">
        <Select {...register(`attachments.${index}.language`)} aria-label={`Язык файла ${index + 1}`}>
          <LanguageOptions />
        </Select>
        <Select {...register(`attachments.${index}.kind`)} aria-label={`Тип файла ${index + 1}`}>
          <option value="rules">Правила</option>
          <option value="manual">Инструкция</option>
          <option value="other">Другое</option>
        </Select>
      </div>
    </div>
  )
}
