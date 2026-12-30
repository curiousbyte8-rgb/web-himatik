import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access/roles'

export const Pengurus: CollectionConfig = {
  slug: 'pengurus',
  labels: {
    singular: 'Pengurus',
    plural: 'Pengurus',
  },
  admin: {
    useAsTitle: 'nama',
    defaultColumns: ['nama', 'jabatan', 'divisi', 'periode', 'urutan'],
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
      name: 'foto',
      label: 'Foto Pengurus',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'nama',
      label: 'Nama Pengurus',
      type: 'text',
      required: true,
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'jabatan',
      label: 'Jabatan',
      type: 'text',
      required: true,
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'divisi',
      label: 'Divisi',
      type: 'relationship',
      relationTo: 'divisi',
      required: true,
      index: true,
    },
    {
      name: 'periode',
      label: 'Periode Kepengurusan',
      type: 'relationship',
      relationTo: 'periode-kepengurusan',
      required: true,
      index: true,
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
