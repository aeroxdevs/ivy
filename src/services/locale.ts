import {
  DEFAULT_LOCALE,
  isLocale,
  translate,
  type Locale,
  type TranslationKey
} from '@/i18n'
import { getGuildConfig, setGuildLocale } from '@/services/guild'

/** Reads the saved language of a server. Falls back to English on any error. */
export async function resolveLocale(guildId?: string | null): Promise<Locale> {
  if (!guildId) return DEFAULT_LOCALE

  try {
    const config = await getGuildConfig(guildId)
    return isLocale(config.locale) ? config.locale : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

/** Translates a key with the saved language of a server. */
export async function translateGuild(
  guildId: string | null | undefined,
  key: TranslationKey,
  vars: Record<string, string | number> = {}
): Promise<string> {
  const locale = await resolveLocale(guildId)
  return translate(locale, key, vars)
}

/** Saves a new language for a server. */
export async function changeLocale(locale: Locale, guildId: string): Promise<void> {
  await setGuildLocale(locale, guildId)
}
