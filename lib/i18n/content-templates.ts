import type { Locale } from './locales'

const templateCache = new Map<string, any>()

function loadLocaleTemplates(locale: Locale, poolName: string): any[] | null {
  if (locale === 'en') return null
  const key = `${locale}:${poolName}`
  if (templateCache.has(key)) return templateCache.get(key)
  try {
    const data = require(`../../content/${locale}/${poolName}.json`)
    const arr = Array.isArray(data) ? data : data.templates ?? null
    templateCache.set(key, arr)
    return arr
  } catch {
    templateCache.set(key, null)
    return null
  }
}

export function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function pick<T>(arr: T[], key: string, offset = 0): T {
  return arr[(hash(key) + offset) % arr.length]
}

export function pickLocale<T>(
  locale: Locale,
  poolName: string,
  fallbackPool: T[],
  key: string,
  offset = 0,
): T {
  if (locale === 'en') {
    return pick(fallbackPool, key, offset)
  }
  const localePool = loadLocaleTemplates(locale, poolName)
  const pool = (localePool ?? fallbackPool) as T[]
  return pick(pool, key, offset)
}
