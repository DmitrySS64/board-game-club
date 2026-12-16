import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { shop, type Session } from '@/entities/shop'
import { api, ApiError } from '@/shared/api'
import { authSchema } from '../schema/authSchema'

export function useAuthForm(create: boolean) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(authSchema(create)),
    mode: 'onTouched',
  })

  const submit = handleSubmit(async (values) => {
    try {
      const session = await api<Session>(create ? '/customer/register' : '/customer/login', {
        method: 'POST',
        body: JSON.stringify(values),
      })
      shop.setSession(session)
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError(
          'email',
          { message: 'Эта почта уже зарегистрирована. Войдите в аккаунт.' },
          { shouldFocus: true },
        )
      } else {
        setError('root', {
          message: error instanceof Error ? error.message : 'Не удалось войти. Попробуйте ещё раз.',
        })
      }
    }
  })

  return { register, errors, isSubmitting, submit }
}
