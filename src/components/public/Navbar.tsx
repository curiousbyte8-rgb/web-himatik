'use client'

import { CornerDownLeft, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

type NavbarProps = {
  namaHimpunan: string
  namaKampus: string
  logoUrl: string
}

const NAV_ITEMS = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/pengurus', label: 'Pengurus' },
  { href: '/kegiatan', label: 'Kegiatan' },
  { href: '/berita', label: 'Berita' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/kontak', label: 'Kontak' },
]

export const Navbar: React.FC<NavbarProps> = ({ namaHimpunan, namaKampus, logoUrl }) => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1F1A17]/95 backdrop-blur-md text-white">
      <div className="mx-auto flex h-16 sm:h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 min-w-0 group"
          onClick={() => setOpen(false)}
        >
          <img
            src={logoUrl}
            alt={`Logo ${namaHimpunan}`}
            className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain drop-shadow-[0_0_8px_rgba(0,147,221,0.35)]"
          />
          <div className="min-w-0">
            <div className="truncate font-display text-base sm:text-lg font-bold uppercase tracking-wider text-white group-hover:text-[#0093DD] transition-colors">
              {namaHimpunan}
            </div>
            <div className="truncate text-[11px] text-[#DEDEDC]/80">{namaKampus}</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#0093DD] text-white'
                    : 'text-[#DEDEDC] hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/5 text-white hover:border-[#0093DD] hover:text-[#0093DD] transition-colors"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#1F1A17] px-4 py-4">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-md px-4 min-h-[44px] text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#0093DD] text-white'
                      : 'text-[#DEDEDC] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <CornerDownLeft className="h-3.5 w-3.5 opacity-60" />
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
