import { getServerDictionary } from '@/lib/i18n/server'
import { interpolate } from '@/lib/i18n/dictionaries'
import { LANDING_CONFIG } from '@/lib/landing/config'

/**
 * Badge de estado vivo del Hero (SRS003 REQ-FUNC-001).
 * Los valores viven en `LANDING_CONFIG` (mock-first) y el texto en i18n.
 */
export default async function LiveStatusBadge() {
  const t = (await getServerDictionary()).landing.cyber.liveStatus

  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-cyber-border bg-cyber-surface/80 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-cyber-muted backdrop-blur">
      <span className="inline-flex items-center gap-2 text-cyber-accent">
        <span aria-hidden className="cyber-live-dot h-1.5 w-1.5 rounded-full bg-cyber-accent" />
        <span className="font-semibold tracking-[0.24em]">{t.live}</span>
      </span>
      <span aria-hidden className="hidden h-3 w-px bg-cyber-border-strong sm:block" />
      <span>{t.cohort}</span>
      <span aria-hidden className="h-3 w-px bg-cyber-border-strong" />
      <span className="text-cyber-text">
        {interpolate(t.completion, { pct: LANDING_CONFIG.cohortCompletionPct })}
      </span>
      <span aria-hidden className="h-3 w-px bg-cyber-border-strong" />
      <span className="text-cyber-text">
        {interpolate(t.seats, { n: LANDING_CONFIG.availableSeats })}
      </span>
    </div>
  )
}
