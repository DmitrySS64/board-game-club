import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center gap-2 justify-center rounded-lg text-sm font-semibold whitespace-nowrap transition-colors disabled:bg-slate-200 disabled:text-slate-500 disabled:border-transparent',
  {
    variants: {
      variant: {
        primary: 'bg-blue-700 hover:bg-blue-800 text-white active:bg-blue-900',
        secondary: 'border border-slate-200 bg-white hover:bg-slate-100 text-slate-900',
        ghost: 'text-slate-700 hover:bg-slate-100',
        soft: 'bg-blue-50 text-blue-700 hover:bg-blue-100',
        danger: 'bg-red-700 text-white hover:bg-red-800',
      },
      size: { sm: 'h-8 px-3 text-[13px]', md: 'h-10 px-4', lg: 'h-12 px-5 text-base', icon: 'size-10' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)
