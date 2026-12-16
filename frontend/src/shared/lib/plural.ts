export function plural(n: number, forms: [string, string, string]) {
  const i = n % 10
  return forms[n % 100 >= 11 && n % 100 <= 14 ? 2 : i === 1 ? 0 : i >= 2 && i <= 4 ? 1 : 2]
}
