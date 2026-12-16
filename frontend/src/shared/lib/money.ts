const formatter = new Intl.NumberFormat('ru-RU', { useGrouping: 'always' })
export const money = (rub: number) => formatter.format(rub) + ' ₽'
