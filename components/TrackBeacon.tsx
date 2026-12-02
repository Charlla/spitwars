'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Fire-and-forget first-party visit beacon for CHAI Visits. Never throws. */
export default function TrackBeacon() {
  const pathname = usePathname()
  useEffect(() => {
    try {
      fetch('https://platform.botandbotty.com/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: 'spitwars',
          path: pathname,
          referrer: document.referrer || null,
        }),
        keepalive: true,
        credentials: 'omit',
      }).catch(() => {})
    } catch {
      // ignore — beacon must never break a page
    }
  }, [pathname])
  return null
}
