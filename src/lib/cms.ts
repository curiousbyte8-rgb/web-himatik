import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'
import type {
  Berita,
  Divisi,
  Galeri,
  Kegiatan,
  Media,
  Pengurus,
  PeriodeKepengurusan,
  ProfilHimpunan,
} from '@/payload-types'

export const PLACEHOLDER_TEXT = '[ISI DI SINI]'
export const DEFAULT_LOGO_PATH = '/images/logo-himatik.png'

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000'
  return raw.replace(/\/+$/, '')
}

async function getPayloadSafe(): Promise<Payload | null> {
  if (!process.env.DATABASE_URI || !process.env.PAYLOAD_SECRET) {
    return null
  }
  try {
    return await getPayload({ config })
  } catch (error) {
    console.error('[cms] Gagal menghubungkan ke database:', error)
    return null
  }
}

export function displayText(value?: string | null): string {
  if (!value || value.trim().length === 0) return PLACEHOLDER_TEXT
  return value
}

export function resolveMediaUrl(media?: number | Media | null): string | null {
  if (!media || typeof media === 'number') return null
  return media.url || null
}

export function resolveMediaAlt(media?: number | Media | null, fallback = 'Gambar HIMATIK'): string {
  if (!media || typeof media === 'number') return fallback
  return media.alt || fallback
}

