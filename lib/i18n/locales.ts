export const locales = [
  'en', 'zh-CN', 'zh-TW', 'es', 'pt', 'fr', 'de', 'it',
  'ja', 'ko', 'ar', 'ru', 'tr', 'vi', 'th', 'id',
  'hi', 'nl', 'pl', 'uk',
] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const localeNames: Record<Locale, string> = {
  'en': 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  'es': 'Español',
  'pt': 'Português',
  'fr': 'Français',
  'de': 'Deutsch',
  'it': 'Italiano',
  'ja': '日本語',
  'ko': '한국어',
  'ar': 'العربية',
  'ru': 'Русский',
  'tr': 'Türkçe',
  'vi': 'Tiếng Việt',
  'th': 'ภาษาไทย',
  'id': 'Bahasa Indonesia',
  'hi': 'हिन्दी',
  'nl': 'Nederlands',
  'pl': 'Polski',
  'uk': 'Українська',
}

export const localeHreflang: Record<Locale, string> = {
  'en': 'en',
  'zh-CN': 'zh-Hans',
  'zh-TW': 'zh-Hant',
  'es': 'es',
  'pt': 'pt',
  'fr': 'fr',
  'de': 'de',
  'it': 'it',
  'ja': 'ja',
  'ko': 'ko',
  'ar': 'ar',
  'ru': 'ru',
  'tr': 'tr',
  'vi': 'vi',
  'th': 'th',
  'id': 'id',
  'hi': 'hi',
  'nl': 'nl',
  'pl': 'pl',
  'uk': 'uk',
}

export function isRTL(locale: string): boolean {
  return locale === 'ar'
}
