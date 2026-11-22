import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Projects',
    // A plain string title here would drop the root template for nested routes.
    template: '%s | Azrael Security',
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