export function formatTanggalId(dateStr?: string | null): string {
  if (!dateStr) return PLACEHOLDER_TEXT
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return PLACEHOLDER_TEXT
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export type ProfilData = {
  namaHimpunan: string
  namaKampus: string
  tagline: string
  deskripsiSingkat: string
  logoUrl: string
  visi: string
  misi: Array<{ id?: string | null; poin: string }>
  sejarah: ProfilHimpunan['sejarah'] | null
  maknaLogoDeskripsi: ProfilHimpunan['maknaLogoDeskripsi'] | null
  maknaLogoElemen: Array<{ id?: string | null; elemen: string; arti: string }>
  kontak: {
    alamat: string
    email: string
    telepon: string
    jamOperasional: string
    petaEmbedUrl: string | null
    mediaSosial: Array<{
      id?: string | null
      platform: string
      label: string
      url: string
    }>
  }
}

const FALLBACK_PROFIL: ProfilData = {
  namaHimpunan: PLACEHOLDER_TEXT,
  namaKampus: PLACEHOLDER_TEXT,
  tagline: PLACEHOLDER_TEXT,
  deskripsiSingkat: PLACEHOLDER_TEXT,
  logoUrl: DEFAULT_LOGO_PATH,
  visi: PLACEHOLDER_TEXT,
  misi: [{ poin: PLACEHOLDER_TEXT }],
  sejarah: null,
  maknaLogoDeskripsi: null,
  maknaLogoElemen: [],
  kontak: {
    alamat: PLACEHOLDER_TEXT,
    email: PLACEHOLDER_TEXT,
    telepon: PLACEHOLDER_TEXT,
    jamOperasional: PLACEHOLDER_TEXT,
    petaEmbedUrl: null,
    mediaSosial: [],
  },
}

export const getProfilHimpunan = cache(async (): Promise<ProfilData> => {
  const payload = await getPayloadSafe()
  if (!payload) return FALLBACK_PROFIL

  try {
    const doc = await payload.findGlobal({
      slug: 'profil-himpunan',
      depth: 1,
    })

    const logoFromCms = resolveMediaUrl(doc.logo)

    return {
      namaHimpunan: displayText(doc.namaHimpunan),
      namaKampus: displayText(doc.namaKampus),
      tagline: displayText(doc.tagline),
      deskripsiSingkat: displayText(doc.deskripsiSingkat),
      logoUrl: logoFromCms || DEFAULT_LOGO_PATH,
      visi: displayText(doc.visi),
      misi:
        doc.misi && doc.misi.length > 0
          ? doc.misi.map((m) => ({ id: m.id, poin: displayText(m.poin) }))
          : [{ poin: PLACEHOLDER_TEXT }],
      sejarah: doc.sejarah || null,
      maknaLogoDeskripsi: doc.maknaLogoDeskripsi || null,
      maknaLogoElemen:
        doc.maknaLogoElemen?.map((item) => ({
          id: item.id,
          elemen: displayText(item.elemen),
          arti: displayText(item.arti),
        })) ?? [],
      kontak: {
        alamat: displayText(doc.kontak?.alamat),
        email: displayText(doc.kontak?.email),
        telepon: displayText(doc.kontak?.telepon),
        jamOperasional: displayText(doc.kontak?.jamOperasional),
        petaEmbedUrl: doc.kontak?.petaEmbedUrl || null,
        mediaSosial:
          doc.kontak?.mediaSosial?.map((s) => ({
            id: s.id,
            platform: s.platform,
            label: displayText(s.label),
            url: s.url || '#',
          })) ?? [],
      },
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil profil-himpunan:', error)
    return FALLBACK_PROFIL
  }
})

export async function getHomeSummary() {
  const payload = await getPayloadSafe()
  if (!payload) {
    return {
      kegiatan: [] as Kegiatan[],
      berita: [] as Berita[],
      galeri: [] as Galeri[],
      stats: {
        divisi: 0,
        pengurus: 0,
        kegiatan: 0,
        berita: 0,
      },
    }
  }

  try {
    const [kegiatanRes, beritaRes, galeriRes, divisiCount, pengurusCount] = await Promise.all([
      payload.find({
        collection: 'kegiatan',
        sort: '-tanggal',
        limit: 3,
        depth: 1,
      }),
      payload.find({
        collection: 'berita',
        where: { status: { equals: 'terbit' } },
        sort: '-tanggal',
        limit: 3,
        depth: 1,
      }),
      payload.find({
        collection: 'galeri',
        sort: '-tanggal',
        limit: 3,
        depth: 2,
      }),
      payload.count({ collection: 'divisi' }),
      payload.count({ collection: 'pengurus' }),
    ])

    return {
      kegiatan: kegiatanRes.docs,
      berita: beritaRes.docs,
      galeri: galeriRes.docs,
      stats: {
        divisi: divisiCount.totalDocs,
        pengurus: pengurusCount.totalDocs,
        kegiatan: kegiatanRes.totalDocs,
        berita: beritaRes.totalDocs,
      },
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil ringkasan beranda:', error)
    return {
      kegiatan: [] as Kegiatan[],
      berita: [] as Berita[],
      galeri: [] as Galeri[],
      stats: { divisi: 0, pengurus: 0, kegiatan: 0, berita: 0 },
    }
  }
}

export async function getPengurusData(periodeIdParam?: string) {
  const payload = await getPayloadSafe()
  if (!payload) {
    return {
      periodes: [] as PeriodeKepengurusan[],
      activePeriode: null as PeriodeKepengurusan | null,
      divisis: [] as Divisi[],
      pengurus: [] as Pengurus[],
    }
  }

  try {
    const [periodeRes, divisiRes] = await Promise.all([
      payload.find({
        collection: 'periode-kepengurusan',
        sort: '-tahunMulai',
        limit: 50,
      }),
      payload.find({
        collection: 'divisi',
        sort: 'urutan',
        limit: 100,
      }),
    ])

    const periodes = periodeRes.docs
    const selectedId = periodeIdParam ? Number(periodeIdParam) : undefined
    const activePeriode =
      (selectedId ? periodes.find((p) => p.id === selectedId) : undefined) ||
      periodes.find((p) => p.aktif) ||
      periodes[0] ||
      null

    if (!activePeriode) {
      return {
        periodes,
        activePeriode: null,
        divisis: divisiRes.docs,
        pengurus: [] as Pengurus[],
      }
    }

    const pengurusRes = await payload.find({
      collection: 'pengurus',
      where: {
        periode: { equals: activePeriode.id },
      },
      sort: 'urutan',
      limit: 200,
      depth: 1,
    })

    return {
      periodes,
      activePeriode,
      divisis: divisiRes.docs,
      pengurus: pengurusRes.docs,
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil data pengurus:', error)
    return {
      periodes: [] as PeriodeKepengurusan[],
      activePeriode: null as PeriodeKepengurusan | null,
      divisis: [] as Divisi[],
      pengurus: [] as Pengurus[],
    }
  }
}

export async function getKegiatanList(status?: string, page = 1, limit = 9) {
  const payload = await getPayloadSafe()
  if (!payload) {
    return { docs: [] as Kegiatan[], totalPages: 1, page: 1 }
  }

  try {
    const validStatus =
      status === 'akan_datang' || status === 'berlangsung' || status === 'selesai'
        ? status
        : undefined

    const res = await payload.find({
      collection: 'kegiatan',
      where: validStatus ? { status: { equals: validStatus } } : undefined,
      sort: '-tanggal',
      page,
      limit,
      depth: 1,
    })

    return {
      docs: res.docs,
      totalPages: res.totalPages || 1,
      page: res.page || 1,
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil daftar kegiatan:', error)
    return { docs: [] as Kegiatan[], totalPages: 1, page: 1 }
  }
}

export async function getKegiatanBySlug(slug: string): Promise<Kegiatan | null> {
  const payload = await getPayloadSafe()
  if (!payload) return null

  try {
    const res = await payload.find({
      collection: 'kegiatan',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 1,
    })
    return res.docs[0] || null
  } catch {
    return null
  }
}

export async function getBeritaList(page = 1, limit = 9) {
  const payload = await getPayloadSafe()
  if (!payload) {
    return { docs: [] as Berita[], totalPages: 1, page: 1 }
  }

  try {
    const res = await payload.find({
      collection: 'berita',
      where: { status: { equals: 'terbit' } },
      sort: '-tanggal',
      page,
      limit,
      depth: 1,
    })
    return {
      docs: res.docs,
      totalPages: res.totalPages || 1,
      page: res.page || 1,
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil daftar berita:', error)
    return { docs: [] as Berita[], totalPages: 1, page: 1 }
  }
}

export async function getBeritaBySlug(slug: string): Promise<Berita | null> {
  const payload = await getPayloadSafe()
  if (!payload) return null

  try {
    const res = await payload.find({
      collection: 'berita',
      where: {
        and: [{ slug: { equals: slug } }, { status: { equals: 'terbit' } }],
      },
      limit: 1,
      depth: 1,
    })
    return res.docs[0] || null
  } catch {
    return null
  }
}

export async function getGaleriList(page = 1, limit = 9) {
  const payload = await getPayloadSafe()
  if (!payload) {
    return { docs: [] as Galeri[], totalPages: 1, page: 1 }
  }

  try {
    const res = await payload.find({
      collection: 'galeri',
      sort: '-tanggal',
      page,
      limit,
      depth: 2,
    })
    return {
      docs: res.docs,
      totalPages: res.totalPages || 1,
      page: res.page || 1,
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil galeri:', error)
    return { docs: [] as Galeri[], totalPages: 1, page: 1 }
  }
}

export async function getGaleriBySlug(slug: string): Promise<Galeri | null> {
  const payload = await getPayloadSafe()
  if (!payload) return null

  try {
    const res = await payload.find({
      collection: 'galeri',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 2,
    })
    return res.docs[0] || null
  } catch {
    return null
  }
}

export async function getSitemapSlugs() {
  const payload = await getPayloadSafe()
  if (!payload) {
    return {
      kegiatan: [] as Array<{ slug: string; updatedAt?: string }>,
      berita: [] as Array<{ slug: string; updatedAt?: string }>,
      galeri: [] as Array<{ slug: string; updatedAt?: string }>,
    }
  }

  try {
    const [kegiatanRes, beritaRes, galeriRes] = await Promise.all([
      payload.find({
        collection: 'kegiatan',
        limit: 500,
        depth: 0,
        select: { slug: true, updatedAt: true },
      }),
      payload.find({
        collection: 'berita',
        where: { status: { equals: 'terbit' } },
        limit: 500,
        depth: 0,
        select: { slug: true, updatedAt: true },
      }),
      payload.find({
        collection: 'galeri',
        limit: 500,
        depth: 0,
        select: { slug: true, updatedAt: true },
      }),
    ])

    return {
      kegiatan: kegiatanRes.docs.map((d) => ({ slug: d.slug, updatedAt: d.updatedAt })),
      berita: beritaRes.docs.map((d) => ({ slug: d.slug, updatedAt: d.updatedAt })),
      galeri: galeriRes.docs.map((d) => ({ slug: d.slug, updatedAt: d.updatedAt })),
    }
  } catch (error) {
    console.error('[cms] Gagal mengambil slug sitemap:', error)
    return {
      kegiatan: [] as Array<{ slug: string; updatedAt?: string }>,
      berita: [] as Array<{ slug: string; updatedAt?: string }>,
      galeri: [] as Array<{ slug: string; updatedAt?: string }>,
    }
  }
}
