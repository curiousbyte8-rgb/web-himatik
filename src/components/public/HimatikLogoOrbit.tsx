'use client'

import { CornerDownLeft } from 'lucide-react'
import React, { useEffect, useId, useState } from 'react'

type HimatikLogoOrbitProps = {
  logoUrl: string
  namaHimpunan: string
  size?: 'hero' | 'compact'
}

const LOGO_BINARY_RING = '110101111110110100 • 110101111110110100 • '

export const HimatikLogoOrbit: React.FC<HimatikLogoOrbitProps> = ({
  logoUrl,
  namaHimpunan,
  size = 'hero',
}) => {
  const pathId = useId()
  const [burstKey, setBurstKey] = useState(0)

  const triggerPulse = () => {
    setBurstKey((prev) => prev + 1)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        triggerPulse()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const isHero = size === 'hero'
  const wrapperSize = isHero
    ? 'h-44 w-44 sm:h-60 sm:w-60 lg:h-[348px] lg:w-[348px]'
    : 'h-60 w-60 sm:h-64 sm:w-64'
  const logoSize = isHero
    ? 'h-32 w-32 sm:h-44 sm:w-44 lg:h-60 lg:w-60'
    : 'h-40 w-40 sm:h-44 sm:w-44'

  // Buat 18 gigi roda di tepi luar orbit (selaras dengan 18 bit biner pada logo)
  const gearTeeth = Array.from({ length: 18 }, (_, i) => i * 20)

  return (
    <div
      onClick={triggerPulse}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          triggerPulse()
        }
      }}
      aria-label={`Logo ${namaHimpunan} — tekan Enter atau klik untuk memancarkan Enter-Pulse`}
      className={`group relative flex items-center justify-center cursor-pointer select-none focus:outline-none ${wrapperSize}`}
    >
      {/* Ambient glow biru */}
      <div
        aria-hidden="true"
        className="absolute inset-10 rounded-full bg-[#0093DD]/25 blur-2xl transition-opacity duration-500 group-hover:bg-[#0093DD]/35"
      />

      {/* Enter-Pulse gelombang radar berkala */}
      <div
        aria-hidden="true"
        className="animate-himatik-enter-pulse absolute inset-4 rounded-full border border-[#0093DD]/55"
      />
      <div
        aria-hidden="true"
        className="animate-himatik-enter-pulse-delay absolute inset-4 rounded-full border border-[#0093DD]/40"
      />

      {/* Burst tambahan saat klik logo atau tekan Enter */}
      {burstKey > 0 && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="animate-himatik-enter-burst absolute inset-3 rounded-full border-2 border-[#0093DD]"
        />
      )}

      {/* Orbit Luar: Roda Gigi Biner 110101111110110100 berputar searah jarum jam */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="animate-himatik-orbit-cw absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id={pathId}
            d="M 160, 160 m -134, 0 a 134,134 0 1,1 268,0 a 134,134 0 1,1 -268,0"
          />
        </defs>

        {/* Gigi roda tipis di ring terluar */}
        <g stroke="#0093DD" strokeOpacity="0.45" strokeWidth="1.5">
          {gearTeeth.map((deg) => (
            <line
              key={deg}
              x1="160"
              y1="6"
              x2="160"
              y2="16"
              transform={`rotate(${deg} 160 160)`}
            />
          ))}
        </g>

        <circle
          cx="160"
          cy="160"
          r="146"
          fill="none"
          stroke="#0093DD"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="10 8"
        />

        {/* Teks biner asli logo melingkar */}
        <text
          fill="#0093DD"
          fillOpacity="0.72"
          fontSize="10.5"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="3.2"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {LOGO_BINARY_RING}
          </textPath>
        </text>
      </svg>

      {/* Orbit Dalam: Cincin sirkuit berputar berlawanan arah */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="animate-himatik-orbit-ccw absolute inset-0 h-full w-full"
      >
        <circle
          cx="160"
          cy="160"
          r="118"
          fill="none"
          stroke="#DEDEDC"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle cx="160" cy="42" r="3" fill="#0093DD" />
        <circle cx="160" cy="278" r="2.5" fill="#FFFFFF" fillOpacity="0.75" />
      </svg>

      {/* Logo Resmi HIMATIK PNG tanpa diubah */}
      <img
        src={logoUrl}
        alt={`Logo ${namaHimpunan}`}
        className={`relative z-10 ${logoSize} object-contain drop-shadow-[0_12px_28px_rgba(0,147,221,0.32)] transition-transform duration-300 group-hover:scale-[1.03]`}
      />

      {/* Indikator kecil Enter-Pulse di pojok bawah orbit */}
      {isHero && (
        <div
          aria-hidden="true"
          className="hidden sm:inline-flex absolute -bottom-1 z-20 items-center gap-1 rounded-full border border-[#0093DD]/50 bg-[#1F1A17]/90 px-2.5 py-0.5 text-[10px] font-mono text-[#DEDEDC] shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0093DD] animate-pulse" />
          <span>ENTER_PULSE</span>
          <CornerDownLeft className="h-2.5 w-2.5 text-[#0093DD]" />
        </div>
      )}
    </div>
  )
}
