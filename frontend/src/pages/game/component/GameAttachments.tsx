import { Download, FileText } from 'lucide-react'
import type { Product } from '@/entities/shop'
import { languageName } from '@/shared/lib'
import { Card } from '@/shared/ui'

export function GameAttachments({ attachments }: { attachments: Product['attachments'] }) {
  return (
    <Card>
      <h2 className="mb-4">Файлы игры</h2>
      {attachments.length === 0 && <p className="text-slate-600">Пока нет приложений.</p>}
      {attachments.map((file) => (
        <a
          href={file.url}
          key={file.id}
          className="group flex items-center gap-3 border-t border-slate-200 py-4 text-blue-700 last:pb-0"
          download
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-blue-50">
            <FileText size={21} />
          </span>
          <div className="grow">
            <p className="font-semibold break-words group-hover:underline">{file.title}</p>
            <p className="mt-1 text-[13px] text-slate-600">
              PDF{file.language ? ' · ' + languageName(file.language) : ''}
            </p>
          </div>
          <Download size={19} className="shrink-0" />
        </a>
      ))}
    </Card>
  )
}
