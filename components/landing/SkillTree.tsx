'use client'

import { useState, type KeyboardEvent } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import SafeImage from '@/components/landing/SafeImage'
import { useTabIndicator } from '@/components/landing/useTabIndicator'
import { cn } from '@/lib/utils'

/**
 * Skill Tree (SRS003 REQ-FUNC-003).
 *
 * Cuatro columnas como `tablist` accesible: flechas, Home y End mueven el foco;
 * en móvil la fila de tabs hace scroll dentro de su propio contenedor.
 */
export default function SkillTree() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.skillTree
  const columns = t.columns
  const [active, setActive] = useState(0)
  const { listRef, indicator } = useTabIndicator()

  const activeColumn = columns[active] ?? columns[0]
  if (!activeColumn) return null

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = columns.length - 1
    let next = index

    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return

    event.preventDefault()
    setActive(next)
    const target = columns[next]
    if (target) document.getElementById(`skill-tab-${target.id}`)?.focus()
  }

  return (
    <section
      id="metodo"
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

        <div
          ref={listRef}
          role="tablist"
          aria-label={t.tabsAria}
          className="cyber-scroll-x relative -mx-5 mt-9 flex gap-2 px-5 pb-1 sm:mx-0 sm:px-0"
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
          {columns.map((column, index) => {
            const selected = index === active
            return (
              <button
                key={column.id}
                id={`skill-tab-${column.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`skill-panel-${column.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  'relative z-10 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
                  selected
                    ? indicator
                      ? 'border-transparent bg-transparent text-cyber-accent'
                      : 'border-cyber-accent bg-cyber-accent/10 text-cyber-accent'
                    : 'border-cyber-border text-cyber-muted hover:border-cyber-border-strong hover:text-cyber-text',
                )}
              >
                <span aria-hidden className="font-mono text-[10px]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {column.title}
              </button>
            )
          })}
        </div>

        <div
          key={activeColumn.id}
          role="tabpanel"
          id={`skill-panel-${activeColumn.id}`}
          aria-labelledby={`skill-tab-${activeColumn.id}`}
          tabIndex={0}
          className="cyber-panel-in mt-6 grid gap-6 rounded-3xl border border-cyber-border bg-cyber-bg p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:items-stretch"
        >
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyber-muted">
                {t.levelLabel}
              </span>
              <span className="rounded-full border border-cyber-accent/40 bg-cyber-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-accent">
                {activeColumn.level}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-cyber-text sm:text-3xl">
              {activeColumn.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-cyber-muted">
              {activeColumn.summary}
            </p>

            <ul className="mt-6 divide-y divide-cyber-border border-y border-cyber-border">
              {activeColumn.items.map((item, index) => (
                <li key={item} className="flex items-baseline gap-4 py-3">
                  <span aria-hidden className="font-mono text-[11px] text-cyber-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-cyber-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-64 overflow-hidden rounded-2xl border border-cyber-border bg-cyber-surface-elevated">
            <SafeImage
              src="/newassets/landing/skill-macro-razor.webp"
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover grayscale"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-cyber-bg/25 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
