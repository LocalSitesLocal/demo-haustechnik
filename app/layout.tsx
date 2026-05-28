import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'MainWerk Haustechnik GmbH | Heizung, Sanitär, Klima',
  description: 'Fachgerechte Lösungen für Heizungsbau, Badmodernisierung, Klima, Lüftung und Wärmepumpen in Schweinfurt, Würzburg und Franken. Klar geplant und sauber umgesetzt.',
  keywords: 'Heizung, Sanitär, Klima, Wärmepumpe, Haustechnik, Schweinfurt, Würzburg, Franken, Badmodernisierung, Lüftung',
  authors: [{ name: 'MainWerk Haustechnik GmbH' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1220',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="bg-light-bg">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
