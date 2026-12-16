import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/shared/ui'
import { ContactField } from './ContactField'

export function Contacts({ signedIn }: { signedIn: boolean }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">1. Контактные данные</h2>
        {signedIn ? (
          <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
            <Check size={17} /> Заполнено из аккаунта
          </span>
        ) : (
          <Link
            className="text-sm font-semibold text-blue-700 hover:underline"
            to="/login?returnTo=%2Fcheckout"
          >
            Войти и заполнить автоматически
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <ContactField name="name" label="Имя" placeholder="Иван" />
        <ContactField
          name="phone"
          label={
            <>
              Телефон <span className="font-normal text-slate-500">· необязательно</span>
            </>
          }
          type="tel"
          placeholder="+7 900 000-00-00"
        />
      </div>
      <ContactField name="email" label="Электронная почта" type="email" placeholder="ivan@example.com" />
      {signedIn && (
        <p className="text-sm text-slate-600">Изменения контактов сохранятся только в этом заказе.</p>
      )}
    </Card>
  )
}
