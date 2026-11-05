import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jambar Beauty Studio | Tu belleza, a tu manera',
  description:
    'Cabello, maquillaje, pestañas y cejas en Jambar Beauty Studio. Conoce los servicios de Esmeralda Espinal y Ambar Rojas y solicita tu cita.',
  generator: 'v0.app',
  keywords: [
    'Jambar Beauty Studio',
    'salón de belleza en Santiago',
    'maquillaje',
    'cuidado del cabello',
    'pestañas',
    'cejas',
  ],
  openGraph: {
    title: 'Jambar Beauty Studio | Tu belleza, a tu manera',
    description:
      'Un espacio de belleza para tu cabello, maquillaje, pestañas y cejas.',
    locale: 'es_DO',
    type: 'website',
  },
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
  colorScheme: 'light',
  themeColor: '#f7f3ed',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="light">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
