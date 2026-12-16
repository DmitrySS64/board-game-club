import { adminNewProductPath, adminPages, adminProductsPath } from '../../common/const/adminRoutes'

const allowedPaths = [...adminPages.map((page) => page.to), adminNewProductPath]

export function getAdminReturnPath(target: string | null) {
  return target && allowedPaths.includes(target) ? target : adminProductsPath
}
