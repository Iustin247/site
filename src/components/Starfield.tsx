import { useEffect, useRef } from 'react'

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 0
    let height = 0
    let rafId = 0

    const pointer = { x: -9999, y: -9999, active: false }
    interface Pulse {
      x: number
      y: number
      r: number
      alpha: number
    }
    const pulses: Pulse[] = []

    interface Star {
      x: number
      y: number
      r: number
      depth: number
      baseAlpha: number
      phase: number
      speed: number
      tint: string
    }

    const count = 110
    const stars: Star[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: i % 8 === 0 ? 1.55 : 0.75 + Math.random() * 0.7,
      depth: 0.4 + Math.random() * 0.9,
      baseAlpha: 0.18 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      speed: 0.45 + Math.random() * 0.95,
      tint: i % 5 === 0 ? '110, 231, 207' : '226, 236, 248',
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const onMouseLeave = () => {
      pointer.active = false
    }

    const onClick = (e: MouseEvent) => {
      if (reducedMotion) return
      pulses.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.35 })
    }

    const draw = (timeMs: number) => {
      const t = timeMs / 1000
      ctx.clearRect(0, 0, width, height)

      const px = pointer.active ? (pointer.x / width - 0.5) * 18 : 0
      const py = pointer.active ? (pointer.y / height - 0.5) * 18 : 0

      const screenPts: { x: number; y: number }[] = []

      for (const s of stars) {
        const twinkle = reducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase)
        const baseY = reducedMotion
          ? s.y * height
          : ((((s.y - t * 0.002 * s.depth) % 1) + 1) % 1) * height
        const sx = s.x * width - px * s.depth
        const sy = baseY - py * s.depth
        screenPts.push({ x: sx, y: sy })

        ctx.fillStyle = `rgba(${s.tint}, ${(s.baseAlpha * twinkle).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw faint constellation threads near the cursor
      if (pointer.active && !reducedMotion) {
        const radius = 145
        for (let i = 0; i < screenPts.length; i++) {
          const a = screenPts[i]
          const da = Math.hypot(a.x - pointer.x, a.y - pointer.y)
          if (da > radius) continue

          const alpha = (1 - da / radius) * 0.22
          ctx.strokeStyle = `rgba(110, 231, 207, ${alpha.toFixed(3)})`
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()

          for (let j = i + 1; j < screenPts.length; j++) {
            const b = screenPts[j]
            const dab = Math.hypot(a.x - b.x, a.y - b.y)
            if (dab < 95) {
              const pairAlpha = (1 - dab / 95) * (1 - da / radius) * 0.2
              ctx.strokeStyle = `rgba(110, 231, 207, ${pairAlpha.toFixed(3)})`
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
      }

      // Subtle expanding click ripples
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.r += 3.2
        p.alpha *= 0.94
        if (p.alpha < 0.01) {
          pulses.splice(i, 1)
          continue
        }
        ctx.strokeStyle = `rgba(110, 231, 207, ${p.alpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.stroke()
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    resize()
    draw(0)
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
    />
  )
}
