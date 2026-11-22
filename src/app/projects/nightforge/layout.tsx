import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NightForge',
}

export default function NightForgeLayout({ children }: { children: React.ReactNode }) {
  return children
}
