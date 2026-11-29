'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import { PROGRAM_MODALITIES, type ProgramModality } from '@/lib/landing/config'
import ApplicationCta from '@/components/landing/ApplicationCta'
import { cn } from '@/lib/utils'
import { GraduationCap, Monitor } from 'lucide-react'

/**
 * Contador animado con easing (req025). Se dispara al entrar al viewport y
 * respeta prefers-reduced-motion mostrando el valor final de inmediato.
 */
function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0

    // Reduced motion: pintar el valor final en el primer frame (no sincrónico).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      raf = requestAnimationFrame(() => setDisplay(value))
      return () => cancelAnimationFrame(raf)
    }

    const duration = 600
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
          setDisplay(Math.round(eased * value))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <span ref={ref} className="inline-block min-w-[2ch] tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

/**
 * Tarjeta 1 del Bento: Programa Profesional + selector de modalidad
 * (SRS004 REQ-FUNC-007, req021). El detalle de horario viene de i18n.
 */
export default function ProgramSelector() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.program
  const modalities = dictionary.landing.cyber.bento.modalities
  const [modality, setModality] = useState<ProgramModality>('morning')
  const activeModality = modalities[modality]

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex w-fit items-center gap-1.5 rounded-full border border-cyber-accent/40 bg-cyber-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-accent">
          <GraduationCap aria-hidden className="h-4 w-4" strokeWidth={2} />
          {t.badge}
        </span>
        <span className="flex w-fit items-center gap-1.5 rounded-full border border-cyber-border bg-cyber-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
          <Monitor aria-hidden className="h-4 w-4" strokeWidth={2} />
          {t.formatBadge}
        </span>
      </div>

      <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-cyber-text sm:text-3xl">
        {t.title}
      </h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-cyber-muted">{t.description}</p>

      <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-cyber-border py-4">
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-muted">
            {t.durationLabel}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-cyber-text">{t.durationValue}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-muted">
            {t.practiceLabel}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-cyber-accent">
            <CountUp value={80} suffix="%" />
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-muted">
            {t.theoryLabel}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-cyber-text">
            <CountUp value={20} suffix="%" />
          </dd>
        </div>
      </dl>

      <div className="mt-auto pt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
          {t.modalityLabel}
        </p>
        <div role="group" aria-label={t.modalityLabel} className="mt-2 grid grid-cols-2 gap-2">
          {PROGRAM_MODALITIES.map((option) => {
            const selected = option === modality
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setModality(option)}
                className={cn(
                  'min-h-11 rounded-full border px-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-[color,border-color,background-color,scale] duration-[var(--dur-2)] ease-[var(--curva-estandar)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
                  selected
                    ? 'border-cyber-accent bg-cyber-accent/10 text-cyber-accent'
                    : 'border-cyber-border text-cyber-muted hover:border-cyber-border-strong hover:text-cyber-text',
                )}
              >
                {modalities[option].label}
              </button>
            )
          })}
        </div>
        <div className="mt-3" aria-live="polite">
          <p key={modality} className="cyber-panel-in text-sm text-cyber-muted">
            {activeModality.detail}
          </p>
        </div>

        <ApplicationCta program="profesional" className="mt-5 w-full">
          {t.cta}
        </ApplicationCta>
      </div>
    </div>
  )
}
