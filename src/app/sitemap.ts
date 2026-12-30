import type { MetadataRoute } from 'next'
import { getSiteUrl, getSitemapSlugs } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl()
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${siteUrl}/tentang`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/pengurus`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/kegiatan`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/berita`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${siteUrl}/galeri`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteUrl}/kontak`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const slugs = await getSitemapSlugs()

  const kegiatanRoutes: MetadataRoute.Sitemap = slugs.kegiatan.map((item) => ({
    url: `${siteUrl}/kegiatan/${item.slug}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const beritaRoutes: MetadataRoute.Sitemap = slugs.berita.map((item) => ({
    url: `${siteUrl}/berita/${item.slug}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const galeriRoutes: MetadataRoute.Sitemap = slugs.galeri.map((item) => ({
    url: `${siteUrl}/galeri/${item.slug}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...kegiatanRoutes, ...beritaRoutes, ...galeriRoutes]
}
