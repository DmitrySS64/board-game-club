import { cva } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] font-medium',
  {
    variants: {
      variant: {
        success: 'bg-emerald-50 text-emerald-700',
        muted: 'bg-slate-100 text-slate-600',
        info: 'bg-blue-50 text-blue-700',
        danger: 'bg-red-50 text-red-700',
        warning: 'bg-amber-50 text-amber-800',
      },
    },
    defaultVariants: { variant: 'muted' },
  },
)
