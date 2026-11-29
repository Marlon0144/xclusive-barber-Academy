'use client'

import { useState } from 'react'
import { useLanguage } from '@/components/i18n/LanguageProvider'
import { interpolate } from '@/lib/i18n/dictionaries'
import {
  STARTER_QUIZ_QUESTION_COUNT,
  evaluateStarterQuiz,
} from '@/lib/landing/quiz'
import { cyberButtonClass } from '@/lib/landing/ui'
import ApplicationCta from '@/components/landing/ApplicationCta'
import { HelpCircle } from 'lucide-react'

/**
 * Tarjeta 4 del Bento: quiz determinista de 2 preguntas (SRS003 REQ-FUNC-004).
 * El resultado se calcula en cliente y se anuncia con `aria-live`.
 */
export default function StarterQuiz() {
  const { dictionary } = useLanguage()
  const t = dictionary.landing.cyber.bento.quiz
  const [answers, setAnswers] = useState<boolean[]>([])

  const isComplete = answers.length >= STARTER_QUIZ_QUESTION_COUNT
  const question = t.questions[answers.length]
  const result = isComplete ? evaluateStarterQuiz(answers) : null
  const isReady = result === 'ready'

  const answer = (value: boolean) => {
    setAnswers((previous) => [...previous, value].slice(0, STARTER_QUIZ_QUESTION_COUNT))
  }

  return (
    <div className="flex h-full flex-col">
      <span className="flex w-fit items-center gap-1.5 rounded-full border border-cyber-border bg-cyber-surface-elevated px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-muted">
        <HelpCircle aria-hidden className="h-4 w-4" strokeWidth={2} />
        {t.badge}
      </span>

      <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-cyber-text">{t.title}</h3>

      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-cyber-border" aria-hidden>
        <div
          className="h-full w-full origin-left rounded-full bg-cyber-accent transition-transform duration-[var(--dur-3)] ease-[var(--curva-estandar)]"
          style={{
            transform: `scaleX(${Math.min(answers.length, STARTER_QUIZ_QUESTION_COUNT) / STARTER_QUIZ_QUESTION_COUNT})`,
          }}
        />
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-5 flex flex-1 flex-col">
        {!isComplete && question ? (
          <div key={answers.length} className="cyber-panel-in flex flex-1 flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-muted">
              {interpolate(t.questionLabel, {
                current: answers.length + 1,
                total: STARTER_QUIZ_QUESTION_COUNT,
              })}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cyber-text">{question.text}</p>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
              <button
                type="button"
                onClick={() => answer(true)}
                className={cyberButtonClass('primary', 'w-full px-3')}
              >
                {t.yes}
              </button>
              <button
                type="button"
                onClick={() => answer(false)}
                className={cyberButtonClass('secondary', 'w-full px-3')}
              >
                {t.no}
              </button>
            </div>
          </div>
        ) : null}

        {isComplete ? (
          <div className="cyber-result-in flex flex-1 flex-col">
            <p className="text-sm font-semibold text-cyber-accent">
              {isReady ? t.readyTitle : t.exploreTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cyber-muted">
              {isReady ? t.readyBody : t.exploreBody}
            </p>

            <div className="mt-auto space-y-2 pt-5">
              <ApplicationCta
                program={isReady ? 'profesional' : 'starter'}
                className="w-full"
              >
                {t.cta}
              </ApplicationCta>
              <button
                type="button"
                onClick={() => setAnswers([])}
                className={cyberButtonClass('ghost', 'w-full')}
              >
                {t.restart}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
