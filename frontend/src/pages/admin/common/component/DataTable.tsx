import type { ReactNode } from 'react'
import { Card, Failure, Loading } from '@/shared/ui'

type DataTableProps = {
  headings: string[]
  children?: ReactNode[]
  emptyText: string
  query: {
    isPending: boolean
    error: Error | null
    refetch: () => void
  }
}

export function DataTable({ headings, children, emptyText, query }: DataTableProps) {
  if (query.error) return <Failure error={query.error} retry={() => query.refetch()} />
  if (query.isPending) return <Loading />
  if (!children?.length) return <Card role="status">{emptyText}</Card>

  return (
    <Card className="overflow-x-auto p-0">
      <table className="w-full text-left text-sm [&_td]:px-5 [&_td]:py-3">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            {headings.map((label) => (
              <th scope="col" key={label} className="px-5 py-3 font-medium whitespace-nowrap">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 border-t border-slate-200">{children}</tbody>
      </table>
    </Card>
  )
}
