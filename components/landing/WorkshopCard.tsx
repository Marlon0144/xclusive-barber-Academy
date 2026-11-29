'use client'

import { useState } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import { TrendingUp, ChevronDown, Check } from 'lucide-react'
import { bentoCardClass, bentoStaggerClass } from '@/lib/landing/ui'
import ApplicationCta from '@/components/landing/ApplicationCta'
import RevealIn from '@/components/landing/RevealIn'
import { cn } from '@/lib/utils'

/**
 * Tarjeta 5 del Bento: Barber Business Workshop interactivo (SRS004 REQ-FUNC-010,
 * req024). Extraída del wrapper estático de BentoGrid a un cliente component con
 * toggle de beneficios expandible y CTA contextual (secondary → primary en hover
 * de la tarjeta). Los bullets colapsan por defecto para que el CTA respire (H08).
 */
export default function WorkshopCard() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.workshop
  const [expanded, setExpanded] = useState(false)

  return (
    <RevealIn className={bentoStaggerClass(4)}>
      <div className={cn(bentoCardClass('business'), 'group')}>
        <span className="flex w-fit items-center gap-2 rounded-full border border-cyber-border bg-cyber-surface-elevated px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
          <TrendingUp aria-hidden className="h-4 w-4" strokeWidth={2} />
          {t.badge}
        </span>

        <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-cyber-text">
          {t.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-cyber-muted line-clamp-1">
          {t.shortDescription ?? t.description}
        </p>

        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="workshop-benefits"
          onClick={() => setExpanded((v) => !v)}
          className="mt-4 flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-cyber-border px-3 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-text transition-[color,border-color,background-color] duration-[var(--dur-2)] ease-[var(--curva-estandar)] hover:border-cyber-accent hover:text-cyber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-bg"
        >
          <span>{expanded ? t.toggleHide : t.toggleShow}</span>
          <ChevronDown
            aria-hidden
            className={cn(
              'h-4 w-4 transition-transform duration-[var(--dur-2)] ease-[var(--curva-estandar)] motion-reduce:transition-none',
              expanded && 'rotate-180',
            )}
            strokeWidth={2}
          />
        </button>

        {/* Panel expandible: transición de grid-rows + opacity, sin ocultar el DOM. */}
        <div
          id="workshop-benefits"
          className={cn(
            'grid transition-[grid-template-rows,opacity,visibility] duration-[var(--dur-3)] ease-[var(--curva-estandar)] motion-reduce:transition-none',
            expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible',
          )}
        >
          <ul className="overflow-hidden">
            <div className="space-y-2 pt-3">
              {t.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-sm text-cyber-text">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-cyber-accent" strokeWidth={2} />
                  {bullet}
                </li>
              ))}
            </div>
          </ul>
        </div>

        <div className="mt-auto pt-5">
          <ApplicationCta
            program="business"
            variant="secondary"
            className="w-full transition-[color,background-color,border-color] duration-[var(--dur-3)] ease-[var(--curva-estandar)] group-hover:border-cyber-accent group-hover:bg-cyber-accent group-hover:text-cyber-accent-contrast"
          >
            {t.cta}
          </ApplicationCta>
        </div>
      </div>
    </RevealIn>
  )
}