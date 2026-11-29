import { getServerDictionary } from '@/lib/i18n/server'
import ApplicationCta from '@/components/landing/ApplicationCta'
import ProgramSelector from '@/components/landing/ProgramSelector'
import MentoringAgenda from '@/components/landing/MentoringAgenda'
import BeforeAfterSlider from '@/components/landing/BeforeAfterSlider'
import StarterQuiz from '@/components/landing/StarterQuiz'

/**
 * Bento Grid de programas y social proof (SRS003 REQ-FUNC-004).
 *
 * El wrapper es RSC; cada tarjeta interactiva es una isla cliente mínima.
 * Layout: una columna en móvil, bento 2/3 columnas desde `md` (F3/F5).
 */
export default async function BentoGrid() {
  const t = (await getServerDictionary()).landing.cyber.bento

  const card =
    'flex flex-col rounded-3xl border border-cyber-border bg-cyber-surface p-5 transition-[translate,border-color] duration-[var(--dur-2)] ease-[var(--curva-estandar)] motion-reduce:transition-none sm:p-6 hover:-translate-y-0.5 hover:border-cyber-border-strong motion-reduce:hover:translate-y-0'

  return (
    <section
      id="programas"
      className="cyber-anchor border-t border-cyber-border bg-cyber-bg py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cyber-accent">
          {t.eyebrow}
        </p>
        <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,4.4vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-cyber-text">
          {t.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-cyber-muted">{t.subtitle}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className={`${card} md:col-span-2`}>
            <ProgramSelector />
          </div>

          <div className={card}>
            <MentoringAgenda />
          </div>

          <div className={card}>
            <BeforeAfterSlider />
          </div>

          <div className={card}>
            <StarterQuiz />
          </div>

          <div className={card}>
            <span className="w-fit rounded-full border border-cyber-border bg-cyber-surface-elevated px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
              {t.workshop.badge}
            </span>

            <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-cyber-text">
              {t.workshop.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cyber-muted">
              {t.workshop.description}
            </p>

            <ul className="mt-4 space-y-2">
              {t.workshop.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-sm text-cyber-text">
                  <span aria-hidden className="text-cyber-accent">
                    —
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-5">
              <ApplicationCta program="business" variant="secondary" className="w-full">
                {t.workshop.cta}
              </ApplicationCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
