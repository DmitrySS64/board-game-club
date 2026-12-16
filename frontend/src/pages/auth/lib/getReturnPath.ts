export function getReturnPath(target: string | null) {
  if (!target || !/^\/(?![\/\\])/.test(target) || /^\/(login|register)\b/.test(target)) return '/'
  return target
}
