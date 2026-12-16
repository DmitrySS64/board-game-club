export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public fields?: Record<string, string>,
  ) {
    super(message)
  }
}

const key = 'club.token'
export const getToken = () => sessionStorage.getItem(key)
export function setToken(token: string | null) {
  if (token) sessionStorage.setItem(key, token)
  else sessionStorage.removeItem(key)
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  const token = getToken()
  if (token) headers.set('Authorization', 'Bearer ' + token)
  if (typeof init.body === 'string') headers.set('Content-Type', 'application/json')
  let response: Response
  try {
    response = await fetch('/api' + path, { ...init, headers })
  } catch (error) {
    if (init.signal?.aborted) throw error
    throw new ApiError(0, 'Сервер недоступен. Проверьте соединение и повторите попытку.')
  }
  if (response.status === 204) return undefined as T
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    if (response.status === 401 && token && getToken() === token && !path.endsWith('/login'))
      window.dispatchEvent(new Event('club:unauthorized'))
    throw new ApiError(
      response.status,
      body?.error?.message || body?.message || 'Не удалось выполнить запрос. Попробуйте ещё раз.',
      body?.error?.fields,
    )
  }
  if (body === null) throw new ApiError(502, 'Сервер вернул неожиданный ответ.')
  return body as T
}
