import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { fieldStyle } from './fieldStyle'

export function Select({ className, ...props }: ComponentProps<'select'>) {
  return <select {...props} className={cn(fieldStyle, 'h-[42px]', className)} />
}
