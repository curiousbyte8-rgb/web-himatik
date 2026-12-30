import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access/roles'
import { formatSlug } from '../utils/slug'

export const Galeri: CollectionConfig = {
  slug: 'galeri',
  labels: {
    singular: 'Galeri',
    plural: 'Galeri',
  },
  admin: {
    useAsTitle: 'album',
    defaultColumns: ['album', 'tanggal'],
    group: 'Konten Publik',
  },
  defaultSort: '-tanggal',
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'album',
      label: 'Nama Album',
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
        beforeValidate: [formatSlug('album')],
      },
    },
    {
      name: 'tanggal',
      label: 'Tanggal Album',
      type: 'date',
      index: true,
    },
    {
      name: 'deskripsi',
      label: 'Deskripsi Album',
      type: 'textarea',
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'kegiatanTerkait',
      label: 'Kegiatan Terkait (Opsional)',
      type: 'relationship',
      relationTo: 'kegiatan',
    },
    {
      name: 'foto',
      label: 'Daftar Foto',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'gambar',
          label: 'Foto',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'keterangan',
          label: 'Keterangan Foto',
          type: 'text',
          admin: {
            placeholder: '[ISI DI SINI]',
          },
        },
      ],
    },
  ],
}
