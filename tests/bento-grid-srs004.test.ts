import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { bentoCardClass, bentoStaggerClass } from '@/lib/landing/ui'

const root = process.cwd()

function read(relativePath: string): string {
  return readFileSync(join(root, relativePath), 'utf8')
}

describe('Bento Grid v2 — utilidades de tema (SRS004 REQ-FUNC-007/009, req021/023)', () => {
  it('bentoCardClass aplica la base común + la variante correcta', () => {
    const hero = bentoCardClass('hero')
    expect(hero).toContain('bento-card')
    expect(hero).toContain('rounded-2xl')
    expect(hero).toContain('md:border-l-cyber-accent')

    const business = bentoCardClass('business')
    expect(business).toContain('from-cyber-surface')
    expect(business).toContain('to-cyber-surface-elevated')

    const secondary = bentoCardClass('secondary')
    expect(secondary).toContain('border-dashed')

    const interactive = bentoCardClass('interactive')
    expect(interactive).toContain('border-cyber-accent/30')

    const visual = bentoCardClass('visual')
    expect(visual).toContain('bg-cyber-surface-elevated')
  })

  it('bentoStaggerClass genera delays incrementales y clampea a 4', () => {
    expect(bentoStaggerClass(0)).toBe('bento-stagger-0')
    expect(bentoStaggerClass(1)).toBe('bento-stagger-1')
    expect(bentoStaggerClass(3)).toBe('bento-stagger-3')
    // Clamps: nunca más de 4 pasos.
    expect(bentoStaggerClass(4)).toBe('bento-stagger-4')
    expect(bentoStaggerClass(99)).toBe('bento-stagger-4')
  })
})

describe('Bento Grid v2 — integración estática (SRS004 REQ-FUNC-007..010)', () => {
  it('BentoGrid compone las 5 tarjetas con RevealIn + variantes de diferenciación', () => {
    const grid = read('components/landing/BentoGrid.tsx')
    const source = [
      'lg:grid-cols-6',
      'gap-3',
      'bentoStaggerClass(0)',
      'bentoCardClass(\'hero\'',
      'bentoCardClass(\'visual\'',
      'bentoCardClass(\'interactive\'',
      'bentoCardClass(\'secondary\'',
      '<WorkshopCard />',
    ]
    for (const needle of source) {
      expect(grid, `BentoGrid debe contener ${JSON.stringify(needle)}`).toContain(needle)
    }
  })

  it('WorkshopCard es un cliente interactivo con toggle accesible', () => {
    const ws = read('components/landing/WorkshopCard.tsx')
    const source = [
      "'use client'",
      'TrendingUp',
      'ChevronDown',
      'aria-expanded',
      'aria-controls',
      'toggleShow',
      'toggleHide',
      'program="business"',
      'RevealIn',
      'bentoCardClass(\'business\'',
      'bentoStaggerClass(4)',
    ]
    for (const needle of source) {
      expect(ws, `WorkshopCard debe contener ${JSON.stringify(needle)}`).toContain(needle)
    }
  })

  it('globals.css define el hover elevado y los delays del stagger con reduced-motion', () => {
    const css = read('app/globals.css')
    expect(css).toContain('.bento-card:hover')
    expect(css).toContain('translateY(-6px)')
    expect(css).toContain('--cyber-accent-interactive')
    expect(css).toContain('.bento-stagger-4')
    expect(css).toContain('prefers-reduced-motion')
  })

  it('los badges de las tarjetas usan íconos Lucide con texto', () => {
    const files: Array<[string, string]> = [
      ['components/landing/ProgramSelector.tsx', 'GraduationCap'],
      ['components/landing/MentoringAgenda.tsx', '<User'],
      ['components/landing/BeforeAfterSlider.tsx', 'ArrowLeftRight'],
      ['components/landing/StarterQuiz.tsx', 'HelpCircle'],
      ['components/landing/WorkshopCard.tsx', 'TrendingUp'],
    ]
    for (const [file, icon] of files) {
      const src = read(file)
      expect(src, `${file} debe importar ${icon}`).toContain(icon)
      expect(src, `${file} debe marcar el ícono como decorativo`).toContain('aria-hidden')
    }
  })

  it('las nuevas keys i18n del workshop existen en las ramas es y en (paridad)', () => {
    const dictionaries = read('lib/i18n/dictionaries.ts')
    expect(dictionaries).toContain('shortDescription:')
    expect(dictionaries).toContain('toggleShow:')
    expect(dictionaries).toContain('toggleHide:')
  })
})