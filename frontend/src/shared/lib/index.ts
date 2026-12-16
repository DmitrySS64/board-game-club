const formatter = new Intl.NumberFormat('ru-RU', { useGrouping: 'always' })
export const money = (rub: number) => formatter.format(rub) + ' ₽'
export const address = ({
  address: a,
}: {
  address: { city: string; street: string; building: string; details?: string }
}) => [a.city, a.street, a.building, a.details].filter(Boolean).join(', ')
export const paymentLabels = { card: 'Картой онлайн', sbp: 'СБП', on_site: 'На месте' }
export function plural(n: number, forms: [string, string, string]) {
  const i = n % 10
  return forms[n % 100 >= 11 && n % 100 <= 14 ? 2 : i === 1 ? 0 : i >= 2 && i <= 4 ? 1 : 2]
}
export const languageName = (code?: string) =>
  code === 'ru' ? 'Русский' : code === 'en' ? 'Английский' : code || 'Без текста'
