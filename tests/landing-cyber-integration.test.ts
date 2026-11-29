import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()

function read(relativePath: string): string {
  return readFileSync(join(root, relativePath), 'utf8')
}

function expectContains(file: string, needles: string[], label: string): void {
  for (const needle of needles) {
    expect(file, `${label} debe contener ${JSON.stringify(needle)}`).toContain(needle)
  }
}

describe('landing Cyber-Editorial — integración estática (REQ-INT-001 / REQ-FUNC-001..006)', () => {
  const page = read('app/page.tsx')

  it('la página compone los seis bloques dentro del único proveedor del modal', () => {
    expectContains(
      page,
      [
        'ApplicationModalProvider',
        'HeroSection',
        'RoiCalculator',
        'SkillTree',
        'BentoGrid',
        'FounderTimeline',
        'FinalCtaCyber',
      ],
      'app/page.tsx',
    )
  })

  it('los tokens Cyber-Editorial y el reduced-motion viven en globals.css', () => {
    const css = read('app/globals.css')
    expectContains(
      css,
      [
        '--cyber-bg-primary: #08090A',
        '--cyber-accent-interactive: #10B981',
        '--cyber-text-primary: #FAFAFA',
        '--cyber-text-secondary: #A1A1AA',
        'prefers-reduced-motion',
      ],
      'app/globals.css',
    )
  })

  it('el Server Action del modal replica el patrón seguro de captura', () => {
    const actions = read('app/landing/actions.ts')
    expectContains(
      actions,
      [
        'export async function captureApplicationLead',
        'checkActionRateLimit',
        'createApplicationSchema',
        'normalizePhoneNumber',
        "question_key: 'course_interest'",
        "question_key: 'experience_level'",
        "onConflict: 'lead_id,question_key'",
        'saveLeadAttribution',
      ],
      'app/landing/actions.ts',
    )
  })

  it('el modal es accesible: diálogo, foco, Escape y teclado telefónico', () => {
    const modal = read('components/landing/ApplicationModal.tsx')
    expectContains(
      modal,
      [
        'role="dialog"',
        'aria-modal="true"',
        "event.key === 'Escape'",
        'type="tel"',
        'inputMode="tel"',
        'autoComplete="tel"',
        'name="company"',
      ],
      'ApplicationModal.tsx',
    )
  })

  it('los widgets interactivos exponen semántica ARIA', () => {
    expectContains(
      read('components/landing/RoiCalculator.tsx'),
      ['type="range"', 'aria-valuetext', 'aria-live="polite"'],
      'RoiCalculator.tsx',
    )
    expectContains(
      read('components/landing/SkillTree.tsx'),
      ['role="tablist"', 'role="tab"', 'role="tabpanel"', 'aria-selected'],
      'SkillTree.tsx',
    )
    expectContains(
      read('components/landing/BeforeAfterSlider.tsx'),
      ['role="slider"', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow'],
      'BeforeAfterSlider.tsx',
    )
  })
})
