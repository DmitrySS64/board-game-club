import { Link } from 'react-router-dom'
import { Button, Card } from '@/shared/ui'

export function NotFoundPage() {
  return (
    <Card className="space-y-4">
      <h1>Страница не найдена</h1>
      <Button asChild>
        <Link to="/catalog">Открыть каталог</Link>
      </Button>
    </Card>
  )
}
