'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { AnimatedPhoto } from './AnimatedPhoto'

export type GalleryPhotoItem = {
  id: string
  url: string
  alt: string
  keterangan?: string | null
}

type GalleryViewerProps = {
  photos: GalleryPhotoItem[]
}

export const GalleryViewer: React.FC<GalleryViewerProps> = ({ photos }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, photos.length])

  if (photos.length === 0) {
    return (
      <div className="rounded-lg border border-[#DEDEDC] bg-[#DEDEDC]/20 p-8 text-center text-sm text-[#1F1A17]/70">
        Belum ada foto pada album ini.
      </div>
    )
  }

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group overflow-hidden rounded-lg border border-[#DEDEDC] bg-white text-left hover:border-[#0093DD] transition-all focus:outline-none focus:ring-2 focus:ring-[#0093DD]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#1F1A17]">
              <AnimatedPhoto
                src={photo.url}
                alt={photo.alt}
                variant="card"
                staggerIndex={index}
              />
            </div>
            {photo.keterangan && (
              <div className="p-3 text-xs sm:text-sm text-[#1F1A17]">{photo.keterangan}</div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto galeri"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/95 p-4"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Tutup pratinjau"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-[#0093DD] hover:border-[#0093DD]"
          >
            <X className="h-5 w-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + photos.length) % photos.length,
                  )
                }
                aria-label="Foto sebelumnya"
                className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/50 text-white hover:bg-[#0093DD]"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length))
                }
                aria-label="Foto berikutnya"
                className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/50 text-white hover:bg-[#0093DD]"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            key={activePhoto.id}
            className="animate-himatik-lightbox-in max-w-4xl w-full flex flex-col items-center gap-3"
          >
            <img
              src={activePhoto.url}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-auto rounded-lg object-contain border border-[#0093DD]/40 shadow-[0_0_32px_rgba(0,147,221,0.22)]"
            />
            {(activePhoto.keterangan || activePhoto.alt) && (
              <p className="text-center text-sm text-[#DEDEDC]">
                {activePhoto.keterangan || activePhoto.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
