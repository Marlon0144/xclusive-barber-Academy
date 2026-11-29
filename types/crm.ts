export type FinancialPreparedness = 'yes' | 'payment_plan' | 'not_yet'
export type CareerStartWindow = 'immediately' | 'within_3_months' | 'within_6_months' | 'just_researching'
export type IncomeGoal = '50k_70k' | '70k_100k' | '100k_plus' | 'own_shop'
export type LongTermAmbition =
  | 'senior_barber'
  | 'open_shop'
  | 'personal_brand'
  | 'educator'
  | 'not_sure'
export type DiscoverySource = 'yes' | 'no'
export type CallWillingness = 'yes' | 'maybe' | 'no'

/**
 * Estado de un lead (REQ-DATA-002 — refleja el ENUM nativo `lead_status_type`
 * creado en la migración 20261128_req_data_002_enums.sql).
 * Valores usados por app/dashboard/admin/leads (page + actions).
 */
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'lost' | 'converted'

export type LeadAnswers = {
  citySuburb: string
  hasCutHairBefore: DiscoverySource
  mainGoal: string
  consideredOtherPrograms: DiscoverySource
  seriousness: number
  incomeGoal: IncomeGoal
  followsBarberPages: DiscoverySource
  financialPreparedness: FinancialPreparedness
  careerStartWindow: CareerStartWindow
  longTermAmbition: LongTermAmbition
  callWillingness: CallWillingness
}

export type LeadScoringResult = {
  score: number
  rationale: string[]
}

export type PhoneLeadCapturePayload = {
  phone: string
  source: 'landing_phone_capture'
}

/* ──────────────────────────────────────────────────────────────
   Landing Cyber-Editorial — Modal de Aplicación Directa
   (SRS003 REQ-FUNC-006 / REQ-SEC-001, contrato §5.C/5.D)
   ────────────────────────────────────────────────────────────── */

/** Programas ofrecidos por el modal. Coinciden con los `id` de `landing.pricing.plans`
 *  y con los valores que `/aplicar` ya escribe en `crm_lead_answers`. */
export type CourseInterest = 'starter' | 'profesional' | 'elite' | 'business'

/** Niveles del modal. Reusan la taxonomía existente (`none|some`) del formulario `/aplicar`. */
export type ExperienceLevel = 'none' | 'some'

export type CaptureApplicationLeadState = {
  error?: string | null
  success?: boolean
  /** Teléfono normalizado: el cliente lo usa para setear `tracked_lead_phone`. */
  phone?: string | null
  /** Id del lead persistido (analytics / conversión). */
  leadId?: string | null
}
