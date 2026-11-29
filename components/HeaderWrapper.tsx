'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export default function HeaderWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [visible, setVisible] = useState(true)
  const frame = useRef(0)

  // Paths where the global (landing) header should be hidden.
  // Auth pages and ALL dashboard routes (dashboard uses its own headers).
  const hiddenPaths = ['/apply', '/login', '/signup']

  const isHidden =
    hiddenPaths.includes(pathname) ||
    pathname?.startsWith('/apply/') ||
    pathname?.startsWith('/dashboard')

  // Landing index (ES/EN) → the header floats over the hero and reveals on
  // scroll-up, the Railway pattern. Hover-only would leave it unreachable on
  // touch devices at `md` (iPad), so coarse pointers keep it always visible.
  const isLandingIndex = pathname === '/' || pathname === '/en'

  useEffect(() => {
    if (!isLandingIndex) return

    // Al volver a la landing, el header arranca visible otra vez.
    const resetFrame = window.requestAnimationFrame(() => setVisible(true))

    const coarse = window.matchMedia('(pointer: coarse)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (coarse.matches || reduced.matches) {
      return () => window.cancelAnimationFrame(resetFrame)
    }

    let lastY = window.scrollY

    const onScroll = () => {
      if (frame.current) return

      frame.current = window.requestAnimationFrame(() => {
        frame.current = 0
        const y = window.scrollY
        const delta = y - lastY

        if (y < 96) setVisible(true)
        else if (delta > 6) setVisible(false)
        else if (delta < -6) setVisible(true)

        lastY = y
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(resetFrame)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [isLandingIndex])

  if (isHidden) {
    return null
  }

  if (!isLandingIndex) {
    return <>{children}</>
  }

  return (
    <div className="relative z-50 md:fixed md:inset-x-0 md:top-0">
      <div
        className={cn(
          'transition-transform duration-[var(--dur-4)] ease-[var(--curva-estandar)]',
          visible
            ? 'translate-y-0'
            : 'md:-translate-y-full md:focus-within:translate-y-0',
        )}
      >
        {children}
      </div>
    </div>
  )
}
