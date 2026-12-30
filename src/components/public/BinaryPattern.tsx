import React from 'react'
import { NeuralCircuitCanvas } from './NeuralCircuitCanvas'

type BinaryPatternProps = {
  tone?: 'dark' | 'light'
  density?: 'hero' | 'compact'
  className?: string
}

const LOGO_BINARY = '110101111110110100'
const LOGO_BINARY_SPACED = '1 1 0 1 0 1 1 1 1 1 1 0 1 1 0 1 0 0'

const STREAM_ROWS = [
  {
    text: `${LOGO_BINARY} // HIMATIK STMIK BMP // ${LOGO_BINARY_SPACED} // sys.init(0x0093DD) // `,
    animClass: 'animate-himatik-marquee-left',
  },
  {
    text: `${LOGO_BINARY_SPACED} // ENTER -> EXECUTE // ${LOGO_BINARY} // SELECT * FROM himatik // `,
    animClass: 'animate-himatik-marquee-right',
  },
  {
    text: `${LOGO_BINARY} // 110101 111110 110100 // <TeknikInformatika /> // TCP/200 OK // `,
    animClass: 'animate-himatik-marquee-left-slow',
  },
  {
    text: `${LOGO_BINARY_SPACED} // git push origin main // ${LOGO_BINARY} // while(innovate) // `,
    animClass: 'animate-himatik-marquee-right',
  },
]

export const BinaryPattern: React.FC<BinaryPatternProps> = ({
  tone = 'dark',
  density = 'compact',
  className = '',
}) => {
  const isDark = tone === 'dark'

  const gridStyle: React.CSSProperties = {
    backgroundImage: isDark
      ? 'linear-gradient(to right, rgba(0, 147, 221, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 147, 221, 0.08) 1px, transparent 1px)'
      : 'linear-gradient(to right, rgba(31, 26, 23, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 26, 23, 0.045) 1px, transparent 1px)',
    backgroundSize: '48px 48px',
  }

  const streamTextColor = isDark ? 'text-white/[0.06]' : 'text-[#1F1A17]/[0.055]'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      {/* Layer 1: Grid koordinat tipis */}
      <div style={gridStyle} className="animate-himatik-grid absolute inset-0" />

      {/* Layer 2: Aliran angka biner logo (110101111110110100) & sintaks informatika */}
      <div
        className={`relative flex h-full flex-col justify-around gap-3 font-mono text-[11px] leading-6 tracking-[0.18em] ${streamTextColor}`}
      >
        {STREAM_ROWS.map((row, index) => (
          <div key={index} className="overflow-hidden whitespace-nowrap">
            <div className={`inline-flex w-max ${row.animClass}`}>
              <span>{row.text}</span>
              <span>{row.text}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Layer 3: Interactive Neural-Circuit & Data Pulse */}
      <NeuralCircuitCanvas tone={tone} density={density} />
    </div>
  )
}
