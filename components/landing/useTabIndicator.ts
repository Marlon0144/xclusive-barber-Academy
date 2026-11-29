'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type TabIndicatorState = {
  left: number
  width: number
}

/**
 * Mide la pestaña seleccionada para mover el indicador con `transform`
 * (`translateX` + `scaleX`). Nunca anima `left` ni `width` (A03 / M4).
 *
 * Se mide después de cada commit para cubrir cambio de tab, de idioma y la
 * carga de la fuente; el estado solo cambia si la medida cambió.
 */
export function useTabIndicator() {
  const listRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<TabIndicatorState | null>(null)

  const measure = useCallback(() => {
    const list = listRef.current
    if (!list) return

    const selected = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    if (!selected) return

    const next = { left: selected.offsetLeft, width: selected.offsetWidth }
    setIndicator((current) =>
      current && current.left === next.left && current.width === next.width ? current : next,
    )
  }, [])

  useEffect(() => {
    measure()
  })

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const observer = new ResizeObserver(measure)
    observer.observe(list)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure).catch(() => {})

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  return { listRef, indicator }
}
