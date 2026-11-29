/**
 * Calculadora de ROI — funciones puras y configuración (SRS003 REQ-FUNC-002 §5.E).
 *
 * Sin estado, sin red y sin `Date`: el mismo input produce siempre el mismo
 * output, lo que la hace testeable de forma determinista.
 */

export const ROI_CONFIG = {
  minCutsPerDay: 3,
  maxCutsPerDay: 12,
  defaultCutsPerDay: 6,
  minDaysPerWeek: 3,
  maxDaysPerWeek: 6,
  defaultDaysPerWeek: 5,
  minPricePerCutAUD: 30,
  maxPricePerCutAUD: 80,
  defaultPricePerCutAUD: 45,
  /** [COMPLETAR: precio del curso — marketing]. En 0 la recuperación muestra "—". */
  courseInvestmentAUD: 0,
  weeksPerYear: 52,
} as const

export type RoiInput = {
  cutsPerDay: number
  daysPerWeek: number
  pricePerCutAUD: number
  courseInvestmentAUD?: number
}

export type RoiResult = {
  weeklyIncomeAUD: number
  annualIncomeAUD: number
  /** `null` cuando no hay inversión configurada o el ingreso semanal es 0. */
  paybackWeeks: number | null
}

export function calculateRoi(input: RoiInput): RoiResult {
  const weeklyIncomeAUD = input.cutsPerDay * input.daysPerWeek * input.pricePerCutAUD
  const annualIncomeAUD = weeklyIncomeAUD * ROI_CONFIG.weeksPerYear
  const investment = input.courseInvestmentAUD ?? ROI_CONFIG.courseInvestmentAUD

  const paybackWeeks =
    investment > 0 && weeklyIncomeAUD > 0 ? Math.ceil(investment / weeklyIncomeAUD) : null

  return { weeklyIncomeAUD, annualIncomeAUD, paybackWeeks }
}

/**
 * Formatea un monto en AUD con separadores del locale activo.
 * Se evita `style: 'currency'` porque algunos locales abrevian el código;
 * el símbolo "AUD" debe ser explícito (REQ-FUNC-002).
 */
export function formatAud(value: number, language: 'es' | 'en'): string {
  const locale = language === 'en' ? 'en-AU' : 'es-MX'
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(value)

  return `AUD ${formatted}`
}
