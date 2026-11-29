import { cn } from '@/lib/utils'

/**
 * Clases compartidas de los CTAs Cyber-Editorial.
 * Un solo lugar para el target táctil (≥44px, N2), el foco visible (S4) y las
 * variantes de jerarquía (S1/S3).
 */

export type CyberButtonVariant = 'primary' | 'secondary' | 'ghost'

const BASE =
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-[color,background-color,border-color,scale] duration-[var(--dur-2)] ease-[var(--curva-estandar)] active:scale-[var(--escala-presion)] active:duration-[var(--dur-1)] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-bg disabled:pointer-events-none disabled:opacity-60'

const VARIANTS: Record<CyberButtonVariant, string> = {
  primary:
    'bg-cyber-accent text-cyber-accent-contrast hover:bg-cyber-accent-hover',
  secondary:
    'border border-cyber-border-strong bg-transparent text-cyber-text hover:border-cyber-accent hover:text-cyber-accent',
  ghost:
    'border border-transparent bg-transparent text-cyber-muted hover:text-cyber-text',
}

export function cyberButtonClass(
  variant: CyberButtonVariant = 'primary',
  className?: string,
): string {
  return cn(BASE, VARIANTS[variant], className)
}
