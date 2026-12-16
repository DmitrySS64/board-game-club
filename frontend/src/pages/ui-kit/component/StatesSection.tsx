import { Button, Card, Failure, Loading } from '@/shared/ui'
import { Cover } from '@/widgets/game'

type StatesSectionProps = {
  onResetPrice: () => void
  onRetry: () => void
}

export function StatesSection({ onResetPrice, onRetry }: StatesSectionProps) {
  return (
    <section id="states" className="space-y-4">
      <h2>Состояния интерфейса</h2>
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <Loading />
        </Card>
        <Card className="flex items-center gap-4">
          <Cover alt="Пример" className="size-24" />
          Нет фотографии
        </Card>
        <Card className="space-y-3">
          <h3>Подходящих игр нет</h3>
          <Button onClick={onResetPrice} variant="secondary">
            Сбросить цену
          </Button>
        </Card>
      </div>
      <Failure error={new Error('Пример сообщения об ошибке запроса')} retry={onRetry} />
    </section>
  )
}
