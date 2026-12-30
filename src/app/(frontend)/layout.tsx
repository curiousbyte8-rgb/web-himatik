import type { Metadata } from 'next'
import { Inter, Oswald } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/public/Footer'
import { Navbar } from '@/components/public/Navbar'
import { getProfilHimpunan, getSiteUrl } from '@/lib/cms'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const profil = await getProfilHimpunan()
  const siteUrl = getSiteUrl()
  const defaultTitle = `${profil.namaHimpunan} — ${profil.namaKampus}`

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s | ${profil.namaHimpunan}`,
    },
    description: profil.deskripsiSingkat,
    keywords: [
      profil.namaHimpunan,
      profil.namaKampus,
      'HIMATIK',
      'Himpunan Mahasiswa Teknik Informatika',
      'STMIK BMP',
    ],
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url: siteUrl,
      siteName: profil.namaHimpunan,
      title: defaultTitle,
      description: profil.deskripsiSingkat,
      images: [
        {
          url: profil.logoUrl,
          alt: `Logo ${profil.namaHimpunan}`,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const profil = await getProfilHimpunan()

  return (
    <html lang="id" className={`${inter.variable} ${oswald.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#1F1A17] antialiased selection:bg-[#0093DD] selection:text-white">
        <Navbar
          namaHimpunan={profil.namaHimpunan}
          namaKampus={profil.namaKampus}
          logoUrl={profil.logoUrl}
        />
        <main className="flex-1">{children}</main>
        <Footer profil={profil} />
      </body>
    </html>
  )
}
