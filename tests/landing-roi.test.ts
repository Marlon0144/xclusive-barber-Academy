import { describe, expect, it } from 'vitest'
import { ROI_CONFIG, calculateRoi, formatAud } from '@/lib/landing/roi'

describe('ROI calculator — funciones puras (REQ-FUNC-002)', () => {
  it('calcula ingreso semanal y anual sin redondeo intermedio', () => {
    expect(
      calculateRoi({ cutsPerDay: 6, daysPerWeek: 5, pricePerCutAUD: 45 }),
    ).toEqual({
      weeklyIncomeAUD: 1350,
      annualIncomeAUD: 70200,
      paybackWeeks: null,
    })
  })

  it('redondea la recuperación hacia arriba (semanas completas)', () => {
    expect(
      calculateRoi({
        cutsPerDay: 6,
        daysPerWeek: 5,
        pricePerCutAUD: 45,
        courseInvestmentAUD: 4000,
      }).paybackWeeks,
    ).toBe(3) // 4000 / 1350 = 2.96…
  })

  it('devuelve null si no hay inversión configurada o el ingreso es 0', () => {
    expect(
      calculateRoi({
        cutsPerDay: 6,
        daysPerWeek: 5,
        pricePerCutAUD: 45,
        courseInvestmentAUD: 0,
      }).paybackWeeks,
    ).toBeNull()

    expect(
      calculateRoi({
        cutsPerDay: 0,
        daysPerWeek: 5,
        pricePerCutAUD: 45,
        courseInvestmentAUD: 4000,
      }).paybackWeeks,
    ).toBeNull()
  })

  it('los rangos del contrato son coherentes con los sliders', () => {
    expect(ROI_CONFIG.minCutsPerDay).toBe(3)
    expect(ROI_CONFIG.maxCutsPerDay).toBe(12)
    expect(ROI_CONFIG.minDaysPerWeek).toBe(3)
    expect(ROI_CONFIG.maxDaysPerWeek).toBe(6)
    expect(ROI_CONFIG.defaultPricePerCutAUD).toBe(45)
    expect(ROI_CONFIG.defaultPricePerCutAUD).toBeGreaterThanOrEqual(
      ROI_CONFIG.minPricePerCutAUD,
    )
    expect(ROI_CONFIG.defaultPricePerCutAUD).toBeLessThanOrEqual(
      ROI_CONFIG.maxPricePerCutAUD,
    )
  })

  it('formatea en AUD con separadores y código explícito', () => {
    expect(formatAud(70200, 'en')).toBe('AUD 70,200')
    expect(formatAud(1350, 'es')).toContain('AUD')
    expect(formatAud(1350, 'es')).toContain('1')
  })
})
