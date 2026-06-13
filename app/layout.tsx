import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Loreverse - Build Playable Storyworlds',
  description: 'Create, play, and collect epic interactive storyworlds with choices, characters, and relics.',
  openGraph: {
    title: 'Loreverse',
    description: 'Create, play, and collect epic interactive storyworlds.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0A0E1A',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-abyss">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-abyss text-ivory">
        {children}
      </body>
    </html>
  )
}
