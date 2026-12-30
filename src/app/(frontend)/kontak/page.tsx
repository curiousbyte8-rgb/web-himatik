import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import React from 'react'

import { ContactForm } from '@/components/public/ContactForm'
import { PageHeader } from '@/components/public/PageHeader'
import { getProfilHimpunan } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Informasi sekretariat dan form pesan resmi HIMATIK STMIK BMP.',
}

export default async function KontakPage() {
  const profil = await getProfilHimpunan()
  const { kontak } = profil
  const hasSafeMapEmbed =
    typeof kontak.petaEmbedUrl === 'string' && kontak.petaEmbedUrl.startsWith('https://')

  return (
    <div>
      <PageHeader
        eyebrow="Hubungi Kami"
        title="Kontak Himpunan"
        subtitle={`Saluran komunikasi resmi ${profil.namaHimpunan} — ${profil.namaKampus}.`}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Info Kontak */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#DEDEDC] bg-[#1F1A17] p-6 sm:p-7 text-white space-y-5">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                Informasi Sekretariat
              </h2>

              <div className="space-y-4 text-sm text-[#DEDEDC]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#0093DD] mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase text-[#0093DD]">Alamat</div>
                    <p className="mt-0.5 leading-relaxed">{kontak.alamat}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#0093DD] mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase text-[#0093DD]">Email</div>
                    <p className="mt-0.5 break-all">{kontak.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#0093DD] mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase text-[#0093DD]">
                      Telepon / WhatsApp
                    </div>
                    <p className="mt-0.5">{kontak.telepon}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#0093DD] mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase text-[#0093DD]">
                      Jam Operasional
                    </div>
                    <p className="mt-0.5">{kontak.jamOperasional}</p>
                  </div>
                </div>
              </div>

              {kontak.mediaSosial.length > 0 && (
                <div className="pt-3 border-t border-white/10">
                  <div className="text-xs font-mono uppercase text-[#0093DD] mb-2.5">
                    Media Sosial
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {kontak.mediaSosial.map((sosial, idx) => (
                      <a
                        key={sosial.id ?? idx}
                        href={sosial.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#0093DD] hover:text-[#0093DD] transition-colors"
                      >
                        {sosial.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {hasSafeMapEmbed && kontak.petaEmbedUrl && (
              <div className="overflow-hidden rounded-xl border border-[#DEDEDC] bg-white">
                <iframe
                  src={kontak.petaEmbedUrl}
                  title="Peta Lokasi Sekretariat"
                  className="h-60 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Form Kontak */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
