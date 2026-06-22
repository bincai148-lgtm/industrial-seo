import type { Locale } from './i18n/locales'

interface TranslationData {
  machines?: Record<string, { name: string; description: string }>
  industries?: Record<string, string>
  features?: Record<string, string>
}

let translationCache: TranslationData | null = null
let cachedLocale: Locale | null = null

function loadTranslations(locale: Locale): TranslationData | null {
  if (locale === 'en') return null
  if (translationCache && cachedLocale === locale) return translationCache

  try {
    translationCache = require(`../data/translations-${locale}.json`) as TranslationData
    cachedLocale = locale
    return translationCache
  } catch {
    translationCache = null
    cachedLocale = null
    return null
  }
}

export function clearTranslationCache(): void {
  translationCache = null
  cachedLocale = null
}

export function getTranslatedMachineName(locale: Locale, slug: string, fallback: string): string {
  if (locale === 'en') return fallback
  const t = loadTranslations(locale)
  return t?.machines?.[slug]?.name || fallback
}

export function getTranslatedMachineDescription(locale: Locale, slug: string, fallback: string): string {
  if (locale === 'en') return fallback
  const t = loadTranslations(locale)
  return t?.machines?.[slug]?.description || fallback
}

export function getTranslatedIndustry(locale: Locale, industryName: string): string {
  if (locale === 'en') return industryName
  const t = loadTranslations(locale)
  return t?.industries?.[industryName] || industryName
}

export function getTranslatedFeature(locale: Locale, feature: string): string {
  if (locale === 'en') return feature
  const t = loadTranslations(locale)
  return t?.features?.[feature] || feature
}
