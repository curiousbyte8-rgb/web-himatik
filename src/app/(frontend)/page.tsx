import { Calendar, CornerDownLeft, Images, MapPin, Newspaper, Users } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { AnimatedPhoto } from '@/components/public/AnimatedPhoto'
import { BinaryPattern } from '@/components/public/BinaryPattern'
import { EnterLink } from '@/components/public/EnterButton'
import { HimatikLogoOrbit } from '@/components/public/HimatikLogoOrbit'
import {
  displayText,
  formatTanggalId,
  getHomeSummary,
  getProfilHimpunan,
  resolveMediaAlt,
  resolveMediaUrl,
} from '@/lib/cms'

export const dynamic = 'force-dynamic'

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

export default async function BerandaPage() {
  const [profil, summary] = await Promise.all([getProfilHimpunan(), getHomeSummary()])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1F1A17] text-white border-b-4 border-[#0093DD]">
        <BinaryPattern tone="dark" density="hero" className="absolute inset-0 py-6" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-12 gap-x-3 sm:gap-x-6 gap-y-4 lg:gap-x-10 lg:gap-y-5 items-center">
            {/* Nama himpunan, tagline, dan deskripsi di kiri sejajar dengan logo besar di kanan */}
            <div className="col-start-1 row-start-1 min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-1.5 sm:space-y-3.5">
              <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 rounded border border-[#0093DD]/50 bg-[#0093DD]/15 px-2 py-0.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#0093DD]">
                <CornerDownLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                <span className="truncate">{profil.namaKampus}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wide text-white leading-tight">
                {profil.namaHimpunan}
              </h1>

              <p className="text-xs sm:text-xl font-semibold uppercase tracking-wide text-[#0093DD] leading-snug break-words">
                {profil.tagline}
              </p>

              <p className="pt-1 max-w-2xl text-xs sm:text-base text-[#DEDEDC] leading-relaxed">
                {profil.deskripsiSingkat}
              </p>
            </div>

            {/* Logo orbit besar di kanan sejajar dengan teks (HP & desktop) */}
            <div className="col-start-2 row-start-1 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-end lg:justify-center">
              <HimatikLogoOrbit
                logoUrl={profil.logoUrl}
                namaHimpunan={profil.namaHimpunan}
                size="hero"
              />
            </div>

            {/* Tombol aksi di bawahnya */}
            <div className="col-span-2 row-start-2 lg:col-span-7 lg:col-start-1 lg:row-start-2">
              <div className="flex flex-wrap gap-3">
                <EnterLink href="/tentang" variant="primary">
                  Kenali Himpunan
                </EnterLink>
                <EnterLink href="/kegiatan" variant="outline">
                  Lihat Kegiatan
                </EnterLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistik Ringkas dari Database */}
      <section className="border-b border-[#DEDEDC] bg-[#DEDEDC]/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-lg border border-[#DEDEDC] bg-white p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#0093DD]">
                Divisi
              </div>
              <div className="mt-1 font-display text-3xl font-bold text-[#1F1A17]">
                {summary.stats.divisi}
              </div>
            </div>
            <div className="rounded-lg border border-[#DEDEDC] bg-white p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#0093DD]">
                Pengurus
              </div>
              <div className="mt-1 font-display text-3xl font-bold text-[#1F1A17]">
                {summary.stats.pengurus}
              </div>
            </div>
            <div className="rounded-lg border border-[#DEDEDC] bg-white p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#0093DD]">
                Kegiatan
              </div>
              <div className="mt-1 font-display text-3xl font-bold text-[#1F1A17]">
                {summary.stats.kegiatan}
              </div>
            </div>
            <div className="rounded-lg border border-[#DEDEDC] bg-white p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#0093DD]">
                Berita Terbit
              </div>
              <div className="mt-1 font-display text-3xl font-bold text-[#1F1A17]">
                {summary.stats.berita}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kegiatan Terbaru */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0093DD]">
              <Calendar className="h-3.5 w-3.5" />
              Agenda &amp; Program
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-[#1F1A17]">
              Kegiatan Terbaru
            </h2>
          </div>
          <Link
            href="/kegiatan"
            className="text-sm font-semibold text-[#0093DD] hover:underline inline-flex items-center gap-1"
          >
            <span>Semua Kegiatan</span>
            <CornerDownLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        {summary.kegiatan.length === 0 ? (
          <div className="rounded-lg border border-[#DEDEDC] bg-[#DEDEDC]/20 p-8 text-center text-sm text-[#1F1A17]/75">
            Belum ada data kegiatan di database.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {summary.kegiatan.map((item, idx) => {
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
                    <h3 className="font-display text-xl font-bold text-[#1F1A17] group-hover:text-[#0093DD] transition-colors">
                      {item.judul}
                    </h3>
                    {item.lokasi && (
                      <p className="mt-auto flex items-center gap-1.5 text-xs text-[#1F1A17]/75">
                        <MapPin className="h-3.5 w-3.5 text-[#0093DD]" />
                        <span>{item.lokasi}</span>
                      </p>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* Berita Terbaru */}
      <section className="relative overflow-hidden border-y border-[#DEDEDC] bg-[#DEDEDC]/20">
        <BinaryPattern tone="light" className="absolute inset-0 py-4" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0093DD]">
                <Newspaper className="h-3.5 w-3.5" />
                Publikasi
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-[#1F1A17]">
                Berita &amp; Informasi
              </h2>
            </div>
            <Link
              href="/berita"
              className="text-sm font-semibold text-[#0093DD] hover:underline inline-flex items-center gap-1"
            >
              <span>Semua Berita</span>
              <CornerDownLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          {summary.berita.length === 0 ? (
            <div className="rounded-lg border border-[#DEDEDC] bg-white p-8 text-center text-sm text-[#1F1A17]/75">
              Belum ada berita terbit di database.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {summary.berita.map((item, idx) => {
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
                    <div className="flex flex-1 flex-col p-5 space-y-2.5">
                      <span className="text-xs font-mono text-[#0093DD]">
                        {formatTanggalId(item.tanggal)}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#1F1A17] group-hover:text-[#0093DD] transition-colors">
                        {item.judul}
                      </h3>
                      <p className="text-sm text-[#1F1A17]/75 line-clamp-3">
                        {displayText(item.ringkasan)}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Galeri Terbaru */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#0093DD]">
              <Images className="h-3.5 w-3.5" />
              Dokumentasi
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-[#1F1A17]">
              Galeri Album
            </h2>
          </div>
          <Link
            href="/galeri"
            className="text-sm font-semibold text-[#0093DD] hover:underline inline-flex items-center gap-1"
          >
            <span>Semua Album</span>
            <CornerDownLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        {summary.galeri.length === 0 ? (
          <div className="rounded-lg border border-[#DEDEDC] bg-[#DEDEDC]/20 p-8 text-center text-sm text-[#1F1A17]/75">
            Belum ada album galeri di database.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {summary.galeri.map((album, idx) => {
              const firstPhoto = album.foto?.[0]?.gambar
              const coverUrl = resolveMediaUrl(firstPhoto)
              return (
                <Link
                  key={album.id}
                  href={`/galeri/${album.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#DEDEDC] bg-white hover:border-[#0093DD] transition-all"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1F1A17]">
                    {coverUrl ? (
                      <AnimatedPhoto
                        src={coverUrl}
                        alt={resolveMediaAlt(firstPhoto, album.album)}
                        variant="card"
                        staggerIndex={idx}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-mono text-[#DEDEDC]/60">
                        HIMATIK // GALERI
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1F1A17] group-hover:text-[#0093DD]">
                        {album.album}
                      </h3>
                      <p className="text-xs text-[#1F1A17]/70">
                        {album.foto?.length || 0} foto
                      </p>
                    </div>
                    <CornerDownLeft className="h-4 w-4 text-[#0093DD]" />
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* CTA Bawah */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <div className="rounded-2xl border border-[#1F1A17] bg-[#1F1A17] p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0093DD]">
              <Users className="h-4 w-4" />
              <span>Kolaborasi &amp; Aspirasi</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide">
              Terhubung Dengan {profil.namaHimpunan}
            </h2>
            <p className="text-sm text-[#DEDEDC]">
              Kirimkan pertanyaan, kerja sama, atau saran langsung kepada pengurus melalui halaman kontak resmi.
            </p>
          </div>
          <EnterLink href="/kontak" variant="primary">
            Hubungi Kami
          </EnterLink>
        </div>
      </section>
    </div>
  )
}
