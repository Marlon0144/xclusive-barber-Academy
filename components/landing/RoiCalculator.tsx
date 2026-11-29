'use client'

import { useMemo, useState, type CSSProperties } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import { interpolate } from '@/lib/i18n/dictionaries'
import { ROI_CONFIG, calculateRoi, formatAud } from '@/lib/landing/roi'
import ApplicationCta from '@/components/landing/ApplicationCta'

type RangeFieldProps = {
  id: string
  label: string
  value: number
  valueText: string
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  /** Se dispara al soltar o al terminar de teclear: anuncio único, no por tick. */
  onCommit: () => void
}

function RangeField({
  id,
  label,
  value,
  valueText,
  min,
  max,
  step = 1,
  onChange,
  onCommit,
}: RangeFieldProps) {
  const progress = max === min ? 0 : ((value - min) / (max - min)) * 100

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-cyber-text">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums text-cyber-accent">
          {valueText}
        </output>
      </div>
      <input
        id={id}
        type="range"
        role="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
        onPointerUp={onCommit}
        onKeyUp={onCommit}
        onBlur={onCommit}
        style={{ '--range-progress': `${progress}%` } as CSSProperties}
        className="cyber-range mt-2 w-full"
      />
    </div>
  )
}

/**
 * Calculadora de ROI (SRS003 REQ-FUNC-002).
 *
 * Isla cliente mínima: tres sliders nativos, fórmulas puras de `lib/landing/roi`
 * y cero llamadas de red. Los montos se anuncian con `aria-live`.
 */
export default function RoiCalculator() {
  const { dictionary, language } = useLanguage()
  const t = dictionary.landing.cyber.roi

  const [cutsPerDay, setCutsPerDay] = useState<number>(ROI_CONFIG.defaultCutsPerDay)
  const [daysPerWeek, setDaysPerWeek] = useState<number>(ROI_CONFIG.defaultDaysPerWeek)
  const [pricePerCut, setPricePerCut] = useState<number>(ROI_CONFIG.defaultPricePerCutAUD)
  const [announcement, setAnnouncement] = useState('')

  const result = useMemo(
    () => calculateRoi({ cutsPerDay, daysPerWeek, pricePerCutAUD: pricePerCut }),
    [cutsPerDay, daysPerWeek, pricePerCut],
  )

  const paybackText =
    result.paybackWeeks === null
      ? t.paybackUnavailable
      : interpolate(t.paybackValue, { weeks: result.paybackWeeks })

  // Un solo anuncio al soltar el slider: nunca un `aria-live` por tick (A11).
  const commitAnnouncement = () => {
    setAnnouncement(
      `${t.weeklyLabel}: ${formatAud(result.weeklyIncomeAUD, language)}. ${t.annualLabel}: ${formatAud(result.annualIncomeAUD, language)}. ${t.paybackLabel}: ${paybackText}`,
    )
  }

  return (
    <section
      id="calculadora"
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

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="rounded-3xl border border-cyber-border bg-cyber-surface p-5 sm:p-8">
            <div className="space-y-7">
              <RangeField
                id="roi-cuts"
                label={t.cutsPerDay}
                value={cutsPerDay}
                valueText={`${cutsPerDay} ${t.cutsUnit}`}
                min={ROI_CONFIG.minCutsPerDay}
                max={ROI_CONFIG.maxCutsPerDay}
                onChange={setCutsPerDay}
                onCommit={commitAnnouncement}
              />
              <div className="h-px w-full bg-cyber-border" aria-hidden />
              <RangeField
                id="roi-days"
                label={t.daysPerWeek}
                value={daysPerWeek}
                valueText={`${daysPerWeek} ${t.daysUnit}`}
                min={ROI_CONFIG.minDaysPerWeek}
                max={ROI_CONFIG.maxDaysPerWeek}
                onChange={setDaysPerWeek}
                onCommit={commitAnnouncement}
              />
              <div className="h-px w-full bg-cyber-border" aria-hidden />
              <RangeField
                id="roi-price"
                label={t.pricePerCut}
                value={pricePerCut}
                valueText={formatAud(pricePerCut, language)}
                min={ROI_CONFIG.minPricePerCutAUD}
                max={ROI_CONFIG.maxPricePerCutAUD}
                onChange={setPricePerCut}
                onCommit={commitAnnouncement}
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-cyber-accent/30 bg-cyber-surface-elevated p-5 sm:p-8">
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyber-muted">
                  {t.weeklyLabel}
                </p>
                <p className="mt-2 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-cyber-text">
                  {formatAud(result.weeklyIncomeAUD, language)}
                </p>
              </div>

              <div className="grid gap-4 border-t border-cyber-border pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyber-muted">
                    {t.annualLabel}
                  </p>
                  <p className="mt-2 text-xl font-bold tabular-nums text-cyber-text">
                    {formatAud(result.annualIncomeAUD, language)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyber-muted">
                    {t.paybackLabel}
                  </p>
                  <p className="mt-2 text-xl font-bold tabular-nums text-cyber-accent">{paybackText}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <ApplicationCta variant="primary" className="w-full">
                {t.cta}
              </ApplicationCta>
              <p className="mt-4 text-[11px] leading-relaxed text-cyber-muted">{t.disclaimer}</p>
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </p>
      </div>
    </section>
  )
}
