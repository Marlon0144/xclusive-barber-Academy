import type { CSSProperties } from 'react'
import { getServerDictionary } from '@/lib/i18n/server'
import { cyberButtonClass } from '@/lib/landing/ui'
import ApplicationCta from '@/components/landing/ApplicationCta'
import LiveStatusBadge from '@/components/landing/LiveStatusBadge'

/**
 * Hero Cyber-Editorial (SRS003 REQ-FUNC-001).
 *
 * RSC puro: el único JS es la hoja cliente de los CTAs. El fondo es 100% CSS
 * (grid blueprint + glow radial), sin assets ráster (REQ-PERF-002).
 */
export default async function HeroSection() {
  const t = (await getServerDictionary()).landing.cyber.hero
  const proofPoints = [t.proofOne, t.proofTwo, t.proofThree]

  // Entrada one-time del hero: stagger por bloque (solo `no-preference`). El
  // retraso se transporta por la custom property `--reveal-delay`.
  const revealStyle = (delayMs: number): CSSProperties => ({ '--reveal-delay': `${delayMs}ms` }) as CSSProperties

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-cyber-bg">
      <div aria-hidden className="cyber-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="cyber-glow pointer-events-none absolute -right-[22%] -top-48 h-[38rem] w-[38rem] rounded-full"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-between gap-12 px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:px-12">
        <div className="flex flex-col gap-8">
          <div className="cyber-enter" style={revealStyle(0)}>
            <LiveStatusBadge />
          </div>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-end lg:gap-12">
            <div className="cyber-enter" style={revealStyle(60)}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-cyber-muted">
                {t.eyebrow}
              </p>
              <h1 className="mt-6 text-[clamp(2.5rem,7.2vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-cyber-text">
                {t.titleTop}
                <br />
                <span className="text-cyber-accent">{t.titleAccent}</span>
                <br />
                {t.titleBottom}
              </h1>
            </div>

            <div
              className="cyber-enter flex flex-col gap-6 border-l border-cyber-border pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6"
              style={revealStyle(140)}
            >
              <p className="max-w-sm text-base leading-relaxed text-cyber-muted">{t.paragraph}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#programas" className={cyberButtonClass('primary')}>
                  {t.primaryCta}
                  <span
                    aria-hidden
                    className="transition-transform duration-[var(--dur-2)] ease-[var(--curva-estandar)] group-hover:translate-y-0.5 motion-reduce:translate-y-0"
                  >
                    ↓
                  </span>
                </a>
                <ApplicationCta variant="secondary">{t.secondaryCta}</ApplicationCta>
              </div>
            </div>
          </div>
        </div>

        <div
          className="cyber-enter grid gap-4 border-t border-cyber-border pt-7 sm:grid-cols-3 sm:gap-6"
          style={revealStyle(220)}
        >
          {proofPoints.map((point, index) => (
            <div key={point} className="flex items-baseline gap-3">
              <span aria-hidden className="font-mono text-[11px] tracking-[0.2em] text-cyber-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-sm leading-snug text-cyber-text">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
