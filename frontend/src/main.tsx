import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/app/router'
import { shop } from '@/entities/shop'
import { ApiError } from '@/shared/api'
import { Loading, Failure } from '@/shared/ui'
import '@/app/styles.css'

const client = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 15000 } } })
const root = createRoot(document.getElementById('root')!)
window.addEventListener('club:unauthorized', () => {
  shop.setSession(null)
  client.removeQueries({ queryKey: ['admin'] })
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
  root.render(
    <StrictMode>
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </StrictMode>,
  )
}
void start()
