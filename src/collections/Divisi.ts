import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access/roles'
import { formatSlug } from '../utils/slug'

export const Divisi: CollectionConfig = {
  slug: 'divisi',
  labels: {
    singular: 'Divisi',
    plural: 'Divisi',
  },
  admin: {
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'slug', 'urutan'],
    group: 'Organisasi',
  },
  defaultSort: 'urutan',
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'nama',
      label: 'Nama Divisi',
      type: 'text',
      required: true,
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'slug',
      label: 'Slug URL',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [formatSlug('nama')],
      },
      admin: {
        description: 'Otomatis dibuat dari nama divisi jika dikosongkan.',
      },
    },
    {
      name: 'deskripsi',
      label: 'Deskripsi Divisi',
      type: 'textarea',
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'urutan',
      label: 'Urutan Tampil',
      type: 'number',
      defaultValue: 0,
      required: true,
    },
  ],
}
