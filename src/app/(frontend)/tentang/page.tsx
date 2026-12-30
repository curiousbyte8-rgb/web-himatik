import { CheckSquare, Compass, History, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import React from 'react'

import { HimatikLogoOrbit } from '@/components/public/HimatikLogoOrbit'
import { PageHeader } from '@/components/public/PageHeader'
import { RichTextContent } from '@/components/public/RichTextContent'
import { getProfilHimpunan } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tentang',
  description: 'Visi, misi, sejarah, dan makna logo HIMATIK STMIK BMP.',
}

export default async function TentangPage() {
  const profil = await getProfilHimpunan()

  return (
    <div>
      <PageHeader
        eyebrow="Profil Organisasi"
        title={`Tentang ${profil.namaHimpunan}`}
        subtitle={`${profil.namaKampus} — ${profil.tagline}`}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-14">
        {/* Visi & Misi */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-xl border border-[#DEDEDC] bg-[#1F1A17] p-6 sm:p-8 text-white">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0093DD]">
              <Compass className="h-4 w-4" />
              <span>Visi</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide">
              Visi Organisasi
            </h2>
            <p className="mt-4 text-base text-[#DEDEDC] leading-relaxed">{profil.visi}</p>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[#DEDEDC] bg-white p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0093DD]">
              <CheckSquare className="h-4 w-4" />
              <span>Misi</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-[#1F1A17]">
              Misi Organisasi
            </h2>
            <ol className="mt-4 space-y-3">
              {profil.misi.map((item, idx) => (
                <li key={item.id ?? idx} className="flex items-start gap-3 text-sm sm:text-base">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0093DD] text-xs font-mono font-bold text-white">
                    {idx + 1}
                  </span>
                  <span className="text-[#1F1A17] leading-relaxed">{item.poin}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sejarah */}
        <section className="rounded-xl border border-[#DEDEDC] bg-white p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0093DD]">
            <History className="h-4 w-4" />
            <span>Perjalanan</span>
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#1F1A17]">
            Sejarah Himpunan
          </h2>
          <div className="mt-5">
            <RichTextContent data={profil.sejarah} />
          </div>
        </section>

        {/* Makna Logo */}
        <section className="rounded-xl border border-[#DEDEDC] bg-[#DEDEDC]/20 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 relative overflow-hidden flex flex-col items-center rounded-xl border border-[#1F1A17] bg-[#1F1A17] p-6 sm:p-8 text-center text-white">
              <HimatikLogoOrbit
                logoUrl={profil.logoUrl}
                namaHimpunan={profil.namaHimpunan}
                size="compact"
              />
              <p className="relative mt-4 font-display text-lg font-bold uppercase tracking-wider">
                {profil.namaHimpunan}
              </p>
              <p className="relative text-xs text-[#DEDEDC]">{profil.namaKampus}</p>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0093DD]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Identitas Visual</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#1F1A17]">
                  Makna Logo
                </h2>
              </div>

              <RichTextContent data={profil.maknaLogoDeskripsi} />

              {profil.maknaLogoElemen.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {profil.maknaLogoElemen.map((el, idx) => (
                    <div
                      key={el.id ?? idx}
                      className="rounded-lg border border-[#DEDEDC] bg-white p-4 space-y-1.5"
                    >
                      <h3 className="font-display text-base font-bold uppercase text-[#0093DD]">
                        {el.elemen}
                      </h3>
                      <p className="text-sm text-[#1F1A17]/85 leading-relaxed">{el.arti}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
