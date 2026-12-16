import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '@/entities/shop'
import { api } from '@/shared/api'
import { money } from '@/shared/lib'
import { Badge, Button, Input, Modal, Select } from '@/shared/ui'
import { adminProductsPath, DataTable, FormError, PageTitle, useAdminList } from './common'

type ProductChange =
  { id: string; action: 'delete' } | { id: string; action: 'setStatus'; status: Product['status'] }

export function AdminProductsPage() {
  const client = useQueryClient()
  const products = useAdminList<Product>('products')
  const [selected, setSelected] = useState<Product | null>(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const visible = products.data?.filter(
    (product) =>
      (filter === 'all' || filter === product.status) &&
      product.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  const update = useMutation({
    mutationFn: (change: ProductChange) =>
      api(
        `${adminProductsPath}/${change.id}`,
        change.action === 'delete'
          ? { method: 'DELETE' }
          : {
              method: 'PATCH',
              body: JSON.stringify({ status: change.status }),
            },
      ),
    onSuccess: async () => {
      setSelected(null)
      await Promise.all([
        client.invalidateQueries({ queryKey: ['admin', 'products'] }),
        client.invalidateQueries({ queryKey: ['products'] }),
      ])
    },
  })

  function cancelDelete() {
    if (!update.isPending) {
      setSelected(null)
      update.reset()
    }
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <PageTitle>Товары</PageTitle>
        <Button asChild>
          <Link to="/admin/products/new">
            <Plus size={18} aria-hidden /> Добавить игру
          </Link>
        </Button>
      </div>
      <div className="flex gap-3">
        <div className="relative w-88">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
            size={18}
            aria-hidden
          />
          <Input
            className="pl-10"
            type="search"
            aria-label="Поиск по названию"
            placeholder="Поиск по названию"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Select
          className="w-56"
          aria-label="Статус товара"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">Все статусы</option>
          <option value="published">Опубликованные</option>
          <option value="hidden">Скрытые</option>
        </Select>
        {(search || filter !== 'all') && (
          <Button
            variant="ghost"
            onClick={() => {
              setSearch('')
              setFilter('all')
            }}
          >
            Сбросить фильтры
          </Button>
        )}
      </div>
      {!selected && <FormError message={update.error?.message} />}
      <DataTable
        query={products}
        headings={['ID', 'Игра', 'Цена', 'Статус', 'Действия']}
        emptyText={products.data?.length ? 'По этим условиям ничего не найдено.' : 'Товаров пока нет.'}
      >
        {visible?.map((product) => {
          const published = product.status === 'published'
          return (
            <tr key={product.id}>
              <td className="text-slate-500">{product.id}</td>
              <td className="max-w-80 font-semibold wrap-anywhere">{product.name}</td>
              <td className="whitespace-nowrap">{money(product.priceRub)}</td>
              <td>
                <Badge variant={published ? 'success' : 'muted'}>
                  {published ? 'Опубликован' : 'Скрыт'}
                </Badge>
              </td>
              <td className="w-72">
                <div className="flex items-center gap-6">
                  <Button
                    variant="secondary"
                    disabled={update.isPending}
                    onClick={() =>
                      update.mutate({
                        action: 'setStatus',
                        id: product.id,
                        status: published ? 'hidden' : 'published',
                      })
                    }
                  >
                    {published ? 'Скрыть' : 'Показать'}
                  </Button>
                  <Button
                    variant="ghost"
                    disabled={update.isPending}
                    className="hover:text-red-700"
                    onClick={() => {
                      update.reset()
                      setSelected(product)
                    }}
                  >
                    <Trash2 size={16} aria-hidden /> Удалить
                  </Button>
                </div>
              </td>
            </tr>
          )
        })}
      </DataTable>
      <Modal open={Boolean(selected)} onClose={cancelDelete} title="Удалить игру?">
        {selected && (
          <div className="space-y-5">
            <p className="wrap-anywhere text-slate-600">
              Игра «<strong className="text-slate-900">{selected.name}</strong>» исчезнет из каталога без
              возможности восстановления. В прошлых заказах она останется.
            </p>
            {selected.status === 'published' && (
              <p className="text-sm text-slate-600">Если игра временно недоступна, её можно скрыть.</p>
            )}
            <FormError message={update.error?.message} />
            <div className="flex justify-end gap-3">
              <Button variant="secondary" autoFocus onClick={cancelDelete} disabled={update.isPending}>
                Отмена
              </Button>
              <Button
                variant="danger"
                disabled={update.isPending}
                onClick={() => update.mutate({ action: 'delete', id: selected.id })}
              >
                {update.isPending ? 'Удаляем…' : 'Удалить игру'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
