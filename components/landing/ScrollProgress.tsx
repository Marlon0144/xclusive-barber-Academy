'use client'

import { useEffect, useRef } from 'react'

/**
 * Hairline de progreso de lectura, fijo arriba de la landing.
 *
 * Actualiza `scaleX` con `requestAnimationFrame` (sin re-render por frame) y
 * anima solo `transform`. Es información ligada al scroll, no decoración: se
 * mantiene también en `prefers-reduced-motion`.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    let frame = 0

    const update = () => {
      frame = 0
      const root = document.documentElement
      const max = root.scrollHeight - root.clientHeight
      const progress = max > 0 ? window.scrollY / max : 0
      bar.style.transform = `scaleX(${progress})`
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5">
      <div
        ref={barRef}
        className="cyber-hairline h-full w-full origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}