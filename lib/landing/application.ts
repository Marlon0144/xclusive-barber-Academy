/**
 * Contrato de validación del Modal de Aplicación Directa
 * (SRS003 REQ-FUNC-006 / REQ-SEC-001, §5.C/§5.D).
 *
 * Vive fuera de `app/landing/actions.ts` para poder testearlo sin cargar
 * `next/headers` ni el runtime de Server Actions.
 */

import { z } from 'zod'
import type { CourseInterest, ExperienceLevel } from '@/types/crm'

export const COURSE_INTERESTS = [
  'starter',
  'profesional',
  'elite',
  'business',
] as const satisfies readonly CourseInterest[]

export const EXPERIENCE_LEVELS = ['none', 'some'] as const satisfies readonly ExperienceLevel[]

export type ApplicationMessages = {
  invalidName: string
  invalidPhone: string
  invalidProgram: string
  invalidExperience: string
  invalidData: string
}

export function createApplicationSchema(messages: ApplicationMessages) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, messages.invalidName)
      .max(120, messages.invalidName),
    phone: z
      .string()
      .trim()
      .min(8, messages.invalidPhone)
      .max(25, messages.invalidPhone),
    program: z.enum(COURSE_INTERESTS, { error: messages.invalidProgram }),
    experience: z.enum(EXPERIENCE_LEVELS, { error: messages.invalidExperience }),
    /** Honeypot: debe llegar vacío. */
    company: z.string().optional(),
  })
}

export type ApplicationInput = z.infer<ReturnType<typeof createApplicationSchema>>
