import type { Store } from '@/entities/shop'
import { address } from '@/shared/lib'
import { Button, Card } from '@/shared/ui'

type StoreListProps = {
  stores: Store[]
  showCities: () => void
}

export function StoreList({ stores, showCities }: StoreListProps) {
  return (
    <div className="space-y-4">
      {stores.map((store) => (
        <Card className="space-y-2 p-4" key={store.id}>
          <h3 className="text-base">{address(store)}</h3>
          <p>Ежедневно, {store.hours}</p>
          <p>{store.phone}</p>
          <a className="link" href={'mailto:' + store.email}>
            {store.email}
          </a>
        </Card>
      ))}
      {!stores.length && <p>В этом городе пока нет магазинов.</p>}
      <Button variant="secondary" onClick={showCities}>
        Изменить город
      </Button>
    </div>
  )
}
