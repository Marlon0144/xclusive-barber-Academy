/**
 * Landing Cyber-Editorial — configuración editable (mock-first).
 *
 * SRS003 §5.E / REQ-FUNC-001: los datos "vivos" (cupos, % de cohorte) son
 * constantes de configuración en este incremento. Cuando exista la fuente real
 * en Supabase, este módulo es el único punto a cambiar.
 */

export const LANDING_CONFIG = {
  city: 'Melbourne',
  cohortCompletionPct: 85,
  availableSeats: 3,
} as const

/** `source` con el que el modal etiqueta el lead en `crm_leads`. */
export const APPLICATION_SOURCE = 'landing_application_modal' as const

/** Modalidades del Programa Profesional (el detalle textual vive en i18n). */
export const PROGRAM_MODALITIES = ['morning', 'evening'] as const
export type ProgramModality = (typeof PROGRAM_MODALITIES)[number]

export const MENTORING_SLOT_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri'] as const
export type MentoringSlotDay = (typeof MENTORING_SLOT_DAYS)[number]

export type MentoringSlot = {
  id: string
  day: MentoringSlotDay
  time: string
  state: 'available' | 'booked'
}

/**
 * Agenda simulada de la Mentoría Elite (PRD003 §3.4, tarjeta 2).
 * `state` es un string (no boolean) para que el diccionario tipado pueda
 * transportar el estado sin romper `DictionaryShape`.
 */
export const MENTORING_SLOTS: readonly MentoringSlot[] = [
  { id: 'mon-10', day: 'mon', time: '10:00', state: 'available' },
  { id: 'tue-16', day: 'tue', time: '16:00', state: 'booked' },
  { id: 'wed-11', day: 'wed', time: '11:00', state: 'available' },
  { id: 'thu-18', day: 'thu', time: '18:00', state: 'available' },
  { id: 'fri-09', day: 'fri', time: '09:00', state: 'booked' },
]
