import { CornerDownLeft, Newspaper } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { AnimatedPhoto } from '@/components/public/AnimatedPhoto'
import { PageHeader } from '@/components/public/PageHeader'
import {
  displayText,
  formatTanggalId,
  getBeritaList,
  resolveMediaAlt,
  resolveMediaUrl,
} from '@/lib/cms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Berita',
  description: 'Berita, pengumuman, dan artikel terbaru HIMATIK STMIK BMP.',
}

type BeritaPageProps = {
  searchParams: Promise<{ page?: string }>
}

export default async function BeritaPage({ searchParams }: BeritaPageProps) {
  const { page: pageParam } = await searchParams
  const currentPage = Math.max(1, Number(pageParam) || 1)
  const { docs, totalPages, page } = await getBeritaList(currentPage, 9)

  return (
    <div>
      <PageHeader
        eyebrow="Publikasi & Informasi"
        title="Berita Himpunan"
        subtitle="Artikel, liputan kegiatan, dan informasi resmi yang diterbitkan oleh HIMATIK STMIK BMP."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-8">
        {docs.length === 0 ? (
          <div className="rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-10 text-center space-y-2">
            <Newspaper className="mx-auto h-8 w-8 text-[#0093DD]" />
            <p className="text-sm text-[#1F1A17]/80">
              Belum ada berita terbit di database.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {docs.map((item, idx) => {
              const imgUrl = resolveMediaUrl(item.gambar)
              return (
                <Link
                  key={item.id}
                  href={`/berita/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#DEDEDC] bg-white hover:border-[#0093DD] transition-all"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1F1A17]">
                    {imgUrl ? (
                      <AnimatedPhoto
                        src={imgUrl}
                        alt={resolveMediaAlt(item.gambar, item.judul)}
                        variant="card"
                        staggerIndex={idx}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-mono text-[#DEDEDC]/60">
                        HIMATIK // BERITA
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5 space-y-3">
                    <span className="text-xs font-mono text-[#0093DD]">
                      {formatTanggalId(item.tanggal)}
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#1F1A17] group-hover:text-[#0093DD] transition-colors">
                      {item.judul}
                    </h2>
                    <p className="text-sm text-[#1F1A17]/75 line-clamp-3">
                      {displayText(item.ringkasan)}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-semibold text-[#0093DD]">
                      Baca Selengkapnya
                      <CornerDownLeft className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
              <Link
                key={p}
                href={`/berita?page=${p}`}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-md border text-sm font-medium ${
                  p === page
                    ? 'border-[#0093DD] bg-[#0093DD] text-white'
                    : 'border-[#DEDEDC] bg-white text-[#1F1A17] hover:border-[#0093DD]'
                }`}
              >
                {p}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
