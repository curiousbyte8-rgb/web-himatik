import type { GlobalConfig } from 'payload'
import { anyone, isAdmin } from '../access/roles'

export const ProfilHimpunan: GlobalConfig = {
  slug: 'profil-himpunan',
  label: 'Profil Himpunan',
  admin: {
    group: 'Organisasi',
  },
  access: {
    read: anyone,
    update: isAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identitas & Beranda',
          fields: [
            {
              name: 'namaHimpunan',
              label: 'Nama Himpunan',
              type: 'text',
              required: true,
              defaultValue: '[ISI DI SINI]',
            },
            {
              name: 'namaKampus',
              label: 'Nama Perguruan Tinggi',
              type: 'text',
              required: true,
              defaultValue: '[ISI DI SINI]',
            },
            {
              name: 'tagline',
              label: 'Tagline Beranda',
              type: 'text',
              defaultValue: '[ISI DI SINI]',
            },
            {
              name: 'deskripsiSingkat',
              label: 'Deskripsi Singkat Beranda',
              type: 'textarea',
              defaultValue: '[ISI DI SINI]',
            },
            {
              name: 'logo',
              label: 'Logo Resmi (Opsional jika menggunakan aset statis terlampir)',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
        {
          label: 'Tentang (Visi, Misi, Sejarah, Makna Logo)',
          fields: [
            {
              name: 'visi',
              label: 'Visi',
              type: 'textarea',
              required: true,
              defaultValue: '[ISI DI SINI]',
            },
            {
              name: 'misi',
              label: 'Misi',
              type: 'array',
              required: true,
              minRows: 1,
              fields: [
                {
                  name: 'poin',
                  label: 'Poin Misi',
                  type: 'text',
                  required: true,
                  defaultValue: '[ISI DI SINI]',
                },
              ],
            },
            {
              name: 'sejarah',
              label: 'Sejarah Himpunan',
              type: 'richText',
            },
            {
              name: 'maknaLogoDeskripsi',
              label: 'Penjelasan Umum Makna Logo',
              type: 'richText',
            },
            {
              name: 'maknaLogoElemen',
              label: 'Rincian Elemen Makna Logo',
              type: 'array',
              fields: [
                {
                  name: 'elemen',
                  label: 'Elemen / Simbol',
                  type: 'text',
                  required: true,
                  defaultValue: '[ISI DI SINI]',
                },
                {
                  name: 'arti',
                  label: 'Arti / Filosofi',
                  type: 'textarea',
                  required: true,
                  defaultValue: '[ISI DI SINI]',
                },
              ],
            },
          ],
        },
        {
          label: 'Kontak & Media Sosial',
          fields: [
            {
              name: 'kontak',
              label: 'Informasi Kontak',
              type: 'group',
              fields: [
                {
                  name: 'alamat',
                  label: 'Alamat Sekretariat',
                  type: 'textarea',
                  defaultValue: '[ISI DI SINI]',
                },
                {
                  name: 'email',
                  label: 'Email Resmi',
                  type: 'text',
                  defaultValue: '[ISI DI SINI]',
                },
                {
                  name: 'telepon',
                  label: 'Telepon / WhatsApp',
                  type: 'text',
                  defaultValue: '[ISI DI SINI]',
                },
                {
                  name: 'jamOperasional',
                  label: 'Jam Operasional Sekretariat',
                  type: 'text',
                  defaultValue: '[ISI DI SINI]',
                },
                {
                  name: 'petaEmbedUrl',
                  label: 'URL Embed Peta (Opsional)',
                  type: 'text',
                },
                {
                  name: 'mediaSosial',
                  label: 'Media Sosial',
                  type: 'array',
                  fields: [
                    {
                      name: 'platform',
                      label: 'Platform',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Instagram', value: 'instagram' },
                        { label: 'YouTube', value: 'youtube' },
                        { label: 'TikTok', value: 'tiktok' },
                        { label: 'LinkedIn', value: 'linkedin' },
                        { label: 'GitHub', value: 'github' },
                        { label: 'Lainnya', value: 'lainnya' },
                      ],
                    },
                    {
                      name: 'label',
                      label: 'Nama Akun / Label',
                      type: 'text',
                      required: true,
                      defaultValue: '[ISI DI SINI]',
                    },
                    {
                      name: 'url',
                      label: 'URL Profil',
                      type: 'text',
                      required: true,
                      defaultValue: '[ISI DI SINI]',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
