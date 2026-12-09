import type { Locale } from '../i18n'

/** The resume PDF for each site language; the files live in public/ and are built from resume/. */
export const RESUME: Record<Locale, { href: string; filename: string }> = {
  en: { href: '/Andrey-Lopes-Resume.pdf', filename: 'Andrey-Lopes-Resume.pdf' },
  pt: { href: '/Andrey-Lopes-Curriculo.pdf', filename: 'Andrey-Lopes-Curriculo.pdf' },
}
