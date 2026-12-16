import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'

export function Root() {
  const { pathname } = useLocation()
  useEffect(() => {
    const title = document.querySelector('h1')?.textContent
    document.title =
      pathname === '/'
        ? 'Клуб настолок — магазин настольных игр'
        : (title ? title + ' · ' : '') + 'Клуб настолок'
  }, [pathname])
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
