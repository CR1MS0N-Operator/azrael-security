import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'V3IL',
}

export default function V3ilLayout({ children }: { children: React.ReactNode }) {
  return children
}
