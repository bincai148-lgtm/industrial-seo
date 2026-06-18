import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts')

const config: NextConfig = {
  // Allow images from the same domain
  images: {
    unoptimized: false,
  },
}

export default withNextIntl(config)
