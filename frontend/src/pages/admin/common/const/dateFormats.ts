const zone = 'Asia/Tomsk'
export const auditDate = new Intl.DateTimeFormat('ru-RU', { timeZone: zone, dateStyle: 'short' })
export const auditTime = new Intl.DateTimeFormat('ru-RU', { timeZone: zone, timeStyle: 'medium' })
export const orderCreatedAt = new Intl.DateTimeFormat('ru-RU', {
  timeZone: zone,
  dateStyle: 'medium',
  timeStyle: 'short',
})
