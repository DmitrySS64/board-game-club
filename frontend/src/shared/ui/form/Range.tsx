import * as Slider from '@radix-ui/react-slider'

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
