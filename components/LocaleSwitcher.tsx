"use client"

import { usePathname, useRouter } from '@/lib/i18n/navigation'
import { locales, localeNames, isRTL, type Locale } from '@/lib/i18n/locales'
import { useTransition } from 'react'
import { useLocale } from 'next-intl'

export default function LocaleSwitcher() {
  const currentLocale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function switchLocale(nextLocale: string) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale })
    })
  }

  return (
    <select
      value={currentLocale}
      onChange={(e) => switchLocale(e.target.value)}
      disabled={isPending}
      className="text-sm border rounded px-2 py-1 bg-white cursor-pointer"
      aria-label="Select language"
    >
      {locales.map((loc) => (
        <option key={loc} value={loc} dir={isRTL(loc) ? 'rtl' : 'ltr'}>
          {localeNames[loc]}
        </option>
      ))}
    </select>
  )
}
