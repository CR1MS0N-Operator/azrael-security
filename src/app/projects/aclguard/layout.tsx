import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ACLGuard',
}

export default function AclGuardLayout({ children }: { children: React.ReactNode }) {
  return children
}
