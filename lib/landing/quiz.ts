/**
 * Quiz "¿La barbería es para ti?" — lógica pura (SRS003 REQ-FUNC-004).
 *
 * Dos preguntas de sí/no. El resultado es determinista y se calcula en cliente,
 * sin enviar respuestas al servidor.
 */

export const STARTER_QUIZ_QUESTION_COUNT = 2

export type StarterQuizResult = 'ready' | 'explore'

/**
 * Con las dos respuestas afirmativas el perfil encaja con el programa;
 * cualquier otra combinación invita a empezar por la Experiencia Starter.
 */
export function evaluateStarterQuiz(answers: readonly boolean[]): StarterQuizResult {
  const yesCount = answers.filter(Boolean).length
  return yesCount >= STARTER_QUIZ_QUESTION_COUNT ? 'ready' : 'explore'
}
