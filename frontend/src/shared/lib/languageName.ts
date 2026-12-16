export const languageName = (code?: string) =>
  code === 'ru' ? 'Русский' : code === 'en' ? 'Английский' : code || 'Без текста'
