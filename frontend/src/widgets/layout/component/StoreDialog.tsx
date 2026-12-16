import { useQuery } from '@tanstack/react-query'
import { storeQueries } from '@/entities/shop/api'
import { useShop } from '@/entities/shop'
import { Failure, Loading, Modal } from '@/shared/ui'
import type { StorePanel } from '../model/StorePanel'
import { CityList } from './CityList'
import { StoreList } from './StoreList'

type StoreDialogProps = {
  panel: StorePanel
  showCities: () => void
  onClose: () => void
}

export function StoreDialog({ panel, showCities, onClose }: StoreDialogProps) {
  const { city } = useShop()
  const { data: stores = [], isPending, error, refetch } = useQuery(storeQueries.list())
  const cities = [...new Set(stores.map((store) => store.address.city))]
  const available = stores.filter((store) => store.address.city === city)

  return (
    <Modal
      open={!!panel}
      onClose={onClose}
      title={panel === 'city' ? 'Ваш город' : 'Магазины · ' + city}
    >
      {isPending ? (
        <Loading />
      ) : error ? (
        <Failure error={error} retry={refetch} />
      ) : panel === 'city' ? (
        <CityList cities={cities} city={city} onClose={onClose} />
      ) : (
        <StoreList stores={available} showCities={showCities} />
      )}
    </Modal>
  )
}
