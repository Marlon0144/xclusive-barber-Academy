'use client'

import {
  useEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import SafeImage from '@/components/landing/SafeImage'
import { cn } from '@/lib/utils'
import { ArrowLeftRight, GripHorizontal } from 'lucide-react'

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
 *
 * La posición vive en `--pos`: durante el arrastre se escribe por ref (sin
 * re-render por frame) y el handle se mueve con `transform`, nunca con `left`.
 */
export default function BeforeAfterSlider() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.beforeAfter
  const [pair, setPair] = useState(0)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [hinting, setHinting] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef(50)
  const draggingRef = useRef(false)
  const interactedRef = useRef(false)
  const hintPlayedRef = useRef(false)

  // Una sola pasada de descubrimiento: enseña que la línea se arrastra.
  useEffect(() => {
    const node = containerRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()

        if (interactedRef.current || hintPlayedRef.current) return
        hintPlayedRef.current = true
        setHinting(true)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const activePair = PAIRS[pair] ?? PAIRS[0]
  if (!activePair) return null

  const caseLabel = t.cases[pair] ?? ''

  const updateFromClientX = (clientX: number) => {
    const node = containerRef.current
    const rect = node?.getBoundingClientRect()
    if (!node || !rect || rect.width === 0) return

    const next = Math.min(
      100,
      Math.max(0, Math.round(((clientX - rect.left) / rect.width) * 100)),
    )
    positionRef.current = next
    node.style.setProperty('--pos', String(next))
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return

    event.currentTarget.setPointerCapture(event.pointerId)
    interactedRef.current = true
    draggingRef.current = true
    if (hinting) setHinting(false)
    setDragging(true)
    updateFromClientX(event.clientX)
    setPosition(positionRef.current)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    updateFromClientX(event.clientX)
  }

  const stopDragging = () => {
    if (!draggingRef.current) return
    draggingRef.current = false
    setDragging(false)
    setPosition(positionRef.current)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = position

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = position - 5
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = position + 5
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = 100
    else return

    event.preventDefault()
    interactedRef.current = true
    if (hinting) setHinting(false)
    const clamped = Math.min(100, Math.max(0, next))
    positionRef.current = clamped
    setPosition(clamped)
  }

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.animationName === 'cyberSliderHint') setHinting(false)
  }

  return (
    <div className="flex h-full flex-col">
      <span className="flex w-fit items-center gap-1.5 rounded-full border border-cyber-border bg-cyber-surface-elevated px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
        <ArrowLeftRight aria-hidden className="h-4 w-4" strokeWidth={2} />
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
              'min-h-11 rounded-full border px-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-[color,border-color,background-color,scale] duration-[var(--dur-2)] ease-[var(--curva-estandar)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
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
        onAnimationEnd={handleAnimationEnd}
        style={{ '--pos': position } as CSSProperties}
        className={cn(
          'group relative mt-4 aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-2xl border border-cyber-border bg-cyber-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
          dragging ? 'cursor-grabbing' : 'cursor-ew-resize',
          hinting && 'cyber-slider-hint',
        )}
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
          style={{ clipPath: 'inset(0 calc(100% - (var(--pos, 50) * 1%)) 0 0)' }}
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
          className="pointer-events-none absolute inset-0"
          style={{ transform: 'translateX(calc(var(--pos, 50) * 1%))' }}
        >
          <span className="absolute left-0 top-0 h-full w-0.5 -translate-x-1/2 bg-cyber-accent" />
          <span
            className={cn(
              'absolute left-0 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyber-accent bg-cyber-bg text-cyber-accent transition-transform duration-[var(--dur-2)] ease-[var(--curva-estandar)]',
              dragging ? 'scale-110' : 'group-hover:scale-[1.08]',
            )}
          >
            <GripHorizontal aria-hidden className="h-5 w-5" strokeWidth={2} />
          </span>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-cyber-muted">{t.hint}</p>
    </div>
  )
}
