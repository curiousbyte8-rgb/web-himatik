import type { CollectionConfig } from 'payload'
import { denyAll, isAdmin, isSuperAdmin } from '../access/roles'

export const PesanMasuk: CollectionConfig = {
  slug: 'pesan-masuk',
  labels: {
    singular: 'Pesan Masuk',
    plural: 'Pesan Masuk',
  },
  admin: {
    useAsTitle: 'subjek',
    defaultColumns: ['namaPengirim', 'email', 'subjek', 'statusBaca', 'createdAt'],
    group: 'Komunikasi',
    description: 'Pesan dari form kontak publik. Hanya dapat dibaca oleh admin.',
  },
  defaultSort: '-createdAt',
  access: {
    read: isAdmin,
    create: denyAll,
    update: isAdmin,
    delete: isSuperAdmin,
  },
  fields: [
    {
      name: 'namaPengirim',
      label: 'Nama Pengirim',
      type: 'text',
      required: true,
      minLength: 2,
      maxLength: 100,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'email',
      label: 'Email Pengirim',
      type: 'email',
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'subjek',
      label: 'Subjek',
      type: 'text',
      required: true,
      minLength: 3,
      maxLength: 150,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'isiPesan',
      label: 'Isi Pesan',
      type: 'textarea',
      required: true,
      minLength: 10,
      maxLength: 3000,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'statusBaca',
      label: 'Status Penanganan',
      type: 'select',
      required: true,
      defaultValue: 'belum_dibaca',
      index: true,
      options: [
        { label: 'Belum Dibaca', value: 'belum_dibaca' },
        { label: 'Sudah Dibaca', value: 'sudah_dibaca' },
        { label: 'Ditindaklanjuti', value: 'ditindaklanjuti' },
      ],
    },
    {
      name: 'ipHash',
      label: 'Hash IP (Anti-Spam)',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
}
