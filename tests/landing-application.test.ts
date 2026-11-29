import { describe, expect, it } from 'vitest'
import {
  COURSE_INTERESTS,
  EXPERIENCE_LEVELS,
  createApplicationSchema,
} from '@/lib/landing/application'

const messages = {
  invalidName: 'invalid-name',
  invalidPhone: 'invalid-phone',
  invalidProgram: 'invalid-program',
  invalidExperience: 'invalid-experience',
  invalidData: 'invalid-data',
}

const schema = createApplicationSchema(messages)

const validPayload = {
  fullName: '  Julian Giraldo  ',
  phone: '+61 400 123 456',
  program: 'profesional',
  experience: 'none',
  company: '',
}

describe('Modal de aplicación — contrato Zod (REQ-FUNC-006 / REQ-SEC-001)', () => {
  it('acepta el payload mínimo y recorta el nombre', () => {
    const parsed = schema.safeParse(validPayload)
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.fullName).toBe('Julian Giraldo')
      expect(parsed.data.program).toBe('profesional')
      expect(parsed.data.experience).toBe('none')
    }
  })

  it('acepta los cuatro programas y los dos niveles', () => {
    for (const program of COURSE_INTERESTS) {
      for (const experience of EXPERIENCE_LEVELS) {
        expect(schema.safeParse({ ...validPayload, program, experience }).success).toBe(true)
      }
    }
  })

  it('rechaza nombre demasiado corto', () => {
    const parsed = schema.safeParse({ ...validPayload, fullName: 'J' })
    expect(parsed.success).toBe(false)
    if (!parsed.success) expect(parsed.error.issues[0]?.message).toBe(messages.invalidName)
  })

  it('rechaza teléfonos fuera de rango', () => {
    const short = schema.safeParse({ ...validPayload, phone: '1234567' })
    const long = schema.safeParse({ ...validPayload, phone: '1'.repeat(26) })

    expect(short.success).toBe(false)
    expect(long.success).toBe(false)
    if (!short.success) expect(short.error.issues[0]?.message).toBe(messages.invalidPhone)
    if (!long.success) expect(long.error.issues[0]?.message).toBe(messages.invalidPhone)
  })

  it('rechaza programa o nivel fuera del enum', () => {
    const program = schema.safeParse({ ...validPayload, program: 'unknown' })
    const experience = schema.safeParse({ ...validPayload, experience: 'expert' })

    expect(program.success).toBe(false)
    expect(experience.success).toBe(false)
    if (!program.success) expect(program.error.issues[0]?.message).toBe(messages.invalidProgram)
    if (!experience.success) {
      expect(experience.error.issues[0]?.message).toBe(messages.invalidExperience)
    }
  })

  it('el honeypot es opcional (el Server Action decide si es spam)', () => {
    expect(schema.safeParse({ ...validPayload, company: undefined }).success).toBe(true)
    expect(schema.safeParse({ ...validPayload, company: 'bot-filled' }).success).toBe(true)
  })
})
