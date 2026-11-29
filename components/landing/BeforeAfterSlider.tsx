'use client'

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import SafeImage from '@/components/landing/SafeImage'
import { cn } from '@/lib/utils'

const PAIRS = [
  {
    before: '/newassets/landing/transform-1-before.webp',
    after: '/newassets/landing/transform-1-after.webp',
  },
  {
    before: '/newassets/landing/transform-2-before.webp',
    after: '/newassets/landing/transform-2-after.webp',
  },
] as const

/**
 * Tarjeta 3 del Bento: comparador Before/After (SRS003 REQ-FUNC-004).
 *
 * Arrastrable con puntero y operable con teclado (`role="slider"`), usando
 * exclusivamente los pares de `public/newassets/landing/`.
 */
export default function BeforeAfterSlider() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.beforeAfter
  const [pair, setPair] = useState(0)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const activePair = PAIRS[pair] ?? PAIRS[0]
  if (!activePair) return null

  const caseLabel = t.cases[pair] ?? ''

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, Math.round(next))))
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    updateFromClientX(event.clientX)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    updateFromClientX(event.clientX)
  }

  const stopDragging = () => setDragging(false)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = position

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = position - 5
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = position + 5
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = 100
    else return

    event.preventDefault()
    setPosition(Math.min(100, Math.max(0, next)))
  }

  return (
    <div className="flex h-full flex-col">
      <span className="w-fit rounded-full border border-cyber-border bg-cyber-surface-elevated px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
        {t.badge}
      </span>

      <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-cyber-text">{t.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cyber-muted">{t.description}</p>

      <div className="mt-4 flex gap-2">
        {t.cases.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === pair}
            onClick={() => setPair(index)}
            className={cn(
              'min-h-11 rounded-full border px-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
              index === pair
                ? 'border-cyber-accent bg-cyber-accent/10 text-cyber-accent'
                : 'border-cyber-border text-cyber-muted hover:text-cyber-text',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`${t.sliderAria} · ${caseLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={position}
        aria-valuetext={`${position}%`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onLostPointerCapture={stopDragging}
        onKeyDown={handleKeyDown}
        className="relative mt-4 aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-cyber-border bg-cyber-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface"
      >
        <SafeImage
          src={activePair.before}
          alt={`${t.before} · ${caseLabel}`}
          fill
          draggable={false}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={activePair.after}
            alt={`${t.after} · ${caseLabel}`}
            fill
            draggable={false}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-cyber-bg/80 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-text">
          {t.after}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-cyber-bg/80 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-text">
          {t.before}
        </span>

        <div
          aria-hidden
          className="pointer-events-none absolute top-0 h-full w-0.5 -translate-x-1/2 bg-cyber-accent"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyber-accent bg-cyber-bg text-[10px] text-cyber-accent">
            ↔
          </span>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-cyber-muted">{t.hint}</p>
    </div>
  )
}
