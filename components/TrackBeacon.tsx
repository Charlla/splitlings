'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Fire-and-forget first-party visit beacon for the CHAI Visits block.
 * POSTs { slug, path, referrer } to platform.botandbotty.com/api/track.
 * Never throws; never sends cookies or PII.
 */
export default function TrackBeacon({ slug = 'splitlings' }: { slug?: string }) {
  const pathname = usePathname()

  useEffect(() => {
    try {
      fetch('https://platform.botandbotty.com/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          path: pathname,
          referrer: document.referrer || null,
        }),
        keepalive: true,
        credentials: 'omit',
      }).catch(() => {})
    } catch {
      // never break a page
    }
  }, [slug, pathname])

  return null
}
