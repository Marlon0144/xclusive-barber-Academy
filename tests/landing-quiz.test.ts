import { describe, expect, it } from 'vitest'
import {
  STARTER_QUIZ_QUESTION_COUNT,
  evaluateStarterQuiz,
} from '@/lib/landing/quiz'

describe('Starter quiz — lógica determinista (REQ-FUNC-004)', () => {
  it('declara exactamente dos preguntas', () => {
    expect(STARTER_QUIZ_QUESTION_COUNT).toBe(2)
  })

  it('dos respuestas afirmativas → perfil listo', () => {
    expect(evaluateStarterQuiz([true, true])).toBe('ready')
  })

  it('una o cero respuestas afirmativas → seguir explorando', () => {
    expect(evaluateStarterQuiz([true, false])).toBe('explore')
    expect(evaluateStarterQuiz([false, false])).toBe('explore')
    expect(evaluateStarterQuiz([])).toBe('explore')
  })

  it('es idempotente y no muta la entrada', () => {
    const answers = [true, false] as const
    expect(evaluateStarterQuiz(answers)).toBe('explore')
    expect(answers).toEqual([true, false])
  })
})
