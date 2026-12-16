import { adminQueries } from '@/entities/shop/api'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/component/App'
import { queryClient } from '@/app/queryClient'
import { shop } from '@/entities/shop'
import { ApiError } from '@/shared/api'
import { Loading, Failure } from '@/shared/ui'
import '@/app/styles.css'

const root = createRoot(document.getElementById('root')!)
window.addEventListener('club:unauthorized', () => {
  shop.setSession(null)
  queryClient.removeQueries({ queryKey: adminQueries.all() })
})

async function start() {
  root.render(<Loading />)
  try {
    await shop.restore()
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 401)) {
      root.render(<Failure error={error as Error} retry={start} />)
      return
    }
  }
  root.render(<App />)
}

void start()
