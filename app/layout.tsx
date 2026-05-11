import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif'
})

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'Af Parfum | Luxury Inspired Fragrances',
  description: 'Discover Af Parfum - Elegance. Identity. Presence. Premium luxury inspired fragrances for men and women. Free shipping on all orders.',
  keywords: ['perfume', 'fragrance', 'luxury', 'Af Parfum', 'men perfume', 'women perfume', 'inspired fragrances', 'Morocco'],
  authors: [{ name: 'Af Parfum' }],
  openGraph: {
    title: 'Af Parfum | Luxury Inspired Fragrances',
    description: 'Elegance. Identity. Presence. Premium luxury inspired fragrances.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white" data-scroll-behavior="smooth">
      <body className={`${cormorant.variable} ${montserrat.variable} font-sans antialiased bg-white text-black`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
