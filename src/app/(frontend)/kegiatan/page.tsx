import { Calendar, CornerDownLeft, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { AnimatedPhoto } from '@/components/public/AnimatedPhoto'
import { PageHeader } from '@/components/public/PageHeader'
import { formatTanggalId, getKegiatanList, resolveMediaAlt, resolveMediaUrl } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Kegiatan',
  description: 'Daftar kegiatan, agenda, dan program kerja HIMATIK STMIK BMP.',
}

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  akan_datang: {
    label: 'Akan Datang',
    className: 'bg-[#1F1A17] text-white border-[#1F1A17]',
  },
  berlangsung: {
    label: 'Berlangsung',
    className: 'bg-[#0093DD] text-white border-[#0093DD]',
  },
  selesai: {
    label: 'Selesai',
    className: 'bg-[#DEDEDC] text-[#1F1A17] border-[#DEDEDC]',
  },
}

const FILTER_OPTIONS = [
  { key: 'semua', label: 'Semua Status' },
  { key: 'akan_datang', label: 'Akan Datang' },
  { key: 'berlangsung', label: 'Berlangsung' },
  { key: 'selesai', label: 'Selesai' },
]

type KegiatanPageProps = {
  searchParams: Promise<{ status?: string; page?: string }>
}

export default async function KegiatanPage({ searchParams }: KegiatanPageProps) {
  const { status, page: pageParam } = await searchParams
  const currentPage = Math.max(1, Number(pageParam) || 1)
  const activeStatus =
    status === 'akan_datang' || status === 'berlangsung' || status === 'selesai' ? status : 'semua'

  const { docs, totalPages, page } = await getKegiatanList(
    activeStatus === 'semua' ? undefined : activeStatus,
    currentPage,
    9,
  )

  return (
    <div>
      <PageHeader
        eyebrow="Agenda & Program"
        title="Kegiatan Himpunan"
        subtitle="Seluruh kegiatan, seminar, workshop, dan program kerja HIMATIK STMIK BMP."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-8">
        {/* Filter Status */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const selected = activeStatus === opt.key
            const href = opt.key === 'semua' ? '/kegiatan' : `/kegiatan?status=${opt.key}`
            return (
              <Link
                key={opt.key}
                href={href}
                className={`rounded-md border px-4 py-2 min-h-[40px] inline-flex items-center text-xs sm:text-sm font-medium transition-colors ${
                  selected
                    ? 'border-[#0093DD] bg-[#0093DD] text-white'
                    : 'border-[#DEDEDC] bg-white text-[#1F1A17] hover:border-[#0093DD]'
                }`}
              >
                {opt.label}
              </Link>
            )
          })}
        </div>

        {/* Grid Kegiatan */}
        {docs.length === 0 ? (
          <div className="rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-10 text-center space-y-2">
            <Calendar className="mx-auto h-8 w-8 text-[#0093DD]" />
            <p className="text-sm text-[#1F1A17]/80">
              Belum ada data kegiatan untuk filter ini di database.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {docs.map((item, idx) => {
              const badge = STATUS_BADGE[item.status] || STATUS_BADGE.akan_datang
              const fotoUrl = resolveMediaUrl(item.foto)
              return (
                <Link
                  key={item.id}
                  href={`/kegiatan/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#DEDEDC] bg-white hover:border-[#0093DD] transition-all"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1F1A17]">
                    {fotoUrl ? (
                      <AnimatedPhoto
                        src={fotoUrl}
                        alt={resolveMediaAlt(item.foto, item.judul)}
                        variant="card"
                        staggerIndex={idx}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-mono text-[#DEDEDC]/60">
                        HIMATIK // KEGIATAN
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs text-[#1F1A17]/70">
                        {formatTanggalId(item.tanggal)}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#1F1A17] group-hover:text-[#0093DD] transition-colors">
                      {item.judul}
                    </h2>
                    <div className="mt-auto flex items-center justify-between pt-2 text-xs text-[#1F1A17]/75">
                      <span className="flex items-center gap-1.5 truncate">
                        {item.lokasi && (
                          <>
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0093DD]" />
                            <span className="truncate">{item.lokasi}</span>
                          </>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0093DD] shrink-0">
                        Detail
                        <CornerDownLeft className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => {
              const params = new URLSearchParams()
              if (activeStatus !== 'semua') params.set('status', activeStatus)
              params.set('page', String(p))
              const isCurrent = p === page
              return (
                <Link
                  key={p}
                  href={`/kegiatan?${params.toString()}`}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-md border text-sm font-medium ${
                    isCurrent
                      ? 'border-[#0093DD] bg-[#0093DD] text-white'
                      : 'border-[#DEDEDC] bg-white text-[#1F1A17] hover:border-[#0093DD]'
                  }`}
                >
                  {p}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
