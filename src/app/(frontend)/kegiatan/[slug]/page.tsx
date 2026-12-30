import { ArrowLeft, Calendar, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { AnimatedPhoto } from '@/components/public/AnimatedPhoto'
import { PageHeader } from '@/components/public/PageHeader'
import { RichTextContent } from '@/components/public/RichTextContent'
import {
  formatTanggalId,
  getKegiatanBySlug,
  resolveMediaAlt,
  resolveMediaUrl,
} from '@/lib/cms'

export const dynamic = 'force-dynamic'

const STATUS_LABEL: Record<string, string> = {
  akan_datang: 'Akan Datang',
  berlangsung: 'Berlangsung',
  selesai: 'Selesai',
}

type DetailKegiatanProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: DetailKegiatanProps): Promise<Metadata> {
  const { slug } = await params
  const doc = await getKegiatanBySlug(slug)
  if (!doc) return { title: 'Kegiatan Tidak Ditemukan' }
  return {
    title: doc.judul,
    description: `Detail kegiatan ${doc.judul} — HIMATIK STMIK BMP`,
  }
}

export default async function DetailKegiatanPage({ params }: DetailKegiatanProps) {
  const { slug } = await params
  const doc = await getKegiatanBySlug(slug)

  if (!doc) {
    notFound()
  }

  const fotoUrl = resolveMediaUrl(doc.foto)

  return (
    <div>
      <PageHeader
        eyebrow={STATUS_LABEL[doc.status] || 'Kegiatan'}
        title={doc.judul}
        subtitle={`${formatTanggalId(doc.tanggal)}${
          doc.tanggalSelesai ? ` — ${formatTanggalId(doc.tanggalSelesai)}` : ''
        }`}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 space-y-8">
        <Link
          href="/kegiatan"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#0093DD] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Kegiatan</span>
        </Link>

        {/* Info Meta */}
        <div className="flex flex-wrap gap-4 rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-4 sm:p-5 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#0093DD]" />
            <span>
              <strong>Tanggal:</strong> {formatTanggalId(doc.tanggal)}
              {doc.tanggalSelesai ? ` s/d ${formatTanggalId(doc.tanggalSelesai)}` : ''}
            </span>
          </div>
          {doc.lokasi && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#0093DD]" />
              <span>
                <strong>Lokasi:</strong> {doc.lokasi}
              </span>
            </div>
          )}
        </div>

        {fotoUrl && (
          <div className="aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-xl border border-[#DEDEDC] bg-[#1F1A17]">
            <AnimatedPhoto
              src={fotoUrl}
              alt={resolveMediaAlt(doc.foto, doc.judul)}
              variant="banner"
            />
          </div>
        )}

        <div className="rounded-xl border border-[#DEDEDC] bg-white p-6 sm:p-8">
          <RichTextContent data={doc.deskripsi} />
        </div>
      </article>
    </div>
  )
}
