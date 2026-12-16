import { Button } from '../button/Button'
import { Card } from '../card/Card'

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
