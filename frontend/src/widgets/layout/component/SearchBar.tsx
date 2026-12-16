import type { FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Input } from '@/shared/ui'

export function SearchBar() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  function search(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const value = String(new FormData(e.currentTarget).get('q') ?? '').trim()
    navigate(value ? '/catalog?' + new URLSearchParams({ q: value }) : '/catalog')
  }
  return (
    <form role="search" className="relative flex-1 max-w-[472px]" onSubmit={search}>
      <button
        type="submit"
        className="absolute inset-y-0 left-0 grid w-11 place-items-center text-slate-500 hover:text-blue-700"
        aria-label="Найти"
      >
        <Search size={20} />
      </button>
      <Input
        key={q}
        className="pl-11 bg-slate-50"
        defaultValue={q}
        type="search"
        name="q"
        placeholder="Поиск настольных игр"
        aria-label="Поиск настольных игр"
        maxLength={120}
      />
    </form>
  )
}
