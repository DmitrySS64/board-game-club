import { api } from '@/shared/api'
import type { ProductComment } from '../../types'
import { getList } from '../getList'

const commentsPath = (productId: string) => '/products/' + encodeURIComponent(productId) + '/comments'

export function getComments(productId: string, signal?: AbortSignal) {
  return getList<ProductComment>(commentsPath(productId), signal)
}

export function postComment(productId: string, values: { text: string }) {
  return api<ProductComment>(commentsPath(productId), {
    method: 'POST',
    body: JSON.stringify(values),
  })
}
