import { getServerDictionary } from '@/lib/i18n/server'
import { cyberButtonClass } from '@/lib/landing/ui'
import ApplicationCta from '@/components/landing/ApplicationCta'

/** Cierre de la landing: un único siguiente paso, sin ruido (REQ-FUNC-006). */
export default async function FinalCtaCyber() {
  const t = (await getServerDictionary()).landing.cyber.finalCta

  return (
    <section className="relative isolate overflow-hidden border-t border-cyber-border bg-cyber-bg py-20 sm:py-28">
      <div
        aria-hidden
        className="cyber-glow pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cyber-accent">
          {t.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-cyber-text">
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cyber-muted">
          {t.subtitle}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ApplicationCta variant="primary">{t.cta}</ApplicationCta>
          <a href="#programas" className={cyberButtonClass('secondary')}>
            {t.secondary}
          </a>
        </div>
      </div>
    </section>
  )
}
