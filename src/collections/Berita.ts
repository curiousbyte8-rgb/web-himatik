import type { CollectionConfig } from 'payload'
import { isAdmin, isPublishedOrAdmin } from '../access/roles'
import { formatSlug } from '../utils/slug'

export const Berita: CollectionConfig = {
  slug: 'berita',
  labels: {
    singular: 'Berita',
    plural: 'Berita',
  },
  admin: {
    useAsTitle: 'judul',
    defaultColumns: ['judul', 'tanggal', 'status'],
    group: 'Konten Publik',
  },
  defaultSort: '-tanggal',
  access: {
    read: isPublishedOrAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data, operation, req }) => {
        if (operation === 'create' && req.user && !data.penulis) {
          return {
            ...data,
            penulis: req.user.id,
          }
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'judul',
      label: 'Judul Berita',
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
        beforeValidate: [formatSlug('judul')],
      },
    },
    {
      name: 'ringkasan',
      label: 'Ringkasan Singkat',
      type: 'textarea',
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'isi',
      label: 'Isi Berita',
      type: 'richText',
      required: true,
    },
    {
      name: 'gambar',
      label: 'Gambar Utama',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'tanggal',
      label: 'Tanggal Publikasi',
      type: 'date',
      required: true,
      index: true,
    },
    {
      name: 'status',
      label: 'Status Publikasi',
      type: 'select',
      required: true,
      defaultValue: 'draf',
      index: true,
      options: [
        { label: 'Draf', value: 'draf' },
        { label: 'Terbit', value: 'terbit' },
      ],
    },
    {
      name: 'penulis',
      label: 'Penulis',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
}
