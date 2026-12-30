import { CornerDownLeft } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

type EnterLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'dark' | 'outline'
  className?: string
}

const VARIANT_CLASSES = {
  primary:
    'bg-[#0093DD] text-white border-[#0093DD] hover:bg-[#007bb9] shadow-[0_3px_0_0_#1F1A17]',
  dark: 'bg-[#1F1A17] text-white border-[#1F1A17] hover:bg-[#332c28] shadow-[0_3px_0_0_#0093DD]',
  outline:
    'bg-white text-[#1F1A17] border-[#DEDEDC] hover:border-[#0093DD] hover:text-[#0093DD] shadow-[0_3px_0_0_#DEDEDC]',
}

export const EnterLink: React.FC<EnterLinkProps> = ({
  href,
  children,
  variant = 'primary',
  className = '',
}) => {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-md border px-5 py-3 min-h-[44px] text-sm font-semibold tracking-wide transition-all active:translate-y-[1px] ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <span>{children}</span>
      <span className="inline-flex items-center gap-1 rounded border border-current/30 bg-black/10 px-1.5 py-0.5 text-[11px] font-mono uppercase">
        Enter
        <CornerDownLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
      </span>
    </Link>
  )
}
