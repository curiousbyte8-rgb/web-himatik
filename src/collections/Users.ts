import type { CollectionConfig } from 'payload'
import { APIError } from 'payload'
import {
  isActiveAdminPanel,
  isSuperAdmin,
  isSuperAdminField,
  isSuperAdminOrSelf,
} from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Pengguna Admin',
    plural: 'Pengguna Admin',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  admin: {
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'email', 'peran', 'aktif'],
    group: 'Manajemen Akses',
  },
  access: {
    admin: isActiveAdminPanel,
    read: isSuperAdminOrSelf,
    create: isSuperAdmin,
    update: isSuperAdminOrSelf,
    delete: isSuperAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const existing = await req.payload.count({
            collection: 'users',
            overrideAccess: true,
            req,
          })
          if (existing.totalDocs === 0) {
            return {
              ...data,
              peran: 'superadmin',
              aktif: true,
            }
          }
        }
        return data
      },
    ],
    beforeLogin: [
      ({ user }) => {
        if (user && (user as { aktif?: boolean }).aktif === false) {
          throw new APIError('Akun admin Anda nonaktif. Hubungi superadmin.', 403)
        }
        return user
      },
    ],
    beforeDelete: [
      ({ req, id }) => {
        if (req.user && String(req.user.id) === String(id)) {
          throw new APIError('Tidak dapat menghapus akun yang sedang login.', 400)
        }
      },
    ],
  },
  fields: [
    {
      name: 'nama',
      label: 'Nama Lengkap',
      type: 'text',
      required: true,
    },
    {
      name: 'peran',
      label: 'Peran',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Superadmin', value: 'superadmin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: {
        create: isSuperAdminField,
        update: isSuperAdminField,
      },
    },
    {
      name: 'aktif',
      label: 'Status Aktif',
      type: 'checkbox',
      defaultValue: true,
      saveToJWT: true,
      access: {
        create: isSuperAdminField,
        update: isSuperAdminField,
      },
    },
  ],
}
