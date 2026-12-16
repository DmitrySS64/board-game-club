import { Card } from '@/shared/ui'
import { ProductAttachments } from './ProductAttachments'
import { ProductPhotos } from './ProductPhotos'

export function ProductMedia() {
  return (
    <Card className="min-w-0 space-y-4">
      <ProductPhotos />
      <ProductAttachments />
    </Card>
  )
}
