import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'
import type { buttonVariants } from './buttonVariants'

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }
