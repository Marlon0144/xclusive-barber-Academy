'use client'

import { useActionState, useEffect, useId, useRef, type MouseEvent } from 'react'
import { useFormStatus } from 'react-dom'
import { captureApplicationLead } from '@/app/landing/actions'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import { AttributionFields } from '@/components/analytics/AttributionFields'
import { cyberButtonClass } from '@/lib/landing/ui'
import { track } from '@/lib/analytics/track'
import { gtagEvent } from '@/lib/analytics/gtag'
import type { CaptureApplicationLeadState, CourseInterest } from '@/types/crm'

const initialState: CaptureApplicationLeadState = {
  error: null,
  success: false,
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

type ApplicationModalProps = {
  onClose: () => void
  defaultProgram?: CourseInterest
}

const PROGRAM_OPTIONS: readonly CourseInterest[] = [
  'starter',
  'profesional',
  'elite',
  'business',
]

const EXPERIENCE_OPTIONS = ['none', 'some'] as const

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending} className={cyberButtonClass('primary', 'w-full')}>
      {pending ? pendingLabel : label}
    </button>
  )
}

/**
 * Modal de Aplicación Directa (SRS003 REQ-FUNC-006 / REQ-SEC-001).
 *
 * - `role="dialog"` + `aria-modal`, foco atrapado y cierre con Escape.
 * - Teléfono con `type="tel"`, `inputMode` y `autoComplete` (N2).
 * - Inputs a 16px para evitar el zoom automático de iOS (F6).
 */
export default function ApplicationModal({ onClose, defaultProgram }: ApplicationModalProps) {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.modal
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [state, formAction] = useActionState(captureApplicationLead, initialState)

  // Foco inicial + trampa de foco + Escape + bloqueo de scroll del body.
  useEffect(() => {
    const node = dialogRef.current
    if (!node) return

    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    node.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusables = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0,
      )

      if (focusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  // Éxito: cookie de tracking (mismo contrato que PhoneLeadCaptureForm) + eventos.
  useEffect(() => {
    if (!state.success) return

    if (state.phone) {
      const maxAge = 60 * 60 * 24 * 30
      const secure = window.location.protocol === 'https:'
      document.cookie = `tracked_lead_phone=${encodeURIComponent(state.phone)}; path=/; max-age=${maxAge}; samesite=lax${secure ? '; secure' : ''}`
    }

    track('application_submit', { source: 'landing_modal' })
    gtagEvent('academy_apply_submit', { form: 'landing_modal' })
  }, [state.success, state.phone])

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div
      className="cyber-overlay-enter fixed inset-0 z-[80] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={handleBackdropMouseDown}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="cyber-modal-enter relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-cyber-border bg-cyber-surface p-5 shadow-2xl outline-none sm:rounded-3xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-cyber-muted transition-colors hover:text-cyber-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent"
        >
          <span aria-hidden className="text-2xl leading-none">
            ×
          </span>
        </button>

        {state.success ? (
          <div className="py-6 text-center">
            <span
              aria-hidden
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-cyber-accent/40 bg-cyber-accent/10 text-2xl text-cyber-accent"
            >
              ✓
            </span>
            <h2 id={titleId} className="mt-6 text-2xl font-extrabold tracking-[-0.02em] text-cyber-text">
              {t.successTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cyber-muted">
              {t.successBody}
            </p>
            <button
              type="button"
              onClick={onClose}
              className={cyberButtonClass('secondary', 'mt-8 w-full')}
            >
              {t.successClose}
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyber-accent">
              {t.eyebrow}
            </p>
            <h2
              id={titleId}
              className="mt-3 pr-10 text-2xl font-extrabold tracking-[-0.02em] text-cyber-text sm:text-3xl"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cyber-muted">{t.subtitle}</p>

            <form action={formAction} className="mt-6 space-y-5">
              <AttributionFields />

              <div>
                <label htmlFor="application-name" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-muted">
                  {t.nameLabel}
                </label>
                <input
                  id="application-name"
                  name="fullName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  placeholder={t.namePlaceholder}
                  className="mt-2 h-12 w-full rounded-xl border border-cyber-border bg-cyber-bg px-4 text-base text-cyber-text placeholder:text-cyber-muted/60 focus-visible:border-cyber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent/40"
                />
              </div>

              <div>
                <label htmlFor="application-phone" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-muted">
                  {t.phoneLabel}
                </label>
                <input
                  id="application-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  minLength={8}
                  maxLength={25}
                  placeholder={t.phonePlaceholder}
                  className="mt-2 h-12 w-full rounded-xl border border-cyber-border bg-cyber-bg px-4 text-base text-cyber-text placeholder:text-cyber-muted/60 focus-visible:border-cyber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent/40"
                />
              </div>

              <div>
                <label htmlFor="application-program" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-muted">
                  {t.programLabel}
                </label>
                <select
                  id="application-program"
                  name="program"
                  required
                  defaultValue={defaultProgram ?? ''}
                  className="mt-2 h-12 w-full rounded-xl border border-cyber-border bg-cyber-bg px-4 text-base text-cyber-text focus-visible:border-cyber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent/40 [&>option]:bg-cyber-bg"
                >
                  <option value="" disabled>
                    {t.programPlaceholder}
                  </option>
                  {PROGRAM_OPTIONS.map((program) => (
                    <option key={program} value={program}>
                      {t.programOptions[program]}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyber-muted">
                  {t.experienceLabel}
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {EXPERIENCE_OPTIONS.map((experience) => (
                    <label
                      key={experience}
                      className="flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-cyber-border px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyber-muted transition-colors has-[:checked]:border-cyber-accent has-[:checked]:bg-cyber-accent/10 has-[:checked]:text-cyber-accent has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyber-accent has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-cyber-surface"
                    >
                      <input
                        type="radio"
                        name="experience"
                        value={experience}
                        required
                        className="sr-only"
                      />
                      {t.experienceOptions[experience]}
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Honeypot anti-spam */}
              <input
                name="company"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                aria-hidden
                className="hidden"
              />

              {state.error ? (
                <p role="alert" className="text-sm text-red-400">
                  {state.error}
                </p>
              ) : null}

              <SubmitButton label={t.submit} pendingLabel={t.pending} />

              <p className="text-center text-[11px] leading-relaxed text-cyber-muted">
                {t.privacy}
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
