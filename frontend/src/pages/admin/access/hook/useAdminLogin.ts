import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { shop } from '@/entities/shop'
import { adminQueries, loginAdmin } from '@/entities/shop/api'
import { loginSchema } from '../schema/loginSchema'

export function useAdminLogin() {
  const client = useQueryClient()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: '' },
  })

  const submit = handleSubmit(async (values) => {
    try {
      const session = await loginAdmin(values)
      client.removeQueries({ queryKey: adminQueries.all() })
      shop.setSession(session)
    } catch (error) {
      setError(
        'password',
        {
          message: error instanceof Error ? error.message : 'Не удалось войти. Повторите попытку.',
        },
        { shouldFocus: true },
      )
    }
  })

  return { register, submit, errors, isSubmitting }
}
