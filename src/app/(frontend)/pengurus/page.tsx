import { Users } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { AnimatedPhoto } from '@/components/public/AnimatedPhoto'
import { PageHeader } from '@/components/public/PageHeader'
import { getPengurusData, resolveMediaAlt, resolveMediaUrl } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Pengurus',
  description: 'Struktur kepengurusan dan divisi HIMATIK STMIK BMP per periode.',
}

type PengurusPageProps = {
  searchParams: Promise<{ periode?: string }>
}

export default async function PengurusPage({ searchParams }: PengurusPageProps) {
  const { periode } = await searchParams
  const { periodes, activePeriode, divisis, pengurus } = await getPengurusData(periode)

  const groupedByDivisi = divisis
    .map((divisi) => ({
      divisi,
      anggota: pengurus.filter((p) => {
        const divId = typeof p.divisi === 'number' ? p.divisi : p.divisi?.id
        return divId === divisi.id
      }),
    }))
    .filter((g) => g.anggota.length > 0)

  return (
    <div>
      <PageHeader
        eyebrow="Struktur Organisasi"
        title="Pengurus Himpunan"
        subtitle={
          activePeriode
            ? `Periode ${activePeriode.namaPeriode}${
                activePeriode.temaKabinet ? ` — ${activePeriode.temaKabinet}` : ''
              }`
            : 'Susunan pengurus per periode kepengurusan dan divisi.'
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
        {/* Filter Periode */}
        {periodes.length > 0 && (
          <div className="rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm font-medium text-[#1F1A17]">Pilih Periode Kepengurusan:</div>
            <div className="flex flex-wrap gap-2">
              {periodes.map((item) => {
                const selected = activePeriode?.id === item.id
                return (
                  <Link
                    key={item.id}
                    href={`/pengurus?periode=${item.id}`}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium transition-colors ${
                      selected
                        ? 'border-[#0093DD] bg-[#0093DD] text-white'
                        : 'border-[#DEDEDC] bg-white text-[#1F1A17] hover:border-[#0093DD]'
                    }`}
                  >
                    <span>{item.namaPeriode}</span>
                    {item.aktif && (
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-mono uppercase ${
                          selected ? 'bg-black/20 text-white' : 'bg-[#1F1A17] text-white'
                        }`}
                      >
                        Aktif
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {/* Daftar Pengurus Per Divisi */}
        {groupedByDivisi.length === 0 ? (
          <div className="rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-10 text-center space-y-2">
            <Users className="mx-auto h-8 w-8 text-[#0093DD]" />
            <p className="text-sm text-[#1F1A17]/80">
              Belum ada data pengurus untuk periode ini di database.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedByDivisi.map(({ divisi, anggota }) => (
              <section key={divisi.id} className="space-y-5">
                <div className="border-b-2 border-[#0093DD] pb-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#1F1A17]">
                    {divisi.nama}
                  </h2>
                  {divisi.deskripsi && (
                    <p className="mt-1 text-sm text-[#1F1A17]/75">{divisi.deskripsi}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {anggota.map((orang, idx) => {
                    const fotoUrl = resolveMediaUrl(orang.foto)
                    const initials = orang.nama
                      .split(' ')
                      .slice(0, 2)
                      .map((s) => s[0]?.toUpperCase() || '')
                      .join('')

                    return (
                      <article
                        key={orang.id}
                        className="group overflow-hidden rounded-xl border border-[#DEDEDC] bg-white hover:border-[#0093DD] transition-colors"
                      >
                        <div className="aspect-[4/4] w-full overflow-hidden bg-[#1F1A17]">
                          {fotoUrl ? (
                            <AnimatedPhoto
                              src={fotoUrl}
                              alt={resolveMediaAlt(orang.foto, orang.nama)}
                              variant="portrait"
                              staggerIndex={idx}
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#1F1A17] font-display text-4xl font-bold text-[#0093DD]">
                              {initials || 'HM'}
                            </div>
                          )}
                        </div>
                        <div className="p-4 space-y-1">
                          <h3 className="font-display text-lg font-bold text-[#1F1A17]">
                            {orang.nama}
                          </h3>
                          <p className="text-xs font-medium text-[#0093DD]">{orang.jabatan}</p>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
