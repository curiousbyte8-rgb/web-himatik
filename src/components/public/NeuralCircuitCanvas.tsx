'use client'

import React, { useEffect, useRef } from 'react'

type NeuralCircuitCanvasProps = {
  tone?: 'dark' | 'light'
  density?: 'hero' | 'compact'
}

type NodePoint = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  bit: '0' | '1'
  showBit: boolean
  pulsePhase: number
}

type DataPulse = {
  fromIdx: number
  toIdx: number
  progress: number
  speed: number
}

export const NeuralCircuitCanvas: React.FC<NeuralCircuitCanvasProps> = ({
  tone = 'dark',
  density = 'compact',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDark = tone === 'dark'

    let width = 0
    let height = 0
    let dpr = 1
    let nodes: NodePoint[] = []
    let pulses: DataPulse[] = []
    let rafId: number | null = null
    let isVisible = true

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    }

    const getMaxDistance = () => {
      if (width < 640) return density === 'hero' ? 115 : 95
      return density === 'hero' ? 150 : 120
    }

    const initNodes = () => {
      const area = width * height
      const divisor = density === 'hero' ? 17500 : 22000
      const minNodes = density === 'hero' ? 24 : 14
      const maxNodes = width < 640 ? 34 : density === 'hero' ? 68 : 42
      const count = Math.max(minNodes, Math.min(maxNodes, Math.floor(area / divisor)))

      const logoBits = '110101111110110100'
      nodes = Array.from({ length: count }, (_, idx) => {
        const speedBase = density === 'hero' ? 0.36 : 0.28
        const angle = Math.random() * Math.PI * 2
        const speed = (0.35 + Math.random() * 0.65) * speedBase
        const bitChar = logoBits[idx % logoBits.length] === '0' ? '0' : '1'
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 1.8,
          bit: bitChar,
          showBit: idx % 3 === 0,
          pulsePhase: Math.random() * Math.PI * 2,
        }
      })
      pulses = []
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      initNodes()
    }

    const spawnPulse = (maxDist: number) => {
      const maxPulses = density === 'hero' ? 16 : 8
      if (pulses.length >= maxPulses || nodes.length < 2) return

      const maxDistSq = maxDist * maxDist
      for (let attempt = 0; attempt < 6; attempt++) {
        const a = Math.floor(Math.random() * nodes.length)
        const b = Math.floor(Math.random() * nodes.length)
        if (a === b) continue
        const dx = nodes[a].x - nodes[b].x
        const dy = nodes[a].y - nodes[b].y
        if (dx * dx + dy * dy <= maxDistSq) {
          pulses.push({
            fromIdx: a,
            toIdx: b,
            progress: 0,
            speed: 0.014 + Math.random() * 0.016,
          })
          return
        }
      }
    }

    const drawFrame = (stepAnimation: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const maxDist = getMaxDistance()
      const maxDistSq = maxDist * maxDist
      const pointerRadius = 170
      const pointerRadiusSq = pointerRadius * pointerRadius

      // Update posisi node
      if (stepAnimation) {
        for (const node of nodes) {
          if (pointer.active) {
            const dx = pointer.x - node.x
            const dy = pointer.y - node.y
            const distSq = dx * dx + dy * dy
            if (distSq > 144 && distSq < pointerRadiusSq) {
              const force = (1 - Math.sqrt(distSq) / pointerRadius) * 0.018
              node.vx += (dx / Math.sqrt(distSq)) * force
              node.vy += (dy / Math.sqrt(distSq)) * force
            }
          }

          // Batasi kecepatan agar tetap halus
          const speed = Math.hypot(node.vx, node.vy)
          const maxSpeed = 0.65
          if (speed > maxSpeed) {
            node.vx = (node.vx / speed) * maxSpeed
            node.vy = (node.vy / speed) * maxSpeed
          }

          node.x += node.vx
          node.y += node.vy
          node.pulsePhase += 0.03

          if (node.x < 0) {
            node.x = 0
            node.vx *= -1
          } else if (node.x > width) {
            node.x = width
            node.vx *= -1
          }

          if (node.y < 0) {
            node.y = 0
            node.vy *= -1
          } else if (node.y > height) {
            node.y = height
            node.vy *= -1
          }
        }
      }

      // Gambar garis koneksi antar-simpul
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq <= maxDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / maxDist
            const alpha = isDark ? ratio * 0.42 : ratio * 0.18
            ctx.strokeStyle = isDark
              ? `rgba(0, 147, 221, ${alpha.toFixed(3)})`
              : `rgba(0, 147, 221, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Koneksi interaktif dari simpul ke kursor / sentuhan
        if (pointer.active) {
          const pdx = pointer.x - a.x
          const pdy = pointer.y - a.y
          const pDistSq = pdx * pdx + pdy * pdy
          if (pDistSq <= pointerRadiusSq) {
            const ratio = 1 - Math.sqrt(pDistSq) / pointerRadius
            const alpha = isDark ? ratio * 0.65 : ratio * 0.35
            ctx.strokeStyle = `rgba(0, 147, 221, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }
      }

      // Spawn dan gambar Data Pulse di sepanjang garis koneksi
      if (stepAnimation) {
        if (Math.random() < (density === 'hero' ? 0.16 : 0.08)) {
          spawnPulse(maxDist)
        }
      }

      const nextPulses: DataPulse[] = []
      for (const p of pulses) {
        const from = nodes[p.fromIdx]
        const to = nodes[p.toIdx]
        if (!from || !to) continue

        const dx = to.x - from.x
        const dy = to.y - from.y
        if (dx * dx + dy * dy > maxDistSq * 1.15) continue

        const px = from.x + dx * p.progress
        const py = from.y + dy * p.progress

        // Ekor cahaya paket data
        const tailProgress = Math.max(0, p.progress - 0.18)
        const tx = from.x + dx * tailProgress
        const ty = from.y + dy * tailProgress

        const grad = ctx.createLinearGradient(tx, ty, px, py)
        grad.addColorStop(0, 'rgba(0, 147, 221, 0)')
        grad.addColorStop(1, isDark ? 'rgba(0, 147, 221, 0.95)' : 'rgba(0, 147, 221, 0.65)')

        ctx.lineWidth = 2
        ctx.strokeStyle = grad
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(px, py)
        ctx.stroke()

        // Titik paket data inti
        ctx.beginPath()
        ctx.arc(px, py, 2.3, 0, Math.PI * 2)
        ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 147, 221, 0.9)'
        ctx.fill()

        if (stepAnimation) {
          p.progress += p.speed
        }
        if (p.progress < 1) {
          nextPulses.push(p)
        }
      }
      pulses = nextPulses

      // Gambar simpul node & bit biner tipis
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace'
      for (const node of nodes) {
        const glow = 0.5 + 0.5 * Math.sin(node.pulsePhase)
        const nodeAlpha = isDark ? 0.38 + glow * 0.45 : 0.18 + glow * 0.2

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 147, 221, ${nodeAlpha.toFixed(3)})`
        ctx.fill()

        if (node.showBit) {
          ctx.fillStyle = isDark
            ? `rgba(222, 222, 220, ${(0.18 + glow * 0.18).toFixed(3)})`
            : 'rgba(31, 26, 23, 0.14)'
          ctx.fillText(node.bit, node.x + 5, node.y - 4)
        }
      }

      // Halo tipis pada pointer saat aktif
      if (pointer.active) {
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 65)
        halo.addColorStop(0, isDark ? 'rgba(0, 147, 221, 0.22)' : 'rgba(0, 147, 221, 0.12)')
        halo.addColorStop(1, 'rgba(0, 147, 221, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 65, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const animate = () => {
      if (!isVisible) {
        rafId = null
        return
      }
      drawFrame(true)
      rafId = window.requestAnimationFrame(animate)
    }

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(false)
        return
      }
      if (rafId === null && isVisible) {
        rafId = window.requestAnimationFrame(animate)
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x
        pointer.y = y
        pointer.active = true
      } else {
        pointer.active = false
      }
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    resize()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reducedMotion) drawFrame(false)
    })
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(canvas)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('blur', handlePointerLeave)

    startLoop()

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', handlePointerLeave)
    }
  }, [tone, density])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
