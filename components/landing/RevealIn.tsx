'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RevealInProps {
  children: ReactNode
  className?: string
  /** Fracción visible para disparar el reveal (0–1). */
  threshold?: number
}

/**
 * Reveal por scroll mobile-first: añade `.is-visible` a `.cyber-reveal` cuando
 * el contenido entra al viewport. En `prefers-reduced-motion` deja el contenido
 * visible de inmediato (la clase base solo oculta bajo `no-preference`).
 */
export default function RevealIn({ children, className, threshold = 0.2 }: RevealInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div ref={ref} className={cn('cyber-reveal', className)}>
      {children}
    </div>
  )
}