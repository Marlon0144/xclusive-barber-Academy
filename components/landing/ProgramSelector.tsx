'use client'

import { useState } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import { PROGRAM_MODALITIES, type ProgramModality } from '@/lib/landing/config'
import ApplicationCta from '@/components/landing/ApplicationCta'
import { cn } from '@/lib/utils'

/**
 * Tarjeta 1 del Bento: Programa Profesional + selector de modalidad
 * (SRS003 REQ-FUNC-004). El detalle de horario viene de i18n.
 */
export default function ProgramSelector() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.program
  const modalities = dictionary.landing.cyber.bento.modalities
  const [modality, setModality] = useState<ProgramModality>('morning')
  const activeModality = modalities[modality]

  return (
    <div className="flex h-full flex-col">
      <span className="w-fit rounded-full border border-cyber-accent/40 bg-cyber-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-accent">
        {t.badge}
      </span>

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
          <dd className="mt-1 text-sm font-semibold text-cyber-accent">{t.practiceValue}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-muted">
            {t.theoryLabel}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-cyber-text">{t.theoryValue}</dd>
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
