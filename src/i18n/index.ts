import de from './locales/de'
import en, { type TranslationKey } from './locales/en'
import es from './locales/es'
import fr from './locales/fr'
import hi from './locales/hi'
import ja from './locales/ja'
import ko from './locales/ko'
import pl from './locales/pl'
import ptBR from './locales/pt-BR'
import ru from './locales/ru'

export type { TranslationKey }

/**
 * Locale codes we ship. These match Discord's locale codes, so they can be
 * used for command localizations too.
 */
export const LOCALES = [
  'en-US',
  'en-GB',
  'es-ES',
  'es-419',
  'pt-BR',
  'fr',
  'de',
  'ru',
  'ja',
  'ko',
  'pl',
  'hi'
] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en-US'

export const LOCALE_NAMES: Record<Locale, string> = {
  'en-US': 'English (US)',
  'en-GB': 'English (UK)',
  'es-ES': 'Español (España)',
  'es-419': 'Español (Latinoamérica)',
  'pt-BR': 'Português (Brasil)',
  fr: 'Français',
  de: 'Deutsch',
  ru: 'Русский',
  ja: '日本語',
  ko: '한국어',
  pl: 'Polski',
  hi: 'हिन्दी'
}

type Dictionary = Record<TranslationKey, string>

/** Dialect variants share one dictionary. */
const DICTIONARIES: Record<Locale, Dictionary> = {
  'en-US': en,
  'en-GB': en,
  'es-ES': es,
  'es-419': es,
  'pt-BR': ptBR,
  fr,
  de,
  ru,
  ja,
  ko,
  pl,
  hi
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/**
 * Returns the text for `key` in `locale`. Unknown keys and missing
 * translations fall back to English, so a command never shows a raw key.
 */
export function translate(
  locale: Locale = DEFAULT_LOCALE,
  key: TranslationKey,
  vars: Record<string, string | number> = {}
): string {
  const template = DICTIONARIES[locale]?.[key] ?? en[key] ?? key

  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match
  )
}

/** All translations of one key, ready for `setDescriptionLocalizations`. */
export function localize(key: TranslationKey): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((locale) => [locale, translate(locale, key)])) as Record<
    Locale,
    string
  >
}
