import { getServerDictionary } from '@/lib/i18n/server'
import ProgramSelector from '@/components/landing/ProgramSelector'
import MentoringAgenda from '@/components/landing/MentoringAgenda'
import BeforeAfterSlider from '@/components/landing/BeforeAfterSlider'
import StarterQuiz from '@/components/landing/StarterQuiz'
import WorkshopCard from '@/components/landing/WorkshopCard'
import RevealIn from '@/components/landing/RevealIn'
import { bentoCardClass, bentoStaggerClass } from '@/lib/landing/ui'
import { cn } from '@/lib/utils'

/**
 * Bento Grid de programas y social proof (SRS004, REQ-FUNC-007/009).
 *
 * El wrapper es RSC; cada tarjeta interactiva es una isla cliente mínima.
 * Layout editorial con jerarquía (req021):
 *   - mobile/tablet: 1 columna (todas las tarjetas full-width apiladas).
 *   - desktop (lg): grid de 6 columnas →
 *       Programa hero 4/6 · Before/After 4/6 + Quiz 2/6 · Mentoring 3/6 + Workshop 3/6.
 * Motion staggered por scroll (req022) + diferenciación visual (req023) vía
 * `bentoCardClass(variant)` y `bentoStaggerClass(index)`.
 */
export default async function BentoGrid() {
  const t = (await getServerDictionary()).landing.cyber.bento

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

        <div className="mt-10 grid gap-3 lg:grid-cols-6">
          {/* Fila 1 — Hero: Programa Profesional (2/3 en desktop). */}
          <RevealIn className={cn(bentoStaggerClass(0), 'lg:col-span-4')}>
            <div className={bentoCardClass('hero', 'h-full')}>
              <div
                aria-hidden
                className="cyber-grid pointer-events-none absolute inset-0 opacity-30"
              />
              <div className="relative flex h-full flex-col">
                <ProgramSelector />
              </div>
            </div>
          </RevealIn>

          {/* Fila 2 — Prueba social + engagement. */}
          <RevealIn className={cn(bentoStaggerClass(1), 'lg:col-span-4')}>
            <div className={bentoCardClass('visual', 'h-full')}>
              <BeforeAfterSlider />
            </div>
          </RevealIn>

          <RevealIn className={cn(bentoStaggerClass(2), 'lg:col-span-2')}>
            <div className={bentoCardClass('interactive', 'h-full')}>
              <StarterQuiz />
            </div>
          </RevealIn>

          {/* Fila 3 — Rutas avanzadas. */}
          <RevealIn className={cn(bentoStaggerClass(3), 'lg:col-span-3')}>
            <div className={bentoCardClass('secondary', 'h-full')}>
              <MentoringAgenda />
            </div>
          </RevealIn>

          <div className="lg:col-span-3">
            <WorkshopCard />
          </div>
        </div>
      </div>
    </section>
  )
}