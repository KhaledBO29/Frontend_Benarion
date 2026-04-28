import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Space_Grotesk } from 'next/font/google'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-mono-brand',
})

export const metadata: Metadata = {
  title: 'BENARION — Urban Luxury Streetwear',
  description: 'Est. 26. Limited drops. Urban luxury. BENARION — where the streets meet the elite.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#0C0810',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSerifDisplay.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-mono antialiased">{children}</body>
    </html>
  )
}
