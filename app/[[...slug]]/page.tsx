import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

// We MUST dynamically import the host component and disable SSR.
const HostWithoutSSR = dynamic(() => import('@/components/OriginalSiteHost'), {
  ssr: false,
})

export default function CatchAllRoute({ params }: { params: { slug?: string[] } }) {
  // Define the valid routes that the Vite SPA actually handles
  const validRoutes = [undefined, 'portfolio', 'contact']
  
  // If the user navigates to a subpath that is not valid, trigger Next.js 404
  if (params.slug && !validRoutes.includes(params.slug[0])) {
    notFound()
  }

  return <HostWithoutSSR />
}
