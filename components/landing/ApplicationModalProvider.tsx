'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CourseInterest } from '@/types/crm'
import ApplicationModal from '@/components/landing/ApplicationModal'

type ApplicationModalContextValue = {
  /** Abre el modal y, opcionalmente, preselecciona un programa. */
  open: (program?: CourseInterest) => void
  close: () => void
}

const ApplicationModalContext = createContext<ApplicationModalContextValue | null>(null)

export function useApplicationModal(): ApplicationModalContextValue {
  const context = useContext(ApplicationModalContext)
  if (!context) {
    throw new Error('useApplicationModal must be used within ApplicationModalProvider')
  }
  return context
}

/**
 * Único punto de conversión de la landing (SRS003 REQ-FUNC-006).
 *
 * El modal se monta solo cuando está abierto: al desmontarse se resetea el
 * `useActionState` y el formulario vuelve limpio en la siguiente apertura.
 */
export default function ApplicationModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [program, setProgram] = useState<CourseInterest | undefined>(undefined)

  const open = useCallback((nextProgram?: CourseInterest) => {
    setProgram(nextProgram)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo<ApplicationModalContextValue>(() => ({ open, close }), [open, close])

  return (
    <ApplicationModalContext.Provider value={value}>
      {children}
      {isOpen ? <ApplicationModal defaultProgram={program} onClose={close} /> : null}
    </ApplicationModalContext.Provider>
  )
}
