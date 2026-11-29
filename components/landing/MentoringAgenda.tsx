'use client'

import { useLanguage } from '@/components/i18n/LanguageProvider'
import { MENTORING_SLOTS } from '@/lib/landing/config'
import ApplicationCta from '@/components/landing/ApplicationCta'
import { useApplicationModal } from '@/components/landing/ApplicationModalProvider'
import { cn } from '@/lib/utils'
import { User } from 'lucide-react'

/**
 * Tarjeta 2 del Bento: agenda simulada de la Mentoría Elite
 * (SRS004 REQ-FUNC-009, req023). Los estados se comunican con texto, no solo color.
 */
export default function MentoringAgenda() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.mentoring
  const { open } = useApplicationModal()

  return (
    <div className="flex h-full flex-col">
      <span className="flex w-fit items-center gap-1.5 rounded-full border border-cyber-border bg-cyber-surface-elevated px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
        <User aria-hidden className="h-4 w-4" strokeWidth={2} />
        {t.badge}
      </span>

      <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-cyber-text">{t.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cyber-muted">{t.description}</p>

      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
        {t.agendaLabel}
      </p>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {MENTORING_SLOTS.map((slot) => {
          const available = slot.state === 'available'
          return (
            <li key={slot.id}>
              <button
                type="button"
                disabled={!available}
                onClick={() => open('elite')}
                aria-label={`${t.days[slot.day]} ${slot.time} · ${available ? t.available : t.booked}`}
                className={cn(
                  'flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border px-3 text-left transition-[color,border-color,background-color,scale] duration-[var(--dur-2)] ease-[var(--curva-estandar)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-surface',
                  available
                    ? 'border-cyber-border text-cyber-text hover:scale-[1.03] hover:border-cyber-accent hover:text-cyber-accent active:scale-[0.98]'
                    : 'cursor-not-allowed border-cyber-border/60 text-cyber-muted/70',
                )}
              >
                <span className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[10px] tracking-[0.08em]">{t.days[slot.day]}</span>
                  <span className="text-sm font-semibold">{slot.time}</span>
                </span>
                <span
                  className={cn(
                    'text-[11px] font-semibold uppercase tracking-[0.14em]',
                    available ? 'text-cyber-accent' : 'text-cyber-muted/60',
                  )}
                >
                  {available ? t.available : t.booked}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-auto pt-5">
        <ApplicationCta program="elite" variant="secondary" className="w-full">
          {t.cta}
        </ApplicationCta>
      </div>
    </div>
  )
}
