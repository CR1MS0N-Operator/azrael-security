import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Research',
    // A plain string title here would drop the root template for nested routes.
    template: '%s | Azrael Security',
  },
}

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return children
}
