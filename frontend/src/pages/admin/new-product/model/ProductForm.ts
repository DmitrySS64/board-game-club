import type { z } from 'zod'
import type { productSchema } from '../schema/productSchema'

export type ProductForm = z.infer<typeof productSchema>
