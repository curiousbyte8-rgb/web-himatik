'use client'

import React, { useEffect, useRef, useState } from 'react'

type AnimatedPhotoProps = {
  src: string
  alt: string
  variant?: 'card' | 'portrait' | 'banner'
  staggerIndex?: number
  className?: string
  imgClassName?: string
}

export const AnimatedPhoto: React.FC<AnimatedPhotoProps> = ({
  src,
  alt,
  variant = 'card',
  staggerIndex = 0,
  className = '',
  imgClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false })

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete) {
      setLoaded(true)
    }
  }, [src])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    )

    observer.observe(el)

    // Fallback agar foto tidak pernah terjebak opacity-0 di browser HP tertentu
    const fallbackTimer = window.setTimeout(() => {
      setInView(true)
    }, 1200)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (variant !== 'portrait' || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const ry = (px - 0.5) * 9
    const rx = (0.5 - py) * 9

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    })
  }

  const handlePointerLeave = () => {
    if (variant !== 'portrait') return
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false })
  }

  const delayMs = Math.min(staggerIndex, 6) * 75

  const revealClass = inView
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-3'

  const portraitStyle: React.CSSProperties | undefined =
    variant === 'portrait'
      ? {
          transform: tilt.hovering
            ? `perspective(700px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.02)`
            : 'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)',
          transition: tilt.hovering ? 'transform 120ms ease-out' : 'transform 380ms ease-out',
        }
      : undefined

  const motionImgClass =
    variant === 'banner'
      ? 'animate-himatik-ken-burns'
      : variant === 'portrait'
        ? 'transition-transform duration-500 group-hover:scale-105'
        : 'transition-transform duration-500 group-hover:scale-105'

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transitionDelay: `${delayMs}ms`,
        ...portraitStyle,
      }}
      className={`relative h-full w-full overflow-hidden bg-[#1F1A17] transition-all duration-700 ease-out ${revealClass} ${className}`}
    >
      {/* Tech Shimmer Loading (#4) */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 overflow-hidden bg-[#1F1A17]"
        >
          <div className="animate-himatik-shimmer h-full w-full bg-gradient-to-r from-transparent via-[#0093DD]/25 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] tracking-[0.25em] text-[#0093DD]/70">
            LOADING_MEDIA
          </div>
        </div>
      )}

      {/* Foto Unggahan */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-500 ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-[3px] scale-[1.03]'
        } ${motionImgClass} ${imgClassName}`}
      />

      {/* Spotlight cahaya biru saat 3D Tilt pada portrait pengurus (#3) */}
      {variant === 'portrait' && tilt.hovering && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 147, 221, 0.24), transparent 60%)`,
          }}
          className="pointer-events-none absolute inset-0 z-20"
        />
      )}

      {/* Scanline cahaya biru saat hover/focus (#1) */}
      {variant !== 'banner' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 -translate-y-full bg-gradient-to-b from-transparent via-[#0093DD]/45 to-transparent opacity-0 group-hover:animate-himatik-scanline group-focus-visible:animate-himatik-scanline"
        />
      )}

      {/* Sudut siku Cyber Frame [ ] biru #0093DD (#1) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 z-20">
        <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#0093DD]/60 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#0093DD]" />
        <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#0093DD]/60 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#0093DD]" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#0093DD]/60 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#0093DD]" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#0093DD]/60 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#0093DD]" />
      </div>
    </div>
  )
}
