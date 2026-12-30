import { ArrowLeft, Calendar, Link2 } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { GalleryViewer, type GalleryPhotoItem } from '@/components/public/GalleryViewer'
import { PageHeader } from '@/components/public/PageHeader'
import { formatTanggalId, getGaleriBySlug, resolveMediaAlt, resolveMediaUrl } from '@/lib/cms'

export const dynamic = 'force-dynamic'

type DetailGaleriProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: DetailGaleriProps): Promise<Metadata> {
  const { slug } = await params
  const album = await getGaleriBySlug(slug)
  if (!album) return { title: 'Album Tidak Ditemukan' }
  return {
    title: album.album,
    description: album.deskripsi || `Album foto ${album.album}`,
  }
}

export default async function DetailGaleriPage({ params }: DetailGaleriProps) {
  const { slug } = await params
  const album = await getGaleriBySlug(slug)

  if (!album) {
    notFound()
  }

  const photos: GalleryPhotoItem[] = (album.foto ?? []).flatMap((item, idx) => {
    const url = resolveMediaUrl(item.gambar)
    if (!url) return []
    return [
      {
        id: item.id || `${album.id}-${idx}`,
        url,
        alt: resolveMediaAlt(item.gambar, item.keterangan || album.album),
        keterangan: item.keterangan ?? null,
      },
    ]
  })

  const kegiatanTerkait =
    album.kegiatanTerkait && typeof album.kegiatanTerkait !== 'number'
      ? album.kegiatanTerkait
      : null

  return (
    <div>
      <PageHeader
        eyebrow="Album Galeri"
        title={album.album}
        subtitle={album.deskripsi || undefined}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/galeri"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0093DD] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Galeri</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#1F1A17]/80">
            {album.tanggal && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0093DD]" />
                {formatTanggalId(album.tanggal)}
              </span>
            )}
            {kegiatanTerkait && (
              <Link
                href={`/kegiatan/${kegiatanTerkait.slug}`}
                className="inline-flex items-center gap-1.5 text-[#0093DD] hover:underline"
              >
                <Link2 className="h-4 w-4" />
                <span>Kegiatan: {kegiatanTerkait.judul}</span>
              </Link>
            )}
          </div>
        </div>

        <GalleryViewer photos={photos} />
      </div>
    </div>
  )
}
