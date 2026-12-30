import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access/roles'
import { formatSlug } from '../utils/slug'

export const Kegiatan: CollectionConfig = {
  slug: 'kegiatan',
  labels: {
    singular: 'Kegiatan',
    plural: 'Kegiatan',
  },
  admin: {
    useAsTitle: 'judul',
    defaultColumns: ['judul', 'tanggal', 'status'],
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
      name: 'judul',
      label: 'Judul Kegiatan',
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
      name: 'tanggal',
      label: 'Tanggal Mulai',
      type: 'date',
      required: true,
      index: true,
    },
    {
      name: 'tanggalSelesai',
      label: 'Tanggal Selesai (Opsional)',
      type: 'date',
    },
    {
      name: 'lokasi',
      label: 'Lokasi',
      type: 'text',
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'status',
      label: 'Status Kegiatan',
      type: 'select',
      required: true,
      defaultValue: 'akan_datang',
      index: true,
      options: [
        { label: 'Akan Datang', value: 'akan_datang' },
        { label: 'Berlangsung', value: 'berlangsung' },
        { label: 'Selesai', value: 'selesai' },
      ],
    },
    {
      name: 'deskripsi',
      label: 'Deskripsi Kegiatan',
      type: 'richText',
      required: true,
    },
    {
      name: 'foto',
      label: 'Foto Kegiatan',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
