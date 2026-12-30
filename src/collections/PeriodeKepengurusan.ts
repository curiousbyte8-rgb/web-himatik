import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access/roles'

export const PeriodeKepengurusan: CollectionConfig = {
  slug: 'periode-kepengurusan',
  labels: {
    singular: 'Periode Kepengurusan',
    plural: 'Periode Kepengurusan',
  },
  admin: {
    useAsTitle: 'namaPeriode',
    defaultColumns: ['namaPeriode', 'tahunMulai', 'tahunSelesai', 'aktif'],
    group: 'Organisasi',
  },
  defaultSort: '-tahunMulai',
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      async ({ doc, req }) => {
        if (!doc.aktif || req.context?.skipDeactivateOtherPeriods) {
          return doc
        }

        const otherActive = await req.payload.find({
          collection: 'periode-kepengurusan',
          where: {
            and: [
              { id: { not_equals: doc.id } },
              { aktif: { equals: true } },
            ],
          },
          limit: 100,
          req,
        })

        for (const item of otherActive.docs) {
          await req.payload.update({
            collection: 'periode-kepengurusan',
            id: item.id,
            data: { aktif: false },
            context: { skipDeactivateOtherPeriods: true },
            req,
          })
        }

        return doc
      },
    ],
  },
  fields: [
    {
      name: 'namaPeriode',
      label: 'Nama Periode',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'tahunMulai',
      label: 'Tahun Mulai',
      type: 'number',
      required: true,
      min: 1990,
      max: 2100,
    },
    {
      name: 'tahunSelesai',
      label: 'Tahun Selesai',
      type: 'number',
      required: true,
      min: 1990,
      max: 2100,
      validate: (
        value: number | null | undefined,
        { siblingData }: { siblingData?: { tahunMulai?: number } },
      ) => {
        const start = siblingData?.tahunMulai
        if (typeof value === 'number' && typeof start === 'number' && value < start) {
          return 'Tahun selesai tidak boleh lebih kecil dari tahun mulai.'
        }
        return true
      },
    },
    {
      name: 'temaKabinet',
      label: 'Tema / Nama Kabinet',
      type: 'text',
      admin: {
        placeholder: '[ISI DI SINI]',
      },
    },
    {
      name: 'aktif',
      label: 'Periode Aktif Saat Ini',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
