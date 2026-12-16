import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useBeforeUnload, useNavigate } from 'react-router-dom'
import { ApiError } from '@/shared/api'
import { adminProductsPath } from '../../common/const/adminRoutes'
import { invalidateProducts } from '../../common/lib/invalidateProducts'
import { saveProduct } from '../lib/saveProduct'
import type { ProductForm } from '../model/ProductForm'
import { productSchema } from '../schema/productSchema'

export function useNewProductForm() {
  const client = useQueryClient()
  const navigate = useNavigate()
  const [uploaded] = useState(() => new WeakMap<File, string>())
  const form = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      categoryId: '',
      manufacturer: '',
      description: '',
      language: 'ru',
      contents: [],
      photos: [],
      attachments: [],
    },
  })
  const { isDirty } = form.formState

  useBeforeUnload(
    useCallback(
      (event) => {
        if (isDirty) event.preventDefault()
      },
      [isDirty],
    ),
  )

  const submit = form.handleSubmit(async (data) => {
    try {
      await saveProduct(data, uploaded)
      await invalidateProducts(client)
      navigate(adminProductsPath, { replace: true })
    } catch (error) {
      const field = error instanceof ApiError ? Object.values(error.fields ?? {})[0] : null
      form.setError('root', {
        message: field || (error instanceof Error ? error.message : 'Не удалось сохранить игру.'),
      })
    }
  })

  return { form, submit }
}
