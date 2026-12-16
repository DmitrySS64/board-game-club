const key = 'club.token'
export const getToken = () => sessionStorage.getItem(key)
export function setToken(token: string | null) {
  if (token) sessionStorage.setItem(key, token)
  else sessionStorage.removeItem(key)
}
