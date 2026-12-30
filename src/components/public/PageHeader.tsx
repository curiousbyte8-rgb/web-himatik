import { CornerDownLeft } from 'lucide-react'
import React from 'react'
import { BinaryPattern } from './BinaryPattern'

type PageHeaderProps = {
  eyebrow: string
  title: string
  subtitle?: string
}

export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden bg-[#1F1A17] text-white border-b-4 border-[#0093DD]">
      <BinaryPattern tone="dark" className="absolute inset-0 py-3" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="inline-flex items-center gap-2 rounded border border-[#0093DD]/50 bg-[#0093DD]/15 px-3 py-1 text-xs font-mono uppercase tracking-wider text-[#0093DD]">
          <CornerDownLeft className="h-3.5 w-3.5" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#DEDEDC] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
