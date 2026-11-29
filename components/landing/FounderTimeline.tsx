'use client'

import { useState, type KeyboardEvent } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import SafeImage from '@/components/landing/SafeImage'
import { useTabIndicator } from '@/components/landing/useTabIndicator'
import { cn } from '@/lib/utils'

/**
 * Timeline "The Melbourne Blueprint" (SRS003 REQ-FUNC-005).
 *
 * Tres fases navegables por tabs; en móvil la fila hace scroll dentro de su
 * contenedor y las flechas permiten avanzar sin gesto.
 */
export default function FounderTimeline() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.timeline
  const phases = t.phases
  const [active, setActive] = useState(0)
  const { listRef, indicator } = useTabIndicator()

  const activePhase = phases[active] ?? phases[0]
  if (!activePhase) return null

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = phases.length - 1
    let next = index

    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return

    event.preventDefault()
    setActive(next)
    const target = phases[next]
    if (target) document.getElementById(`timeline-tab-${target.id}`)?.focus()
  }

  const goTo = (offset: number) => {
    setActive((current) => (current + offset + phases.length) % phases.length)
  }

  return (
    <section
      id="historia"
      className="cyber-anchor border-t border-cyber-border bg-cyber-surface py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span aria-hidden className="h-px w-10 bg-cyber-accent" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cyber-muted">
            {t.eyebrow}
          </p>
        </div>
        <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,4.4vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-cyber-text">
          {t.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-cyber-muted">{t.subtitle}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative min-h-72 overflow-hidden rounded-3xl border border-cyber-border bg-cyber-surface-elevated lg:min-h-full">
            <SafeImage
              src="/newassets/landing/founder-julian.webp"
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover grayscale"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent"
            />
          </div>

          <div className="flex flex-col">
            <div
              ref={listRef}
              role="tablist"
              aria-label={t.title}
              className="cyber-scroll-x relative flex gap-2 pb-1"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-11 w-[100px] origin-left rounded-full border border-cyber-accent/40 bg-cyber-accent/10 transition-[transform,opacity] duration-[var(--dur-3)] ease-[var(--curva-estandar)] motion-reduce:transition-none"
                style={{
                  transform: indicator
                    ? `translateX(${indicator.left}px) scaleX(${indicator.width / 100})`
                    : 'translateX(0) scaleX(0)',
                  opacity: indicator ? 1 : 0,
                }}
              />
              {phases.map((phase, index) => {
                const selected = index === active
                return (
                  <button
                    key={phase.id}
                    id={`timeline-tab-${phase.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`timeline-panel-${phase.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={cn(
                      'relative z-10 inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
                      selected
                        ? indicator
                          ? 'border-transparent bg-transparent text-cyber-accent'
                          : 'border-cyber-accent bg-cyber-accent/10 text-cyber-accent'
                        : 'border-cyber-border text-cyber-muted hover:border-cyber-border-strong hover:text-cyber-text',
                    )}
                  >
                    {phase.kicker}
                  </button>
                )
              })}
            </div>

            <div
              key={activePhase.id}
              role="tabpanel"
              id={`timeline-panel-${activePhase.id}`}
              aria-labelledby={`timeline-tab-${activePhase.id}`}
              tabIndex={0}
              className="cyber-panel-in mt-4 flex-1 rounded-3xl border border-cyber-border bg-cyber-bg p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent sm:p-7"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyber-accent">
                {activePhase.kicker}
              </p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-cyber-text">
                {activePhase.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cyber-muted">{activePhase.body}</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goTo(-1)}
                aria-label={t.prev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyber-border text-cyber-muted transition-colors hover:border-cyber-accent hover:text-cyber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent"
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                aria-label={t.next}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyber-border text-cyber-muted transition-colors hover:border-cyber-accent hover:text-cyber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent"
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
