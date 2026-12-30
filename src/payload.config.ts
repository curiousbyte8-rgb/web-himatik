import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

import { Berita } from './collections/Berita'
import { Divisi } from './collections/Divisi'
import { Galeri } from './collections/Galeri'
import { Kegiatan } from './collections/Kegiatan'
import { Media } from './collections/Media'
import { Pengurus } from './collections/Pengurus'
import { PeriodeKepengurusan } from './collections/PeriodeKepengurusan'
import { PesanMasuk } from './collections/PesanMasuk'
import { Users } from './collections/Users'
import { ProfilHimpunan } from './globals/ProfilHimpunan'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const hasS3Config = Boolean(
  process.env.S3_BUCKET &&
    process.env.S3_ENDPOINT &&
    process.env.S3_ACCESS_KEY_ID &&
    process.env.S3_SECRET_ACCESS_KEY,
)

const s3PublicBase = process.env.S3_PUBLIC_URL?.trim().replace(/\/+$/, '')

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '— Admin HIMATIK STMIK BMP',
    },
    components: {
      beforeDashboard: ['/components/admin/AdminDashboardBanner#AdminDashboardBanner'],
      graphics: {
        Logo: '/components/admin/AdminLogo#AdminLogo',
        Icon: '/components/admin/AdminIcon#AdminIcon',
      },
    },
  },
  collections: [
    Users,
    PeriodeKepengurusan,
    Divisi,
    Pengurus,
    Kegiatan,
    Berita,
    Galeri,
    Media,
    PesanMasuk,
  ],
  globals: [ProfilHimpunan],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  plugins: [
    s3Storage({
      enabled: hasS3Config,
      alwaysInsertFields: true,
      bucket: process.env.S3_BUCKET || '',
      collections: {
        media: {
          prefix: 'media',
          ...(s3PublicBase
            ? {
                disablePayloadAccessControl: true,
                generateFileURL: ({ filename: fileName, prefix }) =>
                  `${s3PublicBase}/${prefix ? `${prefix}/` : ''}${encodeURIComponent(fileName)}`,
              }
            : {}),
        },
      },
      config: {
        endpoint: process.env.S3_ENDPOINT || '',
        region: process.env.S3_REGION || 'ap-southeast-1',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
  sharp,
})
