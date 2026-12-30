import { ArrowLeft, Calendar, User } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { AnimatedPhoto } from '@/components/public/AnimatedPhoto'
import { PageHeader } from '@/components/public/PageHeader'
import { RichTextContent } from '@/components/public/RichTextContent'
import {
  formatTanggalId,
  getBeritaBySlug,
  resolveMediaAlt,
  resolveMediaUrl,
} from '@/lib/cms'

export const dynamic = 'force-dynamic'

type DetailBeritaProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: DetailBeritaProps): Promise<Metadata> {
  const { slug } = await params
  const doc = await getBeritaBySlug(slug)
  if (!doc) return { title: 'Berita Tidak Ditemukan' }
  return {
    title: doc.judul,
    description: doc.ringkasan || doc.judul,
  }
}

export default async function DetailBeritaPage({ params }: DetailBeritaProps) {
  const { slug } = await params
  const doc = await getBeritaBySlug(slug)

  if (!doc) {
    notFound()
  }

  const imgUrl = resolveMediaUrl(doc.gambar)
  const penulisNama =
    doc.penulis && typeof doc.penulis !== 'number' ? doc.penulis.nama : undefined

  return (
    <div>
      <PageHeader
        eyebrow="Berita Terbit"
        title={doc.judul}
        subtitle={doc.ringkasan || undefined}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 space-y-8">
        <Link
          href="/berita"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#0093DD] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Berita</span>
        </Link>

        <div className="flex flex-wrap gap-4 rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-4 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#0093DD]" />
            <span>{formatTanggalId(doc.tanggal)}</span>
          </div>
          {penulisNama && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-[#0093DD]" />
              <span>Ditulis oleh {penulisNama}</span>
            </div>
          )}
        </div>

        {imgUrl && (
          <div className="aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-xl border border-[#DEDEDC] bg-[#1F1A17]">
            <AnimatedPhoto
              src={imgUrl}
              alt={resolveMediaAlt(doc.gambar, doc.judul)}
              variant="banner"
            />
          </div>
        )}

        <div className="rounded-xl border border-[#DEDEDC] bg-white p-6 sm:p-8">
          <RichTextContent data={doc.isi} />
        </div>
      </article>
    </div>
  )
}
