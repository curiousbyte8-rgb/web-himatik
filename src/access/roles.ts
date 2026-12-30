import type { Access, FieldAccess, Where } from 'payload'

type AuthUser = {
  id?: string | number
  peran?: 'superadmin' | 'editor' | string
  aktif?: boolean
} | null

function isActiveUser(user: AuthUser | undefined): user is NonNullable<AuthUser> {
  return Boolean(user && user.aktif !== false && (user.peran === 'superadmin' || user.peran === 'editor'))
}

export function isSuperAdminUser(user: AuthUser | undefined): boolean {
  return isActiveUser(user) && user.peran === 'superadmin'
}

export const anyone: Access = () => true

export const denyAll: Access = () => false

export const isAdmin: Access = ({ req }) => {
  return isActiveUser(req.user as AuthUser)
}

export const isActiveAdminPanel = ({ req }: { req: { user?: unknown } }): boolean => {
  return isActiveUser(req.user as AuthUser)
}

export const isSuperAdmin: Access = ({ req }) => {
  return isSuperAdminUser(req.user as AuthUser)
}

export const isSuperAdminOrSelf: Access = ({ req }) => {
  const user = req.user as AuthUser
  if (!isActiveUser(user)) return false
  if (user.peran === 'superadmin') return true
  if (user.id === undefined) return false

  const where: Where = {
    id: {
      equals: user.id,
    },
  }
  return where
}

export const isPublishedOrAdmin: Access = ({ req }) => {
  if (isActiveUser(req.user as AuthUser)) return true

  const where: Where = {
    status: {
      equals: 'terbit',
    },
  }
  return where
}

export const isSuperAdminField: FieldAccess = ({ req }) => {
  return isSuperAdminUser(req.user as AuthUser)
}
