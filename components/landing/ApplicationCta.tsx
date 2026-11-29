'use client'

import type { ReactNode } from 'react'
import type { CourseInterest } from '@/types/crm'
import { cyberButtonClass, type CyberButtonVariant } from '@/lib/landing/ui'
import { useApplicationModal } from '@/components/landing/ApplicationModalProvider'

type ApplicationCtaProps = {
  children: ReactNode
  variant?: CyberButtonVariant
  program?: CourseInterest
  className?: string
}

/** CTA reutilizable que abre el modal desde cualquier sección (RSC-safe leaf). */
export default function ApplicationCta({
  children,
  variant = 'primary',
  program,
  className,
}: ApplicationCtaProps) {
  const { open } = useApplicationModal()

  return (
    <button
      type="button"
      onClick={() => open(program)}
      className={cyberButtonClass(variant, className)}
    >
      {children}
    </button>
  )
}
