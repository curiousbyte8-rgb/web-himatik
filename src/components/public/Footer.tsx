import { CornerDownLeft, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import type { ProfilData } from '@/lib/cms'
import { BinaryPattern } from './BinaryPattern'

type FooterProps = {
  profil: ProfilData
}

const FOOTER_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/pengurus', label: 'Pengurus' },
  { href: '/kegiatan', label: 'Kegiatan' },
  { href: '/berita', label: 'Berita' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/kontak', label: 'Kontak' },
]

export const Footer: React.FC<FooterProps> = ({ profil }) => {
  return (
    <footer className="relative overflow-hidden bg-[#1F1A17] text-white border-t-4 border-[#0093DD]">
      <BinaryPattern tone="dark" className="absolute inset-0 py-4" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={profil.logoUrl}
                alt={`Logo ${profil.namaHimpunan}`}
                className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_0_10px_rgba(0,147,221,0.35)]"
              />
              <div>
                <h2 className="font-display text-xl font-bold uppercase tracking-wider text-white">
                  {profil.namaHimpunan}
                </h2>
                <p className="text-xs text-[#DEDEDC]">{profil.namaKampus}</p>
              </div>
            </div>
            <p className="text-sm text-[#DEDEDC]/90 leading-relaxed">{profil.tagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-[#0093DD]">
              Navigasi
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[#DEDEDC] hover:text-[#0093DD] transition-colors py-1"
                  >
                    <CornerDownLeft className="h-3 w-3 text-[#0093DD]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm text-[#DEDEDC]">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-[#0093DD]">
              Sekretariat &amp; Kontak
            </h3>
            <div className="mt-4 space-y-2.5">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#0093DD]" />
                <span>{profil.kontak.alamat}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#0093DD]" />
                <span>{profil.kontak.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0093DD]" />
                <span>{profil.kontak.telepon}</span>
              </p>
            </div>

            {profil.kontak.mediaSosial.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-2">
                {profil.kontak.mediaSosial.map((sosial, idx) => (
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
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DEDEDC]/70">
          <p>
            &copy; {new Date().getFullYear()} {profil.namaHimpunan} — {profil.namaKampus}
          </p>
          <span className="font-mono text-[11px] tracking-widest text-[#0093DD]">
            01001000 01001001 01001101 01000001 01010100 01001001 01001011
          </span>
        </div>
      </div>
    </footer>
  )
}
