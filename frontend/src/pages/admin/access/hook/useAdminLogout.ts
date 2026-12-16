import { adminQueries } from '@/entities/shop/api'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { shop } from '@/entities/shop'

export function useAdminLogout() {
  const navigate = useNavigate()
  const client = useQueryClient()

  return async function logout() {
    await shop.logout()
    client.removeQueries({ queryKey: adminQueries.all() })
    navigate('/admin/login', { replace: true })
  }
}
