'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function OriginalSiteHost() {
  const containerRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    // Inject the production JS bundle only on the client
    const script = document.createElement('script')
    script.src = '/assets/index-B3AkgF-7.js'
    script.type = 'module'
    script.crossOrigin = 'anonymous'
    
    // We append the script to the body so it initializes the Vite App
    document.body.appendChild(script)

    return () => {
      // Cleanup if component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, []) // Run once on mount

  // Watch for Next.js route changes and update the browser history
  // so the Vite Router inside the bundle catches it
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', pathname)
      window.dispatchEvent(new Event('popstate'))
    }
  }, [pathname])

  return (
    // This is the mount point the original Vite bundle expects
    <div id="root" ref={containerRef}></div>
  )
}
