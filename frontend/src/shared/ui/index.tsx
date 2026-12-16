import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, LoaderCircle, X } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Slider from '@radix-ui/react-slider'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...args: ClassValue[]) => twMerge(clsx(args))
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
type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }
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

const badges = cva('inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] font-medium', {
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
})
export function Badge({
  variant,
  className,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badges>) {
  return <span {...props} className={cn(badges({ variant }), className)} />
}
const field =
  'w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100 aria-invalid:border-red-600 disabled:bg-slate-100 disabled:text-slate-500'
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input {...props} className={cn(field, 'h-[42px]', className)} />
}
export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea {...props} className={cn(field, 'py-2.5 resize-y min-h-24', className)} />
}
export function Select({ className, ...props }: ComponentProps<'select'>) {
  return <select {...props} className={cn(field, 'h-[42px]', className)} />
}
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cn('rounded-xl border border-slate-200 bg-white p-6', className)} />
}
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav
      aria-label="Хлебные крошки"
      className="flex items-center gap-2 text-[13px] font-medium text-slate-600"
    >
      {items.map(({ label, to }, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <ChevronRight size={14} aria-hidden />}
          {to ? (
            <Link className="hover:text-blue-700" to={to}>
              {label}
            </Link>
          ) : (
            <span aria-current="page" className="text-slate-500">
              {label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(v) => {
        if (!v) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-900/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[85vh] w-[480px] overflow-y-auto rounded-xl bg-white p-6 shadow-lg"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <Dialog.Title className="text-xl font-bold">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Закрыть">
                <X size={20} />
              </Button>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
export function Range({
  label,
  value,
  min = 0,
  max,
  step,
  onChange,
  unit,
}: {
  label: string
  value: number[]
  min?: number
  max: number
  step: number
  unit: string
  onChange: (range: number[]) => void
}) {
  return (
    <div className="space-y-2.5">
      <p className="text-[15px] font-semibold">{label}</p>
      <div className="flex justify-between font-semibold text-blue-700">
        <span>
          от {value[0].toLocaleString('ru-RU')} {unit}
        </span>
        <span>
          до {value[1].toLocaleString('ru-RU')} {unit}
        </span>
      </div>
      <Slider.Root
        min={min}
        max={max}
        step={step}
        value={value}
        onValueChange={onChange}
        className="relative flex h-5 w-full touch-none items-center select-none"
      >
        <Slider.Track className="relative h-1 grow rounded-full bg-slate-200">
          <Slider.Range className="absolute h-full rounded-full bg-blue-700" />
        </Slider.Track>
        {['от', 'до'].map((s) => (
          <Slider.Thumb
            key={s}
            aria-label={label + ' ' + s}
            className="block size-[18px] cursor-grab rounded-full border-[3px] border-blue-700 bg-white hover:ring-4 hover:ring-blue-100"
          />
        ))}
      </Slider.Root>
    </div>
  )
}
export function Loading() {
  return (
    <div className="flex justify-center gap-3 p-14 text-slate-600" role="status">
      <LoaderCircle className="animate-spin" size={20} />
      Загрузка…
    </div>
  )
}
export function Failure({ error, retry }: { error: Error; retry?: () => void }) {
  return (
    <Card role="alert" className="flex items-center justify-between gap-4">
      <span>{error.message}</span>
      {retry && (
        <Button variant="secondary" onClick={retry}>
          Повторить
        </Button>
      )}
    </Card>
  )
}
