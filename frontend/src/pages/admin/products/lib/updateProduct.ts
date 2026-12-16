import { api } from '@/shared/api'
import { adminProductsPath } from '../../common/const/adminRoutes'
import type { ProductChange } from '../model/ProductChange'

export function updateProduct(change: ProductChange) {
  return api(
    `${adminProductsPath}/${change.id}`,
    change.action === 'delete'
      ? { method: 'DELETE' }
      : {
          method: 'PATCH',
          body: JSON.stringify({ status: change.status }),
        },
  )
}
