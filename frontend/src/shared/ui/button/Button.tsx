import { Slot } from '@radix-ui/react-slot'
import { cn } from '../lib/cn'
import { buttonVariants } from './buttonVariants'
import type { ButtonProps } from './ButtonProps'

export function Button({ className, variant, size, asChild, type = 'button', ...props }: ButtonProps) {
  const Element = asChild ? Slot : 'button'
  return (
    <Element
      {...props}
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size }), className)}
    />
  )
}
