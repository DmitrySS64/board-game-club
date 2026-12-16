import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'
import { badgeVariants } from './badgeVariants'

export function Badge({
  variant,
  className,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span {...props} className={cn(badgeVariants({ variant }), className)} />
}
