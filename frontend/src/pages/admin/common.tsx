import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import type { List } from '@/entities/shop'
import { api } from '@/shared/api'
import { Card, Failure, Loading } from '@/shared/ui'

export const adminProductsPath = '/admin/products'

export function useAdminList<T>(resource: 'products' | 'orders' | 'audit') {
  return useQuery({
    queryKey: ['admin', resource],
    queryFn: async ({ signal }) => (await api<List<T>>(`/admin/${resource}`, { signal })).items,
    staleTime: 0,
    retry: false,
  })
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="text-[32px] leading-tight font-bold tracking-tight">{children}</h1>
}

export function FormError({ message }: { message?: string }) {
  return message ? (
    <p role="alert" className="text-sm text-red-700">
      {message}
    </p>
  ) : null
}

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
