import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '@/entities/shop'
import { Button } from '@/shared/ui'
import { DataTable } from '../../common/component/DataTable'
import { FormError } from '../../common/component/FormError'
import { PageTitle } from '../../common/component/PageTitle'
import { adminNewProductPath } from '../../common/const/adminRoutes'
import { useAdminList } from '../../common/hook/useAdminList'
import { useProductActions } from '../hook/useProductActions'
import { DeleteProductModal } from './DeleteProductModal'
import { ProductFilters } from './ProductFilters'
import { ProductRow } from './ProductRow'

export function AdminProductsPage() {
  const products = useAdminList<Product>('products')
  const actions = useProductActions()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const visible = products.data?.filter(
    (product) =>
      (filter === 'all' || filter === product.status) && product.name.toLowerCase().includes(query),
  )

  return (
    <>
      <div className="flex items-center justify-between">
        <PageTitle>Товары</PageTitle>
        <Button asChild>
          <Link to={adminNewProductPath}>
            <Plus size={18} aria-hidden /> Добавить игру
          </Link>
        </Button>
      </div>
      <ProductFilters
        search={search}
        filter={filter}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
      />
      {!actions.selected && <FormError message={actions.error} />}
      <DataTable
        query={products}
        headings={['ID', 'Игра', 'Цена', 'Статус', 'Действия']}
        emptyText={products.data?.length ? 'По этим условиям ничего не найдено.' : 'Товаров пока нет.'}
      >
        {visible?.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            isPending={actions.isPending}
            onToggleStatus={actions.toggleStatus}
            onDelete={actions.requestDelete}
          />
        ))}
      </DataTable>
      <DeleteProductModal
        product={actions.selected}
        isPending={actions.isPending}
        error={actions.error}
        onCancel={actions.cancelDelete}
        onConfirm={actions.confirmDelete}
      />
    </>
  )
}
