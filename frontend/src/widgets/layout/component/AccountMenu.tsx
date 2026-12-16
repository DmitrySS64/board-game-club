import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, UserRound } from 'lucide-react'
import { shop, useShop } from '@/entities/shop'
import { Button, Modal } from '@/shared/ui'

export function AccountMenu() {
  const { user } = useShop()
  const [open, setOpen] = useState(false)
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const to = ['/login', '/register'].includes(pathname)
    ? '/login' + search
    : '/login?returnTo=' + encodeURIComponent(pathname + search)
  if (!user)
    return (
      <Link className="flex items-center gap-2 font-semibold hover:text-blue-700" to={to}>
        <UserRound size={21} />
        Войти
      </Link>
    )
  return (
    <>
      <button
        className="flex items-center gap-2 font-semibold hover:text-blue-700"
        onClick={() => setOpen(true)}
      >
        <UserRound size={21} />
        <span className="max-w-28 truncate">{user.name}</span>
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={user.role === 'customer' ? 'Мой аккаунт' : 'Администратор'}
      >
        <div className="space-y-4">
          <div className="space-y-1 break-words">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </div>
          {user.role === 'admin' && (
            <Button
              onClick={() => {
                setOpen(false)
                navigate('/admin')
              }}
            >
              Панель администратора
            </Button>
          )}
          <Button
            className="w-full"
            variant="secondary"
            onClick={async () => {
              await shop.logout()
              setOpen(false)
              navigate('/')
            }}
          >
            <LogOut size={18} />
            Выйти
          </Button>
        </div>
      </Modal>
    </>
  )
}
