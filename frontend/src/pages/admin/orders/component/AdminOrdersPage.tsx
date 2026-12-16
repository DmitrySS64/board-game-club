import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { adminQueries } from '@/entities/shop/api'
import { DataTable } from '../../common/component/DataTable'
import { PageTitle } from '../../common/component/PageTitle'
import { OrderRow } from './OrderRow'

export function AdminOrdersPage() {
  const query = useQuery(adminQueries.orders())
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <>
      <PageTitle>Заказы</PageTitle>
      <DataTable
        query={query}
        headings={['Номер', 'Создан', 'Покупатель', 'Позиций', 'Сумма', 'Детали']}
        emptyText="Заказов пока нет."
      >
        {query.data?.map((order) => (
          <OrderRow
            key={order.id}
            order={order}
            open={expanded === order.id}
            onToggle={() => setExpanded(expanded === order.id ? null : order.id)}
          />
        ))}
      </DataTable>
    </>
  )
}
