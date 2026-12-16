import { Check } from 'lucide-react'
import { shop } from '@/entities/shop'
import { Button } from '@/shared/ui'

type CityListProps = {
  cities: string[]
  city: string
  onClose: () => void
}

export function CityList({ cities, city, onClose }: CityListProps) {
  return (
    <div className="space-y-2">
      {cities.map((name) => (
        <Button
          className="w-full justify-between"
          variant={city === name ? 'soft' : 'secondary'}
          key={name}
          onClick={() => {
            shop.setCity(name)
            onClose()
          }}
        >
          {name}
          {city === name && <Check size={18} />}
        </Button>
      ))}
    </div>
  )
}
