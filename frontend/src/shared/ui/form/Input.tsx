import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { fieldStyle } from './fieldStyle'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input {...props} className={cn(fieldStyle, 'h-[42px]', className)} />
}
