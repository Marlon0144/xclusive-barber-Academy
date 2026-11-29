'use client'

import Image, { type ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type SafeImageProps = Omit<ImageProps, 'onError'> & {
  fallbackClassName?: string
}

/**
 * `next/image` con degradación graceful (SRS003 REQ-REL-001).
 *
 * Si el asset de `public/newassets/landing/` no existe, el navegador dispara
 * `onError` y mostramos un placeholder tipográfico sobre el mismo contenedor:
 * el layout no se rompe y no hay excepción en runtime.
 */
export default function SafeImage({
  className,
  fallbackClassName,
  alt,
  fill,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={typeof alt === 'string' ? alt : undefined}
        className={cn(
          'flex items-center justify-center bg-cyber-surface-elevated',
          fill ? 'absolute inset-0' : undefined,
          className,
          fallbackClassName,
        )}
      >
        <span className="px-4 text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-cyber-muted">
          Xclusive
        </span>
      </div>
    )
  }

  return (
    <Image
      {...props}
      fill={fill}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
