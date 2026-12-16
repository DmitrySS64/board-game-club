import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { fieldStyle } from './fieldStyle'

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea {...props} className={cn(fieldStyle, 'py-2.5 resize-y min-h-24', className)} />
}
