import type { AuditEvent } from '@/entities/shop'
import { DataTable } from '../../common/component/DataTable'
import { PageTitle } from '../../common/component/PageTitle'
import { auditDate, auditTime } from '../../common/const/dateFormats'
import { useAdminList } from '../../common/hook/useAdminList'
import { describeAuditEvent } from '../lib/describeAuditEvent'

export function AdminAuditPage() {
  const query = useAdminList<AuditEvent>('audit')
  return (
    <>
      <div className="flex items-center justify-between">
        <PageTitle>Журнал действий</PageTitle>
        <span className="text-sm text-slate-600">Томское время</span>
      </div>
      <DataTable query={query} headings={['Дата', 'Время', 'Действие']} emptyText="Записей пока нет.">
        {query.data?.map((event) => {
          const timestamp = new Date(event.occurredAt)
          return (
            <tr key={event.id}>
              <td className="w-44">{auditDate.format(timestamp)}</td>
              <td className="w-44">{auditTime.format(timestamp)}</td>
              <td className="wrap-anywhere">{describeAuditEvent(event)}</td>
            </tr>
          )
        })}
      </DataTable>
    </>
  )
}
