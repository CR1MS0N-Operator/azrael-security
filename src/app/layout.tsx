import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { Cinzel, Playfair_Display, Parisienne } from 'next/font/google'
import './globals.css'
import SimpleLayout from '@/components/SimpleLayout'
import GoogleAnalytics from '@/components/GoogleAnalytics'

const cinzel = Cinzel({ 
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-cinzel'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair'
})

const parisienne = Parisienne({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-parisienne'
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://azraelsecurity.vercel.app'),
  title: {
    default: 'Azrael Security \u2014 Below the Abstraction',
    template: '%s | Azrael Security'
  },
  description: 'Proactive offensive security research. Red team infrastructure, adversarial robustness evaluation, and container boundary analysis. Operating before adversaries execute.',
  keywords: ['red team', 'offensive security', 'cybersecurity', 'security researcher', 'Active Directory', 'reverse engineering', 'AI security', 'adversarial robustness', 'container boundary analysis', 'C2 infrastructure'],
  authors: [{ name: 'CR1MS0N-Operator', url: 'https://azraelsecurity.vercel.app' }],
  creator: 'CR1MS0N-Operator',
  publisher: 'CR1MS0N-Operator',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://azraelsecurity.vercel.app',
    title: 'Azrael Security \u2014 Below the Abstraction',
    description: 'Proactive offensive security research. Red team infrastructure, adversarial robustness evaluation, and container boundary analysis. Operating before adversaries execute.',
    siteName: 'Azrael Security',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Azrael Security \u2014 Below the Abstraction',
    description: 'Proactive offensive security research. Red team infrastructure, adversarial robustness evaluation, and container boundary analysis. Operating before adversaries execute.',
    creator: '@DarriusGrate'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <html lang="en" className="dark">
      <body className={`antialiased ${cinzel.variable} ${playfair.variable} ${parisienne.variable}`}>
        <GoogleAnalytics nonce={nonce} />
        <SimpleLayout>
          {children}
        </SimpleLayout>
      </body>
    </html>
  )
}

